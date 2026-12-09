import * as THREE from 'three';
import { clamp, fit, mix } from '../core/math';
import { config } from '../core/config';
import { scroll } from '../core/scroll';

interface PartKeyframe {
  position: THREE.Vector3;
  quaternion: THREE.Quaternion;
}

interface EnginePart {
  mesh: THREE.Mesh;
  keyframes: PartKeyframe[];
  rotationSpeed: number;
  angle: number;
  highlight: boolean;
}

const ROTATION_SPEEDS = [-0.2, 1, 0.3, -0.2, 0.1, 1, 1, 1, 1, 1];

export class EngineScene {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.01, 40);
  rootGroup = new THREE.Group();

  animation = 0; // eased 0..5
  activeRatio = 0;
  pathBasedRatio = 1;
  viewOffsetY = 0;

  private parts: EnginePart[] = [];
  private instancedRadialMat!: THREE.ShaderMaterial;
  private partMaterials: THREE.ShaderMaterial[] = [];

  private idTarget: THREE.WebGLRenderTarget | null = null;
  private postScene = new THREE.Scene();
  private postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private postMat!: THREE.ShaderMaterial;

  init(): void {
    this.camera.position.set(0, 0.55, 3.1);
    this.camera.lookAt(0, 0, 0);

    this.rootGroup.scale.setScalar(0.85);
    this.rootGroup.rotation.set(0.32, -0.45, 0.08);
    this.scene.add(this.rootGroup);

    this.buildProceduralParts();
    this.buildOutlinePostPass();
    this.resize();
  }

  private createIdMaterial(
    componentId: number,
    highlight: boolean,
    isInstancedRadial = false
  ): THREE.ShaderMaterial {
    const idR = (componentId & 0xff) / 255;
    const idG = ((componentId >> 8) & 0xff) / 255;

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        u_id: { value: new THREE.Vector2(idR, idG) },
        u_highlight: { value: highlight ? 1.0 : 0.0 },
        u_highlightRatio: { value: 0.0 },
        u_partAnimation: { value: 0.0 },
      },
      vertexShader: isInstancedRadial
        ? /* glsl */ `
          attribute float instanceId;
          uniform float u_partAnimation;
          varying vec3 vNormal;
          varying vec3 vViewDir;
          varying float vInstId;

          float linearstep(float e0, float e1, float x) {
            return clamp((x - e0) / max(0.0001, e1 - e0), 0.0, 1.0);
          }

          void main() {
            vInstId = instanceId;
            float r = instanceId / 13.0;
            float t = linearstep(r * 0.2, 0.75 + r * 0.25, u_partAnimation);
            float sxy = linearstep(0.0, 0.4, t);
            float yOff = -0.2 * (1.0 - linearstep(0.0, 1.0, t));
            float ang = -(3.2 + 2.0 * (1.0 - t)) * (1.0 - t);

            vec3 p = position;
            p.xy *= max(0.001, sxy);
            mat4 m = instanceMatrix;
            vec4 localPos = m * vec4(p, 1.0);
            float ca = cos(ang);
            float sa = sin(ang);
            localPos.xz = mat2(ca, -sa, sa, ca) * localPos.xz;
            localPos.y += yOff;

            vec4 worldPos = modelMatrix * localPos;
            vNormal = normalize(mat3(modelMatrix) * mat3(m) * normal);
            vViewDir = normalize(cameraPosition - worldPos.xyz);
            gl_Position = projectionMatrix * viewMatrix * worldPos;
          }
        `
        : /* glsl */ `
          varying vec3 vNormal;
          varying vec3 vViewDir;
          void main() {
            vec4 worldPos = modelMatrix * vec4(position, 1.0);
            vNormal = normalize(mat3(modelMatrix) * normal);
            vViewDir = normalize(cameraPosition - worldPos.xyz);
            gl_Position = projectionMatrix * viewMatrix * worldPos;
          }
        `,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform vec2 u_id;
        uniform float u_highlight;
        uniform float u_highlightRatio;
        varying vec3 vNormal;
        varying vec3 vViewDir;

        void main() {
          vec3 N = normalize(vNormal);
          vec3 V = normalize(vViewDir);
          float fresnel = pow(1.0 - abs(dot(N, V)), 2.2);
          float ao = 0.65 + 0.35 * clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
          float shade = clamp(0.5 + 0.5 * fresnel * ao * ao, 0.0, 1.0);
          float hi = clamp(u_highlight * u_highlightRatio, 0.0, 1.0);
          gl_FragColor = vec4(u_id.x, u_id.y, shade, hi);
        }
      `,
    });

    this.partMaterials.push(mat);
    return mat;
  }

  private buildKeyframesForPart(
    partIdx: number,
    baseY: number,
    explodeY: number
  ): PartKeyframe[] {
    // 60 keyframes: [0..20] assembled->partly exploded, [20..40]->fully exploded, [40..60]->final arrangement
    const frames: PartKeyframe[] = [];
    const q0 = new THREE.Quaternion();
    const q1 = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(0, partIdx * 0.35, 0)
    );
    const q2 = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(0.08 * (partIdx % 2 === 0 ? 1 : -1), partIdx * 0.9, 0)
    );
    const q3 = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(0, partIdx * 1.35, 0)
    );

    for (let f = 0; f < 60; f++) {
      const pos = new THREE.Vector3();
      const quat = new THREE.Quaternion();
      if (f < 20) {
        const t = f / 19;
        pos.set(0, mix(baseY, baseY + explodeY * 0.45, t), 0);
        quat.slerpQuaternions(q0, q1, t);
      } else if (f < 40) {
        const t = (f - 20) / 19;
        pos.set(0, mix(baseY + explodeY * 0.45, baseY + explodeY, t), 0);
        quat.slerpQuaternions(q1, q2, t);
      } else {
        const t = (f - 40) / 19;
        pos.set(0, mix(baseY + explodeY, baseY + explodeY * 0.2, t), 0);
        quat.slerpQuaternions(q2, q3, t);
      }
      frames.push({ position: pos, quaternion: quat });
    }
    return frames;
  }

  private buildProceduralParts(): void {
    const specs: Array<{
      geo: THREE.BufferGeometry;
      baseY: number;
      explodeY: number;
      highlight: boolean;
    }> = [
      { geo: new THREE.CylinderGeometry(0.62, 0.66, 0.12, 24), baseY: -0.35, explodeY: -0.55, highlight: false },
      { geo: new THREE.TorusGeometry(0.56, 0.045, 12, 32), baseY: -0.22, explodeY: -0.35, highlight: false },
      { geo: new THREE.CylinderGeometry(0.48, 0.48, 0.16, 24, 1, true), baseY: -0.1, explodeY: -0.18, highlight: true },
      { geo: new THREE.CylinderGeometry(0.16, 0.16, 0.85, 20), baseY: 0.0, explodeY: 0.0, highlight: true },
      { geo: new THREE.TorusGeometry(0.32, 0.06, 12, 24), baseY: 0.05, explodeY: 0.12, highlight: true },
      { geo: new THREE.CylinderGeometry(0.54, 0.54, 0.08, 24), baseY: 0.18, explodeY: 0.34, highlight: false },
      { geo: new THREE.TorusGeometry(0.6, 0.035, 10, 32), baseY: 0.28, explodeY: 0.52, highlight: false },
      { geo: new THREE.CylinderGeometry(0.38, 0.48, 0.12, 24), baseY: 0.38, explodeY: 0.72, highlight: false },
    ];

    specs.forEach((s, idx) => {
      const mat = this.createIdMaterial(idx + 10, s.highlight, false);
      const mesh = new THREE.Mesh(s.geo, mat);
      if (s.geo instanceof THREE.TorusGeometry) {
        mesh.rotation.x = Math.PI * 0.5;
      }
      this.rootGroup.add(mesh);
      this.parts.push({
        mesh,
        keyframes: this.buildKeyframesForPart(idx, s.baseY, s.explodeY),
        rotationSpeed: ROTATION_SPEEDS[idx % ROTATION_SPEEDS.length],
        angle: 0,
        highlight: s.highlight,
      });
    });

    // Instanced radial segments (14 radial x 1) that appear on animation 2..3
    const segGeo = new THREE.BoxGeometry(0.11, 0.24, 0.05);
    const count = 14;
    const ids = new Float32Array(count);
    for (let i = 0; i < count; i++) ids[i] = i;
    segGeo.setAttribute('instanceId', new THREE.InstancedBufferAttribute(ids, 1));

    this.instancedRadialMat = this.createIdMaterial(42, true, true);
    const instMesh = new THREE.InstancedMesh(segGeo, this.instancedRadialMat, count);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2;
      dummy.position.set(Math.cos(ang) * 0.44, 0, Math.sin(ang) * 0.44);
      dummy.rotation.set(0, -ang, 0);
      dummy.updateMatrix();
      instMesh.setMatrixAt(i, dummy.matrix);
    }
    instMesh.instanceMatrix.needsUpdate = true;
    this.rootGroup.add(instMesh);
    this.parts.push({
      mesh: instMesh,
      keyframes: this.buildKeyframesForPart(8, 0.0, 0.18),
      rotationSpeed: 0.6,
      angle: 0,
      highlight: true,
    });
  }

  private buildOutlinePostPass(): void {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)
    );

    this.postMat = new THREE.ShaderMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        u_idTex: { value: null },
        u_texelSize: { value: new THREE.Vector2(1 / 1440, 1 / 900) },
        u_highlightColor: { value: new THREE.Color('#fffde0') },
        u_activeRatio: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = position.xy * 0.5 + 0.5;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform sampler2D u_idTex;
        uniform vec2 u_texelSize;
        uniform vec3 u_highlightColor;
        uniform float u_activeRatio;
        varying vec2 vUv;

        void main() {
          vec4 c = texture2D(u_idTex, vUv);
          vec4 r = texture2D(u_idTex, vUv + vec2(u_texelSize.x, 0.0));
          vec4 d = texture2D(u_idTex, vUv + vec2(0.0, -u_texelSize.y));

          float coverage = step(0.004, c.r + c.g);
          float diffR = step(0.003, length(c.rg - r.rg));
          float diffD = step(0.003, length(c.rg - d.rg));
          float edge = clamp(diffR + diffD, 0.0, 1.0);

          float shade = c.b;
          float highlight = c.a;
          vec3 color = mix(vec3(shade * 0.08), u_highlightColor * (1.0 - shade * 0.45), highlight);
          vec3 edgeTint = mix(vec3(1.0, 0.992, 0.88), u_highlightColor, highlight);
          vec3 finalColor = clamp(color + edge * edgeTint, 0.0, 1.0);
          float alpha = clamp(coverage * 0.72 + edge, 0.0, 1.0) * u_activeRatio;

          gl_FragColor = vec4(finalColor, alpha);
        }
      `,
    });

    const quad = new THREE.Mesh(geo, this.postMat);
    quad.frustumCulled = false;
    this.postScene.add(quad);
  }

  resize(): void {
    const w = Math.max(1, Math.round(config.width * config.dpr));
    const h = Math.max(1, Math.round(config.height * config.dpr));
    this.camera.aspect = config.width / Math.max(1, config.height);
    this.camera.updateProjectionMatrix();

    this.idTarget?.dispose();
    this.idTarget = new THREE.WebGLRenderTarget(w, h, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      type: THREE.UnsignedByteType,
      format: THREE.RGBAFormat,
    });
    this.postMat.uniforms.u_idTex.value = this.idTarget.texture;
    this.postMat.uniforms.u_texelSize.value.set(1 / w, 1 / h);
    this.postMat.uniforms.u_highlightColor.value.set(config.colors.primary);
  }

  update(dt: number): void {
    const effective = this.activeRatio * this.pathBasedRatio;
    this.postMat.uniforms.u_activeRatio.value = effective;
    if (effective <= 0.002) return;

    // 60-frame interpolation across animation 0..5
    let frame = fit(this.animation, 0, 1, 0, 20);
    frame = fit(this.animation, 1, 2, frame, 40);
    frame = fit(this.animation, 4, 5, frame, 59);
    const f0 = clamp(Math.floor(frame), 0, 59);
    const f1 = clamp(f0 + 1, 0, 59);
    const frac = frame - f0;

    const highlightRatio = fit(this.animation, 3, 4, 0, 1);
    const partAnim = fit(this.animation, 2, 3, 0, 1);

    for (const mat of this.partMaterials) {
      mat.uniforms.u_highlightRatio.value = highlightRatio;
      mat.uniforms.u_partAnimation.value = partAnim;
    }

    const spinStep = scroll.isNativeMode
      ? 0.6 * dt + scroll.scrollViewDelta * 5
      : 0.01 + scroll.scrollViewDelta * 5;

    for (const part of this.parts) {
      const k0 = part.keyframes[f0];
      const k1 = part.keyframes[f1];
      part.mesh.position.lerpVectors(k0.position, k1.position, frac);
      part.mesh.quaternion.slerpQuaternions(k0.quaternion, k1.quaternion, frac);
      part.angle += part.rotationSpeed * effective * spinStep;
      part.mesh.rotateY(part.angle * 0.25);
    }

    // Apply camera viewOffsetY when exiting section
    if (Math.abs(this.viewOffsetY) > 0.001) {
      const w = config.width;
      const h = config.height;
      this.camera.setViewOffset(w, h, 0, this.viewOffsetY * h * 0.65, w, h);
    } else {
      this.camera.clearViewOffset();
    }
  }

  render(renderer: THREE.WebGLRenderer): void {
    const effective = this.activeRatio * this.pathBasedRatio;
    if (effective <= 0.002 || !this.idTarget) return;

    const prevTarget = renderer.getRenderTarget();
    const prevClearAlpha = renderer.getClearAlpha();

    renderer.setRenderTarget(this.idTarget);
    renderer.setClearColor(0x000000, 0);
    renderer.clear(true, true, false);
    renderer.render(this.scene, this.camera);

    renderer.setRenderTarget(prevTarget);
    renderer.setClearAlpha(prevClearAlpha);
    renderer.render(this.postScene, this.postCamera);
  }

  dispose(): void {
    this.idTarget?.dispose();
    this.scene.traverse((obj) => {
      if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
    });
  }
}

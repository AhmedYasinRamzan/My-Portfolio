import * as THREE from 'three';
import { clamp, ease, fit, mix } from '../core/math';
import { config } from '../core/config';
import { input } from '../core/input';
import { scroll } from '../core/scroll';
import {
  createBrushMaskTexture,
  createCloudTexture,
  createProceduralHeroVideoCanvas,
  createSkyTexture,
  createTerrainRidgeTexture,
} from './proceduralAssets';

interface CameraKeyframe {
  position: THREE.Vector3;
  quaternion: THREE.Quaternion;
  fov: number;
}

interface CloudLayer {
  mesh: THREE.Mesh;
  startPos: THREE.Vector3;
  endPos: THREE.Vector3;
  ascendMult: number;
  depthFactor: number;
}

export class HeroScene {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(60, 16 / 9, 0.002, 30);

  animation = 0; // 0..3 driven by hero + drone sections
  activeRatio = 1;
  videoRatio = 0; // 0 = video fills screen, 1 = scenery revealed
  pathBasedRatio = 1;

  private keyframes: CameraKeyframe[] = [];
  private basePos = new THREE.Vector3();
  private baseQuat = new THREE.Quaternion();
  private lookOffset = { x: 0, y: 0 };

  private videoMesh!: THREE.Mesh;
  private videoMat!: THREE.ShaderMaterial;
  private videoFallback = createProceduralHeroVideoCanvas();
  private skyMat!: THREE.ShaderMaterial;
  private terrainBgMat!: THREE.ShaderMaterial;
  private terrainFgMat!: THREE.ShaderMaterial;
  private clouds: CloudLayer[] = [];

  private heroObject = new THREE.Group();
  private rotors: THREE.Mesh[] = [];
  private heroObjMat!: THREE.ShaderMaterial;
  private rotorMat!: THREE.ShaderMaterial;
  private rotorAngle = 0;

  private bgColor = new THREE.Color('#121211');

  init(): void {
    this.buildCameraPath();
    this.buildVideoPlane();
    this.buildSceneryLayers();
    this.buildClouds();
    this.buildHeroObject();
  }

  private buildCameraPath(): void {
    // 150-frame procedural camera path (replaces GLB camera track until real asset is supplied)
    const count = 150;
    const lookTarget = new THREE.Vector3(0, 0, 0);
    const tmpObj = new THREE.Object3D();

    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const pos = new THREE.Vector3();
      let fov = 60;

      if (t <= 0.66) {
        const k = t / 0.66;
        pos.set(
          Math.sin(k * Math.PI * 0.5) * 0.45,
          mix(0, 0.35, ease.cubicInOut(k)),
          mix(2.6, 1.9, ease.cubicInOut(k))
        );
        lookTarget.set(0, mix(0, 0.25, k), 0);
        fov = mix(60, 52, k);
      } else {
        const k = (t - 0.66) / 0.34;
        pos.set(
          mix(0.45, 0.12, ease.cubicInOut(k)),
          mix(0.35, 0.18, ease.cubicInOut(k)),
          mix(1.9, 0.55, ease.cubicInOut(k))
        );
        lookTarget.set(0, mix(0.25, 0.12, k), 0);
        fov = mix(52, 42, k);
      }

      tmpObj.position.copy(pos);
      tmpObj.lookAt(lookTarget);
      this.keyframes.push({
        position: pos,
        quaternion: tmpObj.quaternion.clone(),
        fov,
      });
    }
  }

  private buildVideoPlane(): void {
    const brushTex = createBrushMaskTexture(512);
    const geo = new THREE.BufferGeometry();
    // Full-screen triangle
    geo.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)
    );

    this.videoMat = new THREE.ShaderMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        u_video: { value: this.videoFallback.texture },
        u_brush: { value: brushTex },
        u_ratio: { value: 0 },
        u_activeRatio: { value: 1 },
        u_resolution: { value: new THREE.Vector2(1440, 900) },
        u_videoAspect: { value: 16 / 9 },
        u_bgColor: { value: this.bgColor },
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
        uniform sampler2D u_video;
        uniform sampler2D u_brush;
        uniform float u_ratio;
        uniform float u_activeRatio;
        uniform vec2 u_resolution;
        uniform float u_videoAspect;
        uniform vec3 u_bgColor;
        varying vec2 vUv;

        vec2 coverUv(vec2 uv, float screenAspect, float mediaAspect) {
          vec2 s = uv - 0.5;
          if (screenAspect > mediaAspect) {
            s.y *= mediaAspect / screenAspect;
          } else {
            s.x *= screenAspect / mediaAspect;
          }
          return s + 0.5;
        }

        void main() {
          float screenAspect = u_resolution.x / max(1.0, u_resolution.y);
          vec2 uv = coverUv(vUv, screenAspect, u_videoAspect);
          vec3 col = texture2D(u_video, uv).rgb;

          // Overlay tint #3F1507 mixed 30%
          vec3 warmTint = vec3(0.247, 0.082, 0.027);
          col = mix(col, warmTint, 0.30);

          // Two rotated/scaled brush samples swept by u_ratio
          vec2 bUv1 = mat2(0.866, -0.5, 0.5, 0.866) * (vUv * 1.4);
          vec2 bUv2 = mat2(0.707, 0.707, -0.707, 0.707) * (vUv * 2.1 + 0.25);
          float m1 = texture2D(u_brush, bUv1).r;
          float m2 = texture2D(u_brush, bUv2).r;
          float s1 = smoothstep(u_ratio * 1.4 - 0.8, u_ratio * 1.4, m1);
          float s2 = smoothstep(u_ratio * 1.3 - 0.4, u_ratio * 1.3, m2);
          float alpha = clamp((1.0 - s1 * 0.65 - s2 * 0.35), 0.0, 1.0);

          // Sky color #25b5dc where alpha is low
          vec3 skyCol = vec3(0.145, 0.710, 0.863);
          col = mix(skyCol, col, smoothstep(0.15, 0.75, alpha));

          alpha *= (1.0 - u_ratio);
          col = mix(u_bgColor, col, u_activeRatio);
          gl_FragColor = vec4(col, alpha * u_activeRatio);
        }
      `,
    });

    this.videoMesh = new THREE.Mesh(geo, this.videoMat);
    this.videoMesh.frustumCulled = false;
    this.videoMesh.renderOrder = 20;
    this.scene.add(this.videoMesh);
  }

  private buildSceneryLayers(): void {
    const skyTex = createSkyTexture();
    const bgRidge = createTerrainRidgeTexture(1024, 512, 1, '#23282e');
    const fgRidge = createTerrainRidgeTexture(1024, 512, 2, '#16181c');

    this.skyMat = new THREE.ShaderMaterial({
      depthWrite: false,
      uniforms: {
        u_tex: { value: skyTex },
        u_offsetY: { value: 0 },
        u_bgRatio: { value: 0 },
        u_bgColor: { value: this.bgColor },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform sampler2D u_tex;
        uniform float u_offsetY;
        uniform float u_bgRatio;
        uniform vec3 u_bgColor;
        varying vec2 vUv;
        void main() {
          vec2 uv = vec2(vUv.x, fract(vUv.y + u_offsetY));
          vec3 tex = texture2D(u_tex, uv).rgb;
          vec3 skyA = vec3(0.325, 0.486, 0.541); // #537c8a
          vec3 skyB = vec3(0.478, 0.522, 0.533); // #7a8588
          vec3 grad = mix(skyA, skyB, smoothstep(0.0, 1.0, vUv.y));
          vec3 col = mix(tex, grad, 0.45);
          col = mix(col, u_bgColor, u_bgRatio);
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const skyPlane = new THREE.Mesh(new THREE.PlaneGeometry(14, 9), this.skyMat);
    skyPlane.position.set(0, 0.4, -4.5);
    this.scene.add(skyPlane);

    const makeRidgeMat = (tex: THREE.CanvasTexture) =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          u_tex: { value: tex },
          u_bgRatio: { value: 0 },
          u_bgColor: { value: this.bgColor },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          precision highp float;
          uniform sampler2D u_tex;
          uniform float u_bgRatio;
          uniform vec3 u_bgColor;
          varying vec2 vUv;
          void main() {
            vec4 s = texture2D(u_tex, vUv);
            vec3 col = mix(s.rgb, u_bgColor, u_bgRatio);
            gl_FragColor = vec4(col, s.a * (1.0 - u_bgRatio));
          }
        `,
      });

    this.terrainBgMat = makeRidgeMat(bgRidge);
    const tBg = new THREE.Mesh(new THREE.PlaneGeometry(11, 5.2), this.terrainBgMat);
    tBg.position.set(0, -0.75, -3.2);
    this.scene.add(tBg);

    this.terrainFgMat = makeRidgeMat(fgRidge);
    const tFg = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 4.4), this.terrainFgMat);
    tFg.position.set(0, -1.15, -2.1);
    this.scene.add(tFg);
  }

  private buildClouds(): void {
    const texList = [
      createCloudTexture(0),
      createCloudTexture(1.7),
      createCloudTexture(3.1),
    ];

    const configs = [
      { sx: -2.6, sy: -0.6, ex: -1.4, ey: 0.1, z: -2.4, mult: 1.75, depth: 0.4, flip: false },
      { sx: 2.7, sy: -0.4, ex: 1.5, ey: 0.25, z: -2.0, mult: 2.0, depth: 0.55, flip: true },
      { sx: -1.8, sy: 0.9, ex: -0.9, ey: 0.55, z: -1.6, mult: 2.25, depth: 0.7, flip: false },
      { sx: 2.1, sy: 0.85, ex: 1.05, ey: 0.5, z: -1.3, mult: 2.5, depth: 0.8, flip: true },
      { sx: -2.2, sy: -1.1, ex: -1.1, ey: -0.35, z: -0.9, mult: 2.75, depth: 0.9, flip: false },
      { sx: 2.0, sy: -1.0, ex: 0.95, ey: -0.3, z: -0.65, mult: 3.0, depth: 1.0, flip: true },
    ];

    configs.forEach((cfg, idx) => {
      const mat = new THREE.MeshBasicMaterial({
        map: texList[idx % 3],
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.9), mat);
      if (cfg.flip) mesh.scale.x = -1;
      mesh.position.set(cfg.sx, cfg.sy, cfg.z);
      this.scene.add(mesh);
      this.clouds.push({
        mesh,
        startPos: new THREE.Vector3(cfg.sx, cfg.sy, cfg.z),
        endPos: new THREE.Vector3(cfg.ex, cfg.ey, cfg.z),
        ascendMult: cfg.mult,
        depthFactor: cfg.depth,
      });
    });
  }

  private buildHeroObject(): void {
    // Low-poly placeholder autonomous systems platform with 4 spinning rotors
    this.heroObjMat = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: {
        u_bgRatio: { value: 0 },
        u_opacity: { value: 1 },
        u_bgColor: { value: this.bgColor },
        u_lightDir: { value: new THREE.Vector3(0.6, 0.8, 0.5).normalize() },
      },
      vertexShader: /* glsl */ `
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
        uniform float u_bgRatio;
        uniform float u_opacity;
        uniform vec3 u_bgColor;
        uniform vec3 u_lightDir;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vec3 N = normalize(vNormal);
          vec3 V = normalize(vViewDir);
          vec3 H = normalize(u_lightDir + V);
          float diff = max(dot(N, u_lightDir), 0.0);
          float spec = pow(max(dot(N, H), 0.0), 42.0);
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);
          float ao = 0.72 + 0.28 * clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
          vec3 base = vec3(0.14, 0.145, 0.16) * (0.45 + 0.65 * diff) * ao * ao;
          base += vec3(1.0, 0.99, 0.88) * spec * 0.95;
          base += vec3(0.95, 0.94, 0.86) * fresnel * 0.24;
          vec3 col = mix(base, u_bgColor, u_bgRatio);
          gl_FragColor = vec4(col, u_opacity * (1.0 - u_bgRatio));
        }
      `,
    });

    this.rotorMat = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.DoubleSide,
      uniforms: {
        u_opacity: { value: 1 },
        u_spin: { value: 30 },
        u_bgRatio: { value: 0 },
      },
      vertexShader: /* glsl */ `
        uniform float u_spin;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          float blur = clamp(abs(u_spin) * 0.0025, 0.0, 0.12);
          p.x *= 1.0 + blur;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform float u_opacity;
        uniform float u_bgRatio;
        varying vec2 vUv;
        void main() {
          float dist = length(vUv - 0.5) * 2.0;
          float ring = smoothstep(1.0, 0.82, dist) * smoothstep(0.15, 0.35, dist);
          vec3 col = mix(vec3(0.95, 0.94, 0.86), vec3(0.78, 0.77, 0.72), 0.25);
          gl_FragColor = vec4(col, ring * 0.45 * u_opacity * (1.0 - u_bgRatio));
        }
      `,
    });

    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.16, 1),
      this.heroObjMat
    );
    core.scale.set(1.25, 0.45, 1.25);
    this.heroObject.add(core);

    const armPositions = [
      [0.36, 0.02, 0.26],
      [-0.36, 0.02, 0.26],
      [0.36, 0.02, -0.26],
      [-0.36, 0.02, -0.26],
    ];
    for (const [ax, ay, az] of armPositions) {
      const arm = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 0.028, 0.035),
        this.heroObjMat
      );
      arm.position.set(ax * 0.5, ay, az * 0.5);
      arm.rotation.y = Math.atan2(az, ax);
      this.heroObject.add(arm);

      const pod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.06, 0.065, 16),
        this.heroObjMat
      );
      pod.position.set(ax, ay + 0.02, az);
      this.heroObject.add(pod);

      const rotor = new THREE.Mesh(
        new THREE.PlaneGeometry(0.32, 0.32),
        this.rotorMat
      );
      rotor.rotation.x = -Math.PI * 0.5;
      rotor.position.set(ax, ay + 0.065, az);
      this.heroObject.add(rotor);
      this.rotors.push(rotor);
    }

    this.heroObject.position.set(0, 0.14, 0.0);
    this.scene.add(this.heroObject);
  }

  resize(): void {
    this.camera.aspect = config.width / Math.max(1, config.height);
    this.camera.updateProjectionMatrix();
    this.videoMat.uniforms.u_resolution.value.set(config.width, config.height);
  }

  update(dt: number, elapsed: number, bgColor: THREE.Color): void {
    this.bgColor.copy(bgColor);

    const effectiveActive = this.activeRatio * this.pathBasedRatio;
    const bgRatio = 1 - effectiveActive;

    // Update procedural hero video canvas when video is visible
    if (this.videoRatio < 0.99 && !config.prefersReducedMotion) {
      this.videoFallback.update(elapsed);
    }

    // Camera frame interpolation: 1..1.8 -> 0..99, 2.2..3 -> 99..149
    let frame = fit(this.animation, 1, 1.8, 0, 99);
    frame = fit(this.animation, 2.2, 3, frame, 149);
    const f0 = clamp(Math.floor(frame), 0, this.keyframes.length - 1);
    const f1 = clamp(f0 + 1, 0, this.keyframes.length - 1);
    const frac = frame - f0;

    const kf0 = this.keyframes[f0];
    const kf1 = this.keyframes[f1];
    this.basePos.lerpVectors(kf0.position, kf1.position, frac);
    this.baseQuat.slerpQuaternions(kf0.quaternion, kf1.quaternion, frac);
    const fov = mix(kf0.fov, kf1.fov, frac);

    // Camera look-at-mouse
    const lookStrength = fit(this.animation, 1, 2, 0, 1) * 0.03;
    const k = 1 - Math.exp(-dt * (input.isWheelScrolling ? 10 : 5));
    this.lookOffset.x = mix(this.lookOffset.x, input.easedMouse.x * lookStrength, k);
    this.lookOffset.y = mix(this.lookOffset.y, input.easedMouse.y * lookStrength, k);

    this.camera.position.copy(this.basePos);
    this.camera.position.x += this.lookOffset.x * 2.0;
    this.camera.position.y += this.lookOffset.y * 1.5;
    this.camera.quaternion.copy(this.baseQuat);
    if (Math.abs(this.camera.fov - fov) > 0.01) {
      this.camera.fov = fov;
      this.camera.updateProjectionMatrix();
    }

    // Video plane uniforms
    this.videoMat.uniforms.u_ratio.value = this.videoRatio;
    this.videoMat.uniforms.u_activeRatio.value = effectiveActive;
    this.videoMesh.visible = this.videoRatio < 0.999 && effectiveActive > 0.001;

    // Sky & terrain layers
    this.skyMat.uniforms.u_offsetY.value = this.animation * 0.14;
    this.skyMat.uniforms.u_bgRatio.value = bgRatio;
    this.terrainBgMat.uniforms.u_bgRatio.value = bgRatio;
    this.terrainFgMat.uniforms.u_bgRatio.value = bgRatio;

    // Clouds parallax + ascend
    const ascend = fit(this.animation, 0, 0.5, 0, 1);
    const aspect = config.width / Math.max(1, config.height);
    for (const c of this.clouds) {
      const t = ease.cubicOut(this.videoRatio);
      const px = mix(c.startPos.x, c.endPos.x, t);
      const py =
        mix(c.startPos.y, c.endPos.y, t) + ascend * c.ascendMult * 0.45;
      c.mesh.position.set(
        px - input.easedMouse.x * aspect * 0.01 * c.depthFactor * 6,
        py - input.easedMouse.y * 0.01 * c.depthFactor * 6,
        c.startPos.z
      );
      (c.mesh.material as THREE.MeshBasicMaterial).opacity =
        0.72 * effectiveActive * this.videoRatio;
    }

    // Hero 3D object visibility & rotor spin
    const objIn = fit(this.animation, 1.0, 1.5, 0, 1, ease.cubicOut);
    const objOut = fit(this.animation, 2.8, 3.0, 1, 0);
    const objOp = objIn * objOut;
    this.heroObject.visible = objOp > 0.005 && effectiveActive > 0.005;
    this.heroObject.rotation.y = elapsed * 0.25 + this.animation * 0.8;
    this.heroObject.position.y = 0.14 + Math.sin(elapsed * 1.4) * 0.025;

    const spinRate = 30 + scroll.scrollViewDelta * 12;
    this.rotorAngle += spinRate * dt;
    for (let i = 0; i < this.rotors.length; i++) {
      this.rotors[i].rotation.z = this.rotorAngle * (i % 2 === 0 ? 1 : -1);
    }
    this.heroObjMat.uniforms.u_opacity.value = objOp;
    this.heroObjMat.uniforms.u_bgRatio.value = bgRatio;
    this.rotorMat.uniforms.u_opacity.value = objOp;
    this.rotorMat.uniforms.u_spin.value = spinRate;
    this.rotorMat.uniforms.u_bgRatio.value = bgRatio;
  }

  dispose(): void {
    this.scene.traverse((obj) => {
      if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
    });
  }
}

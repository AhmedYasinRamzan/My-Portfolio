import * as THREE from 'three';
import { fit } from '../core/math';
import { config } from '../core/config';
import { input } from '../core/input';

export class ScreenPaint {
  private pingA: THREE.WebGLRenderTarget | null = null;
  private pingB: THREE.WebGLRenderTarget | null = null;
  private blurTarget: THREE.WebGLRenderTarget | null = null;

  private simScene = new THREE.Scene();
  private blurScene = new THREE.Scene();
  private robotScene = new THREE.Scene();
  private orthoCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  private simMat!: THREE.ShaderMaterial;
  private blurMat!: THREE.ShaderMaterial;
  private robotMat!: THREE.ShaderMaterial;
  private robotMesh!: THREE.Mesh;

  robotActiveRatio = 0;
  pathBasedRatio = 1;

  init(frontTex: THREE.Texture, backTex: THREE.Texture): void {
    const triGeo = new THREE.BufferGeometry();
    triGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)
    );

    this.simMat = new THREE.ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      uniforms: {
        u_prev: { value: null },
        u_resolution: { value: new THREE.Vector2(360, 225) },
        u_prevMouse: { value: new THREE.Vector2(-10, -10) },
        u_currMouse: { value: new THREE.Vector2(-10, -10) },
        u_mouseDelta: { value: new THREE.Vector2(0, 0) },
        u_radius: { value: 0 },
        u_time: { value: 0 },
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
        uniform sampler2D u_prev;
        uniform vec2 u_resolution;
        uniform vec2 u_prevMouse;
        uniform vec2 u_currMouse;
        uniform vec2 u_mouseDelta;
        uniform float u_radius;
        uniform float u_time;
        varying vec2 vUv;

        float sdSegment(vec2 p, vec2 a, vec2 b) {
          vec2 pa = p - a;
          vec2 ba = b - a;
          float h = clamp(dot(pa, ba) / max(0.0001, dot(ba, ba)), 0.0, 1.0);
          return length(pa - ba * h);
        }

        // Simple curl-like 2D advection
        vec2 curlAdvect(vec2 p, float t) {
          float s = 0.06;
          float nx = sin(p.y * s + t * 0.7) * cos(p.x * s * 0.8);
          float ny = cos(p.x * s - t * 0.7) * sin(p.y * s * 0.8);
          return vec2(nx, ny) * 1.75;
        }

        void main() {
          vec2 px = vUv * u_resolution;
          vec2 curl = curlAdvect(px, u_time);
          vec4 prev = texture2D(u_prev, clamp((px - curl * 0.35) / u_resolution, 0.0, 1.0));

          vec2 vel = (prev.xy - 0.5) * 0.985;
          float w1 = prev.z * 0.985;
          float w2 = prev.w * 0.75;

          if (u_radius > 0.5) {
            float d = sdSegment(px, u_prevMouse, u_currMouse);
            float brush = smoothstep(u_radius, 0.0, d);
            vec2 push = clamp(u_mouseDelta * 0.02 * 25.0, -0.45, 0.45);
            vel = mix(vel, push, brush * 0.8);
            w1 = max(w1, brush);
            w2 = max(w2, brush);
          }

          gl_FragColor = vec4(clamp(vel + 0.5, 0.0, 1.0), clamp(w1, 0.0, 1.0), clamp(w2, 0.0, 1.0));
        }
      `,
    });

    const simMesh = new THREE.Mesh(triGeo, this.simMat);
    simMesh.frustumCulled = false;
    this.simScene.add(simMesh);

    // 9-tap Gaussian blur into 1/16 target
    this.blurMat = new THREE.ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      uniforms: {
        u_src: { value: null },
        u_texel: { value: new THREE.Vector2(1 / 90, 1 / 56) },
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
        uniform sampler2D u_src;
        uniform vec2 u_texel;
        varying vec2 vUv;
        void main() {
          vec4 sum = vec4(0.0);
          float w[9];
          w[0]=0.0625; w[1]=0.125; w[2]=0.0625;
          w[3]=0.125;  w[4]=0.25;  w[5]=0.125;
          w[6]=0.0625; w[7]=0.125; w[8]=0.0625;
          int idx = 0;
          for (int y = -1; y <= 1; y++) {
            for (int x = -1; x <= 1; x++) {
              sum += texture2D(u_src, vUv + vec2(float(x), float(y)) * u_texel) * w[idx];
              idx++;
            }
          }
          gl_FragColor = sum;
        }
      `,
    });
    const blurMesh = new THREE.Mesh(triGeo, this.blurMat);
    blurMesh.frustumCulled = false;
    this.blurScene.add(blurMesh);

    // Robot / System slot image plane with 9-tap smear along paint velocity
    this.robotMat = new THREE.ShaderMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        u_front: { value: frontTex },
        u_back: { value: backTex },
        u_paint: { value: null },
        u_activeRatio: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        varying vec2 vScreenUv;
        void main() {
          vUv = uv;
          vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          vScreenUv = clip.xy * 0.5 + 0.5;
          gl_Position = clip;
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        uniform sampler2D u_front;
        uniform sampler2D u_back;
        uniform sampler2D u_paint;
        uniform float u_activeRatio;
        varying vec2 vUv;
        varying vec2 vScreenUv;

        void main() {
          vec4 p = texture2D(u_paint, clamp(vScreenUv, 0.0, 1.0));
          vec2 vel = (p.xy - 0.5) * 0.08;
          float paintWeight = clamp(p.z, 0.0, 1.0);

          vec4 frontSum = vec4(0.0);
          for (int i = -4; i <= 4; i++) {
            float fi = float(i) / 4.0;
            frontSum += texture2D(u_front, clamp(vUv + vel * fi, 0.0, 1.0));
          }
          vec4 front = frontSum / 9.0;
          vec4 back = texture2D(u_back, vUv);

          vec3 color = 0.5 * mix(front.rgb, back.rgb, paintWeight);
          float alpha = max(front.a, back.a) * 0.75 * smoothstep(0.0, 0.75, vUv.y) * u_activeRatio;
          gl_FragColor = vec4(color, alpha);
        }
      `,
    });

    this.robotMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.robotMat);
    this.robotScene.add(this.robotMesh);
    this.resize();
  }

  resize(): void {
    const qW = Math.max(16, Math.round(config.width / 4));
    const qH = Math.max(16, Math.round(config.height / 4));
    const bW = Math.max(8, Math.round(config.width / 16));
    const bH = Math.max(8, Math.round(config.height / 16));

    const opts: THREE.RenderTargetOptions = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      type: THREE.UnsignedByteType,
      format: THREE.RGBAFormat,
    };

    this.pingA?.dispose();
    this.pingB?.dispose();
    this.blurTarget?.dispose();

    this.pingA = new THREE.WebGLRenderTarget(qW, qH, opts);
    this.pingB = new THREE.WebGLRenderTarget(qW, qH, opts);
    this.blurTarget = new THREE.WebGLRenderTarget(bW, bH, opts);

    this.simMat.uniforms.u_resolution.value.set(qW, qH);
    this.blurMat.uniforms.u_texel.value.set(1 / bW, 1 / bH);
    this.robotMat.uniforms.u_paint.value = this.blurTarget.texture;
  }

  syncRobotRect(rect: DOMRect | null): void {
    if (!rect || rect.width < 2 || rect.height < 2) {
      this.robotActiveRatio = 0;
      return;
    }
    const vw = config.width;
    const vh = config.height;
    const wNdc = (rect.width / vw) * 2;
    const hNdc = (rect.height / vh) * 2;
    const cx = ((rect.left + rect.width * 0.5) / vw) * 2 - 1;
    const cy = 1 - ((rect.top + rect.height * 0.5) / vh) * 2;
    this.robotMesh.scale.set(wNdc, hNdc, 1);
    this.robotMesh.position.set(cx, cy, 0);
  }

  render(renderer: THREE.WebGLRenderer, elapsed: number): void {
    const effective = this.robotActiveRatio * this.pathBasedRatio;
    if (effective <= 0.005 || !this.pingA || !this.pingB || !this.blurTarget) return;

    const qW = this.pingA.width;
    const qH = this.pingA.height;
    const canPaint =
      input.hasMoved && (!config.isTouch || input.isDown);
    const radius = canPaint
      ? fit(input.mouseSpeedPx, 0, 100, 0, 100) * 0.25
      : 0;

    this.simMat.uniforms.u_prev.value = this.pingA.texture;
    this.simMat.uniforms.u_prevMouse.value.set(
      (input.prevMousePx.x / config.width) * qW,
      (1 - input.prevMousePx.y / config.height) * qH
    );
    this.simMat.uniforms.u_currMouse.value.set(
      (input.mousePx.x / config.width) * qW,
      (1 - input.mousePx.y / config.height) * qH
    );
    this.simMat.uniforms.u_mouseDelta.value.set(
      input.mouseDeltaPx.x,
      -input.mouseDeltaPx.y
    );
    this.simMat.uniforms.u_radius.value = radius;
    this.simMat.uniforms.u_time.value = elapsed;

    const prevTarget = renderer.getRenderTarget();

    // Step 1: Ping-pong simulation
    renderer.setRenderTarget(this.pingB);
    renderer.render(this.simScene, this.orthoCam);
    const tmp = this.pingA;
    this.pingA = this.pingB;
    this.pingB = tmp;

    // Step 2: 9-tap Gaussian blur into 1/16 target
    this.blurMat.uniforms.u_src.value = this.pingA.texture;
    renderer.setRenderTarget(this.blurTarget);
    renderer.render(this.blurScene, this.orthoCam);

    // Step 3: Draw robot image plane onto main screen
    renderer.setRenderTarget(prevTarget);
    this.robotMat.uniforms.u_activeRatio.value = effective;
    renderer.render(this.robotScene, this.orthoCam);
  }

  dispose(): void {
    this.pingA?.dispose();
    this.pingB?.dispose();
    this.blurTarget?.dispose();
  }
}

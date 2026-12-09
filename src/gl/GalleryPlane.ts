import * as THREE from 'three';
import { fit } from '../core/math';
import { config } from '../core/config';
import { createNoiseTexture, type GalleryCardAsset } from './proceduralAssets';

export class GalleryPlane {
  scene = new THREE.Scene();
  camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  activeRatio = 0;
  pathBasedRatio = 1;
  rangeRatio = 0;

  private mesh!: THREE.Mesh;
  private mat!: THREE.ShaderMaterial;
  private assets: GalleryCardAsset[] = [];
  private currentIndex = 0;
  private nextIndex = 0;
  private queuedIndex: number | null = null;
  private transitionRatio = 1;

  init(assets: GalleryCardAsset[]): void {
    this.assets = assets;
    const blueNoise = createNoiseTexture(128);

    this.mat = new THREE.ShaderMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        u_currTex: { value: assets[0]?.texture ?? null },
        u_nextTex: { value: assets[0]?.texture ?? null },
        u_noise: { value: blueNoise },
        u_ratio: { value: 1 },
        u_zoom: { value: 1 },
        u_planeAspect: { value: 16 / 10 },
        u_texAspect: { value: 16 / 10 },
        u_activeRatio: { value: 0 },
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
        uniform sampler2D u_currTex;
        uniform sampler2D u_nextTex;
        uniform sampler2D u_noise;
        uniform float u_ratio;
        uniform float u_zoom;
        uniform float u_planeAspect;
        uniform float u_texAspect;
        uniform float u_activeRatio;
        varying vec2 vUv;

        float cubicInOut(float t) {
          return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
        }

        vec2 coverUv(vec2 uv, float pAspect, float tAspect, float zoom) {
          vec2 s = (uv - 0.5) / max(0.01, zoom);
          if (pAspect > tAspect) {
            s.y *= tAspect / pAspect;
          } else {
            s.x *= pAspect / tAspect;
          }
          return s + 0.5;
        }

        vec3 spiralBlur(sampler2D tex, vec2 uv, float radiusPx, float jitter) {
          if (radiusPx < 0.25) return texture2D(tex, uv).rgb;
          vec3 acc = vec3(0.0);
          float goldenAngle = 2.39996323;
          float rad = radiusPx * 0.0012;
          for (int i = 0; i < 16; i++) {
            float fi = float(i);
            float r = sqrt((fi + 0.5) / 16.0) * rad;
            float a = fi * goldenAngle + jitter * 6.28318;
            acc += texture2D(tex, clamp(uv + vec2(cos(a), sin(a)) * r, 0.001, 0.999)).rgb;
          }
          return acc / 16.0;
        }

        void main() {
          float easedRatio = cubicInOut(clamp(u_ratio, 0.0, 1.0));
          float t = smoothstep(0.0, 1.0, easedRatio * 1.5 - vUv.y * 0.5);
          float jitter = texture2D(u_noise, vUv * 4.0).r;

          vec2 uvCurr = coverUv(vUv, u_planeAspect, u_texAspect, u_zoom);
          float nextScale = 0.92 + 0.08 * easedRatio;
          vec2 uvNext = coverUv(vUv, u_planeAspect, u_texAspect, u_zoom * nextScale);

          vec3 currCol = spiralBlur(u_currTex, uvCurr, 30.0 * t, jitter);
          vec3 nextCol = spiralBlur(u_nextTex, uvNext, 30.0 * (1.0 - t), jitter);

          vec3 col = mix(currCol, nextCol, t);
          gl_FragColor = vec4(col, u_activeRatio);
        }
      `,
    });

    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mat);
    this.scene.add(this.mesh);
  }

  selectIndex(idx: number): void {
    if (idx < 0 || idx >= this.assets.length) return;
    if (this.transitionRatio < 1) {
      this.queuedIndex = idx;
      return;
    }
    if (idx === this.currentIndex) return;
    this.nextIndex = idx;
    this.mat.uniforms.u_currTex.value = this.assets[this.currentIndex].texture;
    this.mat.uniforms.u_nextTex.value = this.assets[this.nextIndex].texture;
    this.transitionRatio = 0;
  }

  syncToRect(rect: DOMRect | null): void {
    if (!rect || rect.width < 2 || rect.height < 2) {
      this.activeRatio = 0;
      return;
    }
    const vw = config.width;
    const vh = config.height;
    const wNdc = (rect.width / vw) * 2;
    const hNdc = (rect.height / vh) * 2;
    const cx = ((rect.left + rect.width * 0.5) / vw) * 2 - 1;
    const cy = 1 - ((rect.top + rect.height * 0.5) / vh) * 2;

    this.mesh.scale.set(wNdc, hNdc, 1);
    this.mesh.position.set(cx, cy, 0);
    this.mat.uniforms.u_planeAspect.value = rect.width / Math.max(1, rect.height);
  }

  update(dt: number): void {
    if (this.transitionRatio < 1) {
      this.transitionRatio = Math.min(1, this.transitionRatio + dt);
      if (this.transitionRatio >= 1) {
        this.currentIndex = this.nextIndex;
        this.mat.uniforms.u_currTex.value = this.assets[this.currentIndex].texture;
        if (this.queuedIndex !== null && this.queuedIndex !== this.currentIndex) {
          const next = this.queuedIndex;
          this.queuedIndex = null;
          this.selectIndex(next);
        } else {
          this.queuedIndex = null;
        }
      }
    }

    this.mat.uniforms.u_ratio.value = this.transitionRatio;
    this.mat.uniforms.u_zoom.value = fit(this.rangeRatio, -1, 1, 1.25, 1);
    this.mat.uniforms.u_activeRatio.value =
      this.activeRatio * this.pathBasedRatio;
  }

  render(renderer: THREE.WebGLRenderer): void {
    if (this.activeRatio * this.pathBasedRatio <= 0.005) return;
    renderer.render(this.scene, this.camera);
  }

  dispose(): void {
    this.mesh?.geometry.dispose();
    this.mat?.dispose();
  }
}

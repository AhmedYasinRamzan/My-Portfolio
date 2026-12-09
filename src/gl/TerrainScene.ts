import * as THREE from 'three';
import { config } from '../core/config';
import { scroll } from '../core/scroll';
import { createTerrainHeightmap } from './proceduralAssets';

export class TerrainScene {
  scene = new THREE.Scene();
  camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  activeRatio = 0;
  targetActiveRatio = 0;

  private mat!: THREE.ShaderMaterial;

  init(): void {
    const heightTex = createTerrainHeightmap(512);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)
    );

    this.mat = new THREE.ShaderMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        u_height: { value: heightTex },
        u_time: { value: 0 },
        u_scrollOffset: { value: 0 },
        u_viewportH: { value: 900 },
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
        uniform sampler2D u_height;
        uniform float u_time;
        uniform float u_scrollOffset;
        uniform float u_viewportH;
        uniform float u_activeRatio;
        varying vec2 vUv;

        void main() {
          vec2 uv = vec2(vUv.x, fract(vUv.y + u_scrollOffset * 0.25));
          float h = texture2D(u_height, uv).r;

          // Contour lines: pow(line, viewportH / 200.0)
          float bands = fract(h * 16.0);
          float line = 1.0 - abs(bands * 2.0 - 1.0);
          float contour = pow(clamp(line, 0.0, 1.0), max(2.0, u_viewportH / 200.0));

          // Faint moving level band
          float movingBand = smoothstep(0.92, 1.0, fract(h * 4.0 - u_time * 0.1));

          // Diagonal light sweep
          float diag = smoothstep(0.86, 1.0, fract(vUv.x + vUv.y - u_time * 0.4));

          vec3 base = vec3(0.094, 0.094, 0.094); // #181818
          vec3 warm = vec3(1.0, 0.992, 0.878);
          vec3 col = base + warm * (contour * 0.085 + movingBand * 0.04 + diag * 0.03);

          gl_FragColor = vec4(col, u_activeRatio);
        }
      `,
    });

    const mesh = new THREE.Mesh(geo, this.mat);
    mesh.frustumCulled = false;
    this.scene.add(mesh);
  }

  update(dt: number, elapsed: number): void {
    const diff = this.targetActiveRatio - this.activeRatio;
    const step = 2.0 * dt;
    if (Math.abs(diff) <= step) {
      this.activeRatio = this.targetActiveRatio;
    } else {
      this.activeRatio += Math.sign(diff) * step;
    }

    this.mat.uniforms.u_time.value = elapsed;
    this.mat.uniforms.u_viewportH.value = config.height;
    this.mat.uniforms.u_scrollOffset.value =
      scroll.scrollView * (config.height / Math.max(1, config.width));
    this.mat.uniforms.u_activeRatio.value = this.activeRatio;
  }

  render(renderer: THREE.WebGLRenderer): void {
    if (this.activeRatio <= 0.005) return;
    renderer.render(this.scene, this.camera);
  }

  dispose(): void {
    this.mat?.dispose();
  }
}

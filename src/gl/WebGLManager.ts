import * as THREE from 'three';
import { config } from '../core/config';
import { HeroScene } from './HeroScene';
import { EngineScene } from './EngineScene';
import { GalleryPlane } from './GalleryPlane';
import { ScreenPaint } from './ScreenPaint';
import { TerrainScene } from './TerrainScene';
import {
  createGalleryAssets,
  createSpecsRobotTextures,
  type GalleryCardAsset,
} from './proceduralAssets';

export class WebGLManager {
  renderer: THREE.WebGLRenderer | null = null;
  hero = new HeroScene();
  engine = new EngineScene();
  gallery = new GalleryPlane();
  screenPaint = new ScreenPaint();
  terrain = new TerrainScene();
  galleryAssets: GalleryCardAsset[] = [];
  robotFallbackDataUrl = '';

  private canvas: HTMLCanvasElement | null = null;
  private bgColor = new THREE.Color('#121211');
  private targetBgColor = new THREE.Color('#121211');
  private isHomeRoute = true;
  private pathBasedRatio = 1;
  private initialized = false;

  init(): boolean {
    this.canvas = document.getElementById('canvas') as HTMLCanvasElement | null;
    if (!this.canvas) return false;

    const gl2 = this.canvas.getContext('webgl2', {
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
    });

    if (!gl2) {
      window.dispatchEvent(
        new CustomEvent('atlas:visual-failure', {
          detail: { reason: 'WebGL2 unavailable' },
        })
      );
      return false;
    }

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      context: gl2,
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.autoClear = false;
    this.renderer.setPixelRatio(config.dpr);
    this.renderer.setSize(config.width, config.height, false);

    this.canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      window.dispatchEvent(
        new CustomEvent('atlas:visual-failure', {
          detail: { reason: 'WebGL2 context lost' },
        })
      );
    });

    this.bgColor.set(config.colors.black);
    this.targetBgColor.set(config.colors.black);

    this.hero.init();
    this.engine.init();
    this.terrain.init();

    this.galleryAssets = createGalleryAssets();
    this.gallery.init(this.galleryAssets);

    const robotTex = createSpecsRobotTextures();
    this.robotFallbackDataUrl = robotTex.fallbackDataUrl;
    this.screenPaint.init(robotTex.front, robotTex.back);

    this.initialized = true;
    return true;
  }

  async compileShaders(
    onProgress: (compiled: number, total: number) => void
  ): Promise<void> {
    if (!this.renderer) {
      onProgress(1, 1);
      return;
    }
    const pairs: Array<[THREE.Scene, THREE.Camera]> = [
      [this.terrain.scene, this.terrain.camera],
      [this.hero.scene, this.hero.camera],
      [this.engine.scene, this.engine.camera],
      [this.gallery.scene, this.gallery.camera],
    ];
    let done = 0;
    for (const [s, c] of pairs) {
      try {
        if (typeof this.renderer.compileAsync === 'function') {
          await this.renderer.compileAsync(s, c);
        } else {
          this.renderer.compile(s, c);
        }
      } catch {
        // continue gracefully
      }
      done++;
      onProgress(done, pairs.length);
    }
  }

  setRouteMode(isHome: boolean): void {
    this.isHomeRoute = isHome;
    this.targetBgColor.set(isHome ? config.colors.black : config.colors.darkGrey);
    if (!isHome) {
      this.terrain.targetActiveRatio = 1;
    }
  }

  resize(): void {
    if (!this.renderer || !this.initialized) return;
    this.renderer.setPixelRatio(config.dpr);
    this.renderer.setSize(config.width, config.height, false);
    this.hero.resize();
    this.engine.resize();
    this.screenPaint.resize();
  }

  render(dt: number, elapsed: number): void {
    if (!this.renderer || !this.initialized || config.isStaticFallback) return;

    // Lerp background color between black (home) and dark-grey (other pages) at 2/s
    this.bgColor.lerp(this.targetBgColor, Math.min(1, dt * 2.0));

    // pathBasedRatio fades home WebGL layers at 3.33/s when leaving/entering home
    const targetPath = this.isHomeRoute ? 1 : 0;
    const diff = targetPath - this.pathBasedRatio;
    const step = 3.33 * dt;
    this.pathBasedRatio =
      Math.abs(diff) <= step ? targetPath : this.pathBasedRatio + Math.sign(diff) * step;

    this.hero.pathBasedRatio = this.pathBasedRatio;
    this.engine.pathBasedRatio = this.pathBasedRatio;
    this.gallery.pathBasedRatio = this.pathBasedRatio;
    this.screenPaint.pathBasedRatio = this.pathBasedRatio;

    this.terrain.update(dt, elapsed);
    this.hero.update(dt, elapsed, this.bgColor);
    this.engine.update(dt);
    this.gallery.update(dt);

    this.renderer.setRenderTarget(null);
    this.renderer.setClearColor(this.bgColor, 1);
    this.renderer.clear(true, true, false);

    // Composite order: Terrain -> Hero -> Blueprint Engine -> Gallery -> ScreenPaint Robot
    this.terrain.render(this.renderer);
    if (this.hero.activeRatio * this.pathBasedRatio > 0.005) {
      this.renderer.render(this.hero.scene, this.hero.camera);
    }
    this.renderer.clearDepth();
    this.engine.render(this.renderer);
    this.gallery.render(this.renderer);
    this.screenPaint.render(this.renderer, elapsed);
  }

  dispose(): void {
    this.hero.dispose();
    this.engine.dispose();
    this.gallery.dispose();
    this.screenPaint.dispose();
    this.terrain.dispose();
    this.renderer?.dispose();
    this.renderer = null;
    this.initialized = false;
  }
}

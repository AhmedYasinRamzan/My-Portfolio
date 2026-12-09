import { config } from './config';

export interface FrameCallbacks {
  onResize: () => void;
  onInputUpdate: (dt: number) => void;
  onScrollUpdate: (dt: number) => void;
  onPageUpdate: (dt: number, elapsed: number) => void;
  onUiUpdate: (dt: number, elapsed: number) => void;
  onGlRender: (dt: number, elapsed: number) => void;
  onInputPostUpdate: () => void;
}

export class FrameLoop {
  private rafId = 0;
  private lastTime = 0;
  private elapsed = 0;
  private needsResize = false;
  private running = false;
  private callbacks: FrameCallbacks;

  constructor(callbacks: FrameCallbacks) {
    this.callbacks = callbacks;
  }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    window.addEventListener('resize', this.onWindowResize, { passive: true });
    this.rafId = window.requestAnimationFrame(this.tick);
  }

  stop(): void {
    if (!this.running) return;
    this.running = false;
    window.removeEventListener('resize', this.onWindowResize);
    window.cancelAnimationFrame(this.rafId);
  }

  flagResize(): void {
    this.needsResize = true;
  }

  private onWindowResize = (): void => {
    // Flagged on event; handled at start of next frame
    this.needsResize = true;
  };

  private tick = (now: number): void => {
    if (!this.running) return;
    const rawDt = Math.max(0, (now - this.lastTime) / 1000);
    const dt = Math.min(rawDt, 1 / 20);
    this.lastTime = now;
    this.elapsed += dt;

    if (this.needsResize) {
      this.needsResize = false;
      config.updateViewport(window.innerWidth, window.innerHeight);
      this.callbacks.onResize();
    }

    this.callbacks.onInputUpdate(dt);
    this.callbacks.onScrollUpdate(dt);
    this.callbacks.onPageUpdate(dt, this.elapsed);
    this.callbacks.onUiUpdate(dt, this.elapsed);
    this.callbacks.onGlRender(dt, this.elapsed);
    this.callbacks.onInputPostUpdate();

    this.rafId = window.requestAnimationFrame(this.tick);
  };
}

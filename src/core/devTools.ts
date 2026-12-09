import { config } from './config';

export class DevTools {
  private gridEl: HTMLElement | null = null;
  private fpsEl: HTMLElement | null = null;
  private gridVisible = false;
  private frames = 0;
  private fpsAccum = 0;

  init(): void {
    window.addEventListener('keydown', this.onKeyDown);
    if (config.dev.showFps) {
      this.createFpsOverlay();
    }
  }

  destroy(): void {
    window.removeEventListener('keydown', this.onKeyDown);
    this.gridEl?.remove();
    this.fpsEl?.remove();
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === 'g' || e.key === 'G') {
      this.toggleGrid();
    }
  };

  toggleGrid(): void {
    this.gridVisible = !this.gridVisible;
    if (!this.gridEl) {
      const el = document.createElement('div');
      el.id = 'dev-grid-overlay';
      el.setAttribute('aria-hidden', 'true');
      const cols = Array.from({ length: 24 })
        .map(() => '<div class="dev-grid-col"></div>')
        .join('');
      el.innerHTML = `<div class="dev-grid-inner">${cols}</div>`;
      document.body.appendChild(el);
      this.gridEl = el;
    }
    this.gridEl.style.display = this.gridVisible ? 'block' : 'none';
  }

  private createFpsOverlay(): void {
    const el = document.createElement('div');
    el.id = 'dev-fps-overlay';
    el.textContent = 'FPS: --';
    document.body.appendChild(el);
    this.fpsEl = el;
  }

  update(dt: number): void {
    if (!this.fpsEl) return;
    this.frames++;
    this.fpsAccum += dt;
    if (this.fpsAccum >= 0.4) {
      const fps = Math.round(this.frames / this.fpsAccum);
      this.fpsEl.textContent = `FPS: ${fps} | DPR: ${config.dpr.toFixed(2)}`;
      this.frames = 0;
      this.fpsAccum = 0;
    }
  }
}

export const devTools = new DevTools();

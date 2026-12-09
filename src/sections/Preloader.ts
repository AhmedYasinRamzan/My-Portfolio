import { ease, fit } from '../core/math';
import { config } from '../core/config';
import { QueueLoader } from '../core/loader';

export class Preloader {
  startTime = 0;
  isDone = false;

  private rootEl: HTMLElement | null = null;
  private leftCol: HTMLElement | null = null;
  private rightCol: HTMLElement | null = null;
  private leftStrips: HTMLElement[] = [];
  private rightStrips: HTMLElement[] = [];
  private markWrap: HTMLElement | null = null;
  private wordSpans: HTMLElement[] = [];
  private percentEl: HTMLElement | null = null;
  private loader: QueueLoader;
  private startedExit = false;

  constructor(loader: QueueLoader) {
    this.loader = loader;
  }

  init(): void {
    this.rootEl = document.getElementById('preloader');
    if (!this.rootEl) {
      this.startTime = 2;
      this.isDone = true;
      return;
    }

    if (config.dev.skipAnimation || config.prefersReducedMotion) {
      this.hideImmediately();
      return;
    }

    this.leftCol = this.rootEl.querySelector('.preloader-col--left');
    this.rightCol = this.rootEl.querySelector('.preloader-col--right');
    this.leftStrips = Array.from(
      this.rootEl.querySelectorAll('.preloader-col--left .preloader-strip')
    );
    this.rightStrips = Array.from(
      this.rootEl.querySelectorAll('.preloader-col--right .preloader-strip')
    );
    this.markWrap = this.rootEl.querySelector('.preloader-mark-wrap');
    this.wordSpans = Array.from(
      this.rootEl.querySelectorAll('.preloader-wordmark span')
    );
    this.percentEl = document.getElementById('preloader-percent');
  }

  hideImmediately(): void {
    if (this.rootEl) {
      this.rootEl.style.display = 'none';
    }
    this.startTime = 2;
    this.isDone = true;
  }

  update(dt: number): void {
    if (this.isDone || !this.rootEl) {
      if (this.startTime < 2) this.startTime += dt;
      return;
    }

    const total = this.loader.update(dt);
    if (this.percentEl) {
      this.percentEl.textContent = `${String(Math.round(total * 100)).padStart(2, '0')}%`;
    }

    // Phase A: driven by total (0..1)
    const vh = config.height;
    const leftH = this.leftCol ? this.leftCol.offsetHeight : vh * 1.3;
    const rightH = this.rightCol ? this.rightCol.offsetHeight : vh * 1.3;

    if (this.leftCol) {
      const y = fit(total, 0, 1, 0, vh - leftH, ease.quintInOut);
      this.leftCol.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    }
    if (this.rightCol) {
      const y = fit(total, 0, 1, 0, -vh + rightH, ease.quintInOut);
      this.rightCol.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    }

    // Wordmark letters slide down 100% staggered (sineOut, stagger 0.2 over 0..0.5)
    const wc = Math.max(1, this.wordSpans.length - 1);
    for (let i = 0; i < this.wordSpans.length; i++) {
      const st = (i / wc) * 0.2;
      const y = fit(total, st, st + 0.3, 0, 100, ease.sineOut);
      this.wordSpans[i].style.transform = `translate3d(0, ${y.toFixed(1)}%, 0)`;
    }

    // Mark: 0.5..1 translateY, rotate 0->45deg, scale up
    if (this.markWrap) {
      const rot = fit(total, 0.5, 1, 0, 45, ease.sineOut);
      const scl = fit(total, 0.5, 1, 1, 1.65, ease.sineOut);
      const ty = fit(total, 0.5, 1, 0, -8, ease.sineOut);
      this.markWrap.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scl.toFixed(3)})`;
    }

    if (this.loader.isReady) {
      this.startedExit = true;
    }

    if (this.startedExit) {
      // startTime 0 -> 1 over 1s, continues growing past 1 for header docking (1.0..1.5)
      this.startTime += dt;
      const t = Math.min(1, this.startTime);

      const stripCount = Math.max(1, this.leftStrips.length - 1);
      for (let i = 0; i < this.leftStrips.length; i++) {
        const st = (i / stripCount) * 0.2;
        const x = fit(t, st, st + 0.6, 0, -101, ease.sineOut);
        this.leftStrips[i].style.transform = `translate3d(${x.toFixed(2)}%, 0, 0)`;
      }
      for (let i = 0; i < this.rightStrips.length; i++) {
        const st = (i / stripCount) * 0.2;
        const x = fit(t, st, st + 0.6, 0, 101, ease.sineOut);
        this.rightStrips[i].style.transform = `translate3d(${x.toFixed(2)}%, 0, 0)`;
      }

      if (this.markWrap) {
        this.markWrap.style.opacity = `${fit(t, 0, 0.55, 1, 0).toFixed(3)}`;
      }
      if (this.percentEl) {
        this.percentEl.style.opacity = `${fit(t, 0, 0.35, 1, 0).toFixed(3)}`;
      }

      if (this.startTime >= 1) {
        this.rootEl.style.display = 'none';
        this.isDone = true;
      }
    }
  }
}

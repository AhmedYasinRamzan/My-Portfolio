import { ease, fit } from '../core/math';
import { config } from '../core/config';

export class BackgroundGrid {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;

  currentWidth = 680;
  currentHeight = 220;
  targetWidth = 680;
  targetHeight = 220;

  yOffset = 0;
  private prevYOffset = 0;
  private targetYOffset = 0;
  private yOffsetClock = 0.5;

  showHorizontalLines = true;
  gradientRatio = 1; // 0 = fully visible, 1 = hidden

  init(): void {
    this.canvas = document.getElementById('background-grid') as HTMLCanvasElement | null;
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();
  }

  resize(): void {
    if (!this.canvas) return;
    const dpr = config.dpr;
    this.canvas.width = Math.round(config.width * dpr);
    this.canvas.height = Math.round(config.height * dpr);
  }

  setTargetFromElement(el: HTMLElement | null, showHorizontal = true): void {
    this.showHorizontalLines = showHorizontal;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;

    this.targetWidth = rect.width;
    this.targetHeight = rect.height;

    const newYOffset = rect.top + rect.height * 0.5 - config.height * 0.5;
    if (Math.abs(newYOffset - this.yOffset) > config.height * 0.35) {
      // Spec rule: jump start to new target if delta > 35% of viewport height
      this.prevYOffset = newYOffset;
      this.yOffset = newYOffset;
    } else {
      this.prevYOffset = this.yOffset;
    }
    this.targetYOffset = newYOffset;
    this.yOffsetClock = 0;
  }

  update(dt: number, pageTime: number): void {
    if (!this.canvas || !this.ctx || config.isStaticFallback) return;

    // Smooth convergence: width = fit(o, 0, 1, currentWidth, target) with o = fit(0.1*pageTime, 0, 1, 0, 1)
    const o = Math.max(dt * 4, fit(0.1 * pageTime, 0, 1, 0, 1) * dt * 6);
    this.currentWidth = fit(o, 0, 1, this.currentWidth, this.targetWidth);
    this.currentHeight = fit(o, 0, 1, this.currentHeight, this.targetHeight);

    if (this.yOffsetClock < 0.5) {
      this.yOffsetClock = Math.min(0.5, this.yOffsetClock + dt);
      this.yOffset = fit(
        this.yOffsetClock,
        0,
        0.5,
        this.prevYOffset,
        this.targetYOffset,
        ease.expoOut
      );
    }

    this.draw();
  }

  private draw(): void {
    if (!this.canvas || !this.ctx) return;
    const ctx = this.ctx;
    const dpr = config.dpr;
    const cw = this.canvas.width;
    const ch = this.canvas.height;

    ctx.clearRect(0, 0, cw, ch);
    if (this.gradientRatio >= 0.995) return;

    ctx.save();
    ctx.scale(dpr, dpr);

    const vw = config.width;
    const vh = config.height;
    const cx = vw * 0.5;
    const cy = vh * 0.5 + this.yOffset;
    const hw = this.currentWidth * 0.5;
    const hh = this.currentHeight * 0.5;
    const outerShift = vw * 0.12;

    ctx.strokeStyle = config.colors.warmWhite;
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.2;
    ctx.beginPath();

    // 4 inner vertical lines around frame + 4 outer vertical lines offset by 12% of width
    const vXs = [
      cx - (hw + 10),
      cx - (hw + 20),
      cx + (hw + 10),
      cx + (hw + 20),
      cx - (hw + 10) - outerShift,
      cx - (hw + 20) - outerShift,
      cx + (hw + 10) + outerShift,
      cx + (hw + 20) + outerShift,
    ];
    for (const x of vXs) {
      const px = Math.round(x) + 0.5;
      ctx.moveTo(px, 0);
      ctx.lineTo(px, vh);
    }

    // 4 horizontal lines around frame when showHorizontalLines is true
    if (this.showHorizontalLines) {
      const hYs = [
        cy - (hh + 10),
        cy - (hh + 20),
        cy + (hh + 10),
        cy + (hh + 20),
      ];
      for (const y of hYs) {
        const py = Math.round(y) + 0.5;
        ctx.moveTo(0, py);
        ctx.lineTo(vw, py);
      }
    }

    ctx.stroke();

    // Apply vertical destination-in gradient mask driven by gradientRatio (0 = visible, 1 = hidden)
    if (this.gradientRatio > 0.001) {
      ctx.globalCompositeOperation = 'destination-in';
      ctx.globalAlpha = 1;
      const edge = 0.15;
      const cutoff = 1 - this.gradientRatio;
      const grad = ctx.createLinearGradient(0, 0, 0, vh);
      const stopA = Math.max(0, Math.min(1, cutoff - edge));
      const stopB = Math.max(0, Math.min(1, cutoff));
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(stopA, 'rgba(255,255,255,1)');
      grad.addColorStop(stopB, 'rgba(255,255,255,0)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, vw, vh);
    }

    ctx.restore();
  }
}

import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ease, fit } from './math';
import { config } from './config';
import { ScrollRange } from './scrollRange';

// GSAP is used STRICTLY for SplitText only (zero tweens/timelines)
gsap.registerPlugin(SplitText);

export class TitleAnimation {
  readonly element: HTMLElement;
  private split: SplitText | null = null;
  private chars: HTMLElement[] = [];
  private range: ScrollRange;
  private clock = 0;
  private triggered = false;
  private originalText: string;

  constructor(element: HTMLElement) {
    this.element = element;
    this.originalText = element.textContent?.trim() || '';
    if (!element.getAttribute('aria-label') && this.originalText) {
      element.setAttribute('aria-label', this.originalText);
    }
    this.range = new ScrollRange(element);
    this.buildSplit();
  }

  private buildSplit(): void {
    this.revert();
    if (config.prefersReducedMotion || config.isStaticFallback) return;

    try {
      this.split = new SplitText(this.element, {
        type: 'lines,words,chars',
      });
      this.chars = (this.split.chars as HTMLElement[]) || [];
      for (const ch of this.chars) {
        ch.setAttribute('aria-hidden', 'true');
        const mask = document.createElement('span');
        mask.style.display = 'inline-block';
        mask.style.overflow = 'clip';
        mask.style.verticalAlign = 'top';
        ch.parentNode?.insertBefore(mask, ch);
        mask.appendChild(ch);
        ch.style.display = 'inline-block';
        ch.style.transform = 'translate3d(0, 1.2em, 0)';
      }
    } catch {
      this.chars = [];
    }
  }

  resize(): void {
    this.buildSplit();
    this.range.measure();
    if (this.triggered) {
      this.applyStyles();
    }
  }

  reset(): void {
    this.clock = 0;
    this.triggered = false;
    for (const ch of this.chars) {
      ch.style.transform = 'translate3d(0, 1.2em, 0)';
    }
  }

  update(dt: number, canStart = true): void {
    this.range.update();
    if (config.prefersReducedMotion || config.isStaticFallback) return;

    if (!this.range.isActive) {
      if (this.triggered) this.reset();
      return;
    }

    if (canStart && this.range.showScreenOffset > 0.25) {
      this.triggered = true;
    }

    if (this.triggered) {
      this.clock += dt;
      this.applyStyles();
    }
  }

  private applyStyles(): void {
    for (let i = 0; i < this.chars.length; i++) {
      const start = i * 0.04;
      const y = fit(this.clock, start, start + 0.75, 1.2, 0, ease.expoOut);
      this.chars[i].style.transform = `translate3d(0, ${y.toFixed(4)}em, 0)`;
    }
  }

  revert(): void {
    if (this.split) {
      try {
        this.split.revert();
      } catch {
        // ignore
      }
      this.split = null;
    }
    this.chars = [];
  }
}

export class ParagraphAnimation {
  readonly element: HTMLElement;
  private split: SplitText | null = null;
  private words: HTMLElement[] = [];
  private range: ScrollRange;
  private clock = 0;
  private triggered = false;
  private originalText: string;

  constructor(element: HTMLElement) {
    this.element = element;
    this.originalText = element.textContent?.trim() || '';
    if (!element.getAttribute('aria-label') && this.originalText) {
      element.setAttribute('aria-label', this.originalText);
    }
    this.range = new ScrollRange(element);
    this.buildSplit();
  }

  private buildSplit(): void {
    this.revert();
    if (config.prefersReducedMotion || config.isStaticFallback) return;

    try {
      this.split = new SplitText(this.element, { type: 'lines,words' });
      this.words = (this.split.words as HTMLElement[]) || [];
      for (const w of this.words) {
        w.setAttribute('aria-hidden', 'true');
        w.style.opacity = '0';
      }
    } catch {
      this.words = [];
    }
  }

  resize(): void {
    this.buildSplit();
    this.range.measure();
    if (this.triggered) {
      this.applyStyles();
    }
  }

  reset(): void {
    this.clock = 0;
    this.triggered = false;
    for (const w of this.words) {
      w.style.opacity = '0';
    }
  }

  update(dt: number, canStart = true): void {
    this.range.update();
    if (config.prefersReducedMotion || config.isStaticFallback) return;

    if (!this.range.isActive) {
      if (this.triggered) this.reset();
      return;
    }

    if (canStart && this.range.showScreenOffset > 0.25) {
      this.triggered = true;
    }

    if (this.triggered) {
      this.clock += dt;
      this.applyStyles();
    }
  }

  private applyStyles(): void {
    for (let i = 0; i < this.words.length; i++) {
      const start = i * 0.0075;
      const op = fit(this.clock, start, start + 0.75, 0, 1);
      this.words[i].style.opacity = op.toFixed(3);
    }
  }

  revert(): void {
    if (this.split) {
      try {
        this.split.revert();
      } catch {
        // ignore
      }
      this.split = null;
    }
    this.words = [];
  }
}

export { SplitText };

import { clamp, fit } from './math';
import { config } from './config';

export class ScrollManager {
  scrollPixel = 0;
  targetScroll = 0;
  scrollView = 0;
  scrollViewDelta = 0;
  contentHeight = 900;
  maxScroll = 0;
  isNativeMode = false;
  locked = false;

  private prevScrollView = 0;
  private contentEl: HTMLElement | null = null;
  private indicatorEl: HTMLElement | null = null;
  private indicatorThumbEl: HTMLElement | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private isInternalScroll = false;
  private isDraggingBar = false;
  private listenersBound = false;
  private onContentResizeCallbacks: Array<() => void> = [];

  init(contentEl: HTMLElement | null): void {
    this.contentEl = contentEl;
    this.indicatorEl = document.getElementById('scroll-indicator');
    this.indicatorThumbEl = document.getElementById('scroll-indicator__bar');
    this.isNativeMode =
      config.isTouch || config.isMobile || config.isStaticFallback;

    this.applyModeClasses();
    this.measureContent();
    this.bindListeners();

    if (this.contentEl && typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => {
        this.measureContent();
        for (const cb of this.onContentResizeCallbacks) cb();
      });
      this.resizeObserver.observe(this.contentEl);
    }

    this.scrollPixel = window.scrollY || 0;
    this.targetScroll = this.scrollPixel;
    this.scrollView = this.scrollPixel / config.height;
    this.prevScrollView = this.scrollView;
  }

  onContentResize(cb: () => void): () => void {
    this.onContentResizeCallbacks.push(cb);
    return () => {
      this.onContentResizeCallbacks = this.onContentResizeCallbacks.filter(
        (fn) => fn !== cb
      );
    };
  }

  private applyModeClasses(): void {
    document.documentElement.classList.toggle(
      'is-virtual-scroll',
      !this.isNativeMode
    );
    document.documentElement.classList.toggle(
      'is-native-scroll',
      this.isNativeMode
    );
    if (this.contentEl) {
      if (this.isNativeMode) {
        this.contentEl.style.position = '';
        this.contentEl.style.top = '';
        this.contentEl.style.left = '';
        this.contentEl.style.width = '';
        this.contentEl.style.transform = '';
        document.body.style.height = '';
      } else {
        this.contentEl.style.position = 'fixed';
        this.contentEl.style.top = '0';
        this.contentEl.style.left = '0';
        this.contentEl.style.width = '100%';
      }
    }
  }

  measureContent(): void {
    if (!this.contentEl) return;
    this.contentHeight = Math.max(
      config.height,
      Math.round(this.contentEl.scrollHeight)
    );
    this.maxScroll = Math.max(0, this.contentHeight - config.height);
    if (!this.isNativeMode) {
      document.body.style.height = `${this.contentHeight}px`;
    } else {
      document.body.style.height = '';
    }
    this.targetScroll = clamp(this.targetScroll, 0, this.maxScroll);
    this.scrollPixel = clamp(this.scrollPixel, 0, this.maxScroll);
  }

  resize(): void {
    const nextNative =
      config.isTouch || config.isMobile || config.isStaticFallback;
    if (nextNative !== this.isNativeMode) {
      this.isNativeMode = nextNative;
      this.applyModeClasses();
    }
    this.measureContent();
  }

  disableVirtualScroll(): void {
    this.isNativeMode = true;
    this.applyModeClasses();
    this.unbindVirtualListeners();
  }

  private bindListeners(): void {
    if (this.listenersBound) return;
    this.listenersBound = true;
    window.addEventListener('wheel', this.onWheel, { passive: false });
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('scroll', this.onNativeScroll, { passive: true });

    if (this.indicatorEl) {
      this.indicatorEl.addEventListener('pointerdown', this.onBarPointerDown);
      window.addEventListener('pointermove', this.onBarPointerMove);
      window.addEventListener('pointerup', this.onBarPointerUp);
    }
  }

  private unbindVirtualListeners(): void {
    window.removeEventListener('wheel', this.onWheel);
    window.removeEventListener('keydown', this.onKeyDown);
  }

  destroy(): void {
    if (!this.listenersBound) return;
    this.listenersBound = false;
    this.unbindVirtualListeners();
    window.removeEventListener('scroll', this.onNativeScroll);
    if (this.indicatorEl) {
      this.indicatorEl.removeEventListener('pointerdown', this.onBarPointerDown);
    }
    window.removeEventListener('pointermove', this.onBarPointerMove);
    window.removeEventListener('pointerup', this.onBarPointerUp);
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
  }

  private onWheel = (e: WheelEvent): void => {
    if (this.isNativeMode || this.locked) return;
    if (e.ctrlKey || e.metaKey) return;
    const target = e.target as HTMLElement | null;
    if (target && target.closest('[data-native-scroll]')) return;

    e.preventDefault();
    let dy = e.deltaY;
    if (e.deltaMode === 1) dy *= 32;
    else if (e.deltaMode === 2) dy *= config.height;
    dy = clamp(dy, -200, 200);
    this.targetScroll = clamp(this.targetScroll + dy, 0, this.maxScroll);
  };

  private onKeyDown = (e: KeyboardEvent): void => {
    if (this.isNativeMode || this.locked) return;
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      this.targetScroll = clamp(this.targetScroll + 100, 0, this.maxScroll);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      this.targetScroll = clamp(this.targetScroll - 100, 0, this.maxScroll);
    } else if (e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) {
      e.preventDefault();
      this.targetScroll = clamp(
        this.targetScroll + config.height * 0.9,
        0,
        this.maxScroll
      );
    } else if (e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) {
      e.preventDefault();
      this.targetScroll = clamp(
        this.targetScroll - config.height * 0.9,
        0,
        this.maxScroll
      );
    } else if (e.key === 'Home') {
      e.preventDefault();
      this.targetScroll = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      this.targetScroll = this.maxScroll;
    }
  };

  private onNativeScroll = (): void => {
    if (this.isInternalScroll) return;
    const y = window.scrollY || 0;
    if (this.isNativeMode) {
      this.scrollPixel = y;
      this.targetScroll = y;
    } else {
      // Import external scrollbar drag or browser jump
      if (Math.abs(y - this.scrollPixel) > 1.5) {
        this.targetScroll = clamp(y, 0, this.maxScroll);
        this.scrollPixel = this.targetScroll;
      }
    }
  };

  private onBarPointerDown = (e: PointerEvent): void => {
    if (this.isNativeMode || !this.indicatorEl) return;
    this.isDraggingBar = true;
    this.scrubFromPointer(e.clientY);
  };

  private onBarPointerMove = (e: PointerEvent): void => {
    if (!this.isDraggingBar) return;
    this.scrubFromPointer(e.clientY);
  };

  private onBarPointerUp = (): void => {
    this.isDraggingBar = false;
  };

  private scrubFromPointer(clientY: number): void {
    if (!this.indicatorEl) return;
    const rect = this.indicatorEl.getBoundingClientRect();
    const frac = clamp((clientY - rect.top) / Math.max(1, rect.height), 0, 1);
    this.targetScroll = frac * this.maxScroll;
  }

  scrollToPixel(px: number, instant = false): void {
    const clamped = clamp(px, 0, this.maxScroll);
    this.targetScroll = clamped;
    if (instant || this.isNativeMode) {
      this.scrollPixel = clamped;
      this.isInternalScroll = true;
      window.scrollTo({ top: clamped, behavior: 'instant' as ScrollBehavior });
      this.isInternalScroll = false;
    }
  }

  scrollTo(
    elementOrId: HTMLElement | string | number,
    offset = 0,
    instant = false
  ): void {
    if (typeof elementOrId === 'number') {
      this.scrollToPixel(elementOrId + offset, instant);
      return;
    }
    const el =
      typeof elementOrId === 'string'
        ? document.getElementById(elementOrId.replace(/^#/, '')) ||
          document.querySelector<HTMLElement>(elementOrId)
        : elementOrId;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = rect.top + this.scrollPixel;
    this.scrollToPixel(docTop + offset, instant);
  }

  update(dt: number, startTime = 1): void {
    if (this.isNativeMode) {
      this.scrollPixel = window.scrollY || 0;
      this.targetScroll = this.scrollPixel;
    } else {
      const diff = this.targetScroll - this.scrollPixel;
      if (Math.abs(diff) < 0.1) {
        this.scrollPixel = this.targetScroll;
      } else {
        this.scrollPixel += diff * (1 - Math.exp(-12 * dt));
      }

      if (this.contentEl) {
        this.contentEl.style.transform = `translate3d(0, ${-this.scrollPixel}px, 0)`;
      }

      if (Math.abs((window.scrollY || 0) - this.scrollPixel) >= 0.5) {
        this.isInternalScroll = true;
        window.scrollTo({
          top: this.scrollPixel,
          behavior: 'instant' as ScrollBehavior,
        });
        this.isInternalScroll = false;
      }
    }

    this.scrollView = this.scrollPixel / Math.max(1, config.height);
    this.scrollViewDelta = this.scrollView - this.prevScrollView;
    this.prevScrollView = this.scrollView;

    // Update custom right-edge scroll indicator
    if (this.indicatorEl && this.indicatorThumbEl) {
      if (this.isNativeMode) {
        this.indicatorEl.style.display = 'none';
      } else {
        this.indicatorEl.style.display = '';
        const slideIn = fit(startTime, 0.5, 1, 100, 0);
        this.indicatorEl.style.transform = `translate3d(${slideIn}%, 0, 0)`;
        const contentScreens = Math.max(1, this.contentHeight / config.height);
        const thumbPct = clamp(100 / contentScreens, 6, 40);
        const progress =
          this.maxScroll > 0 ? this.scrollPixel / this.maxScroll : 0;
        this.indicatorThumbEl.style.height = `${thumbPct}%`;
        this.indicatorThumbEl.style.top = `${progress * (100 - thumbPct)}%`;
      }
    }
  }
}

export const scroll = new ScrollManager();

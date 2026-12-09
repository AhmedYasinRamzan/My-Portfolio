export interface ThemeColors {
  white: string;
  warmWhite: string;
  black: string;
  darkGrey: string;
  primary: string;
}

export interface DevFlags {
  skipAnimation: boolean;
  jumpSection: string | null;
  jumpOffset: number;
  showFps: boolean;
  dprOverride: number | null;
}

export const config = {
  isTouch: false,
  isMobile: false,
  prefersReducedMotion: false,
  isStaticFallback: false,
  dpr: 1,
  width: 1440,
  height: 900,
  colors: {
    white: '#eee8e8',
    warmWhite: '#fffde0',
    black: '#121211',
    darkGrey: '#181818',
    primary: '#d8d5c8',
  } as ThemeColors,
  dev: {
    skipAnimation: false,
    jumpSection: null,
    jumpOffset: 0,
    showFps: false,
    dprOverride: null,
  } as DevFlags,

  init(): void {
    const params = new URLSearchParams(window.location.search);
    this.dev.skipAnimation = params.get('skipAnimation') === '1';
    this.dev.jumpSection = params.get('jumpSection');
    this.dev.jumpOffset = Number(params.get('jumpOffset') || 0) || 0;
    this.dev.showFps = params.get('showFps') === '1';
    const dprParam = params.get('dpr');
    this.dev.dprOverride = dprParam ? Number(dprParam) || null : null;

    this.prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const narrow = window.innerWidth < 768;
    this.isTouch = coarse || ('ontouchstart' in window && narrow);
    this.isMobile = narrow;

    this.readCssColors();
    this.updateViewport(window.innerWidth, window.innerHeight);
  },

  readCssColors(): void {
    const styles = getComputedStyle(document.documentElement);
    const get = (name: string, fallback: string) =>
      styles.getPropertyValue(name).trim() || fallback;
    this.colors = {
      white: get('--color-white', '#eee8e8'),
      warmWhite: get('--color-warm-white', '#fffde0'),
      black: get('--color-black', '#121211'),
      darkGrey: get('--color-dark-grey', '#181818'),
      primary: get('--color-primary', '#d8d5c8'),
    };
  },

  updateViewport(w: number, h: number): void {
    this.width = Math.max(1, w);
    this.height = Math.max(1, h);
    this.isMobile = w < 768;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    this.isTouch = coarse || ('ontouchstart' in window && w < 768);

    // DPR = min(1.5, devicePixelRatio), also cap total drawing pixels at 2560*1440
    let dpr =
      this.dev.dprOverride !== null
        ? Math.max(0.5, Math.min(3, this.dev.dprOverride))
        : Math.min(1.5, window.devicePixelRatio || 1);

    const maxPixels = 2560 * 1440;
    const currentPixels = this.width * dpr * (this.height * dpr);
    if (currentPixels > maxPixels) {
      dpr = Math.sqrt(maxPixels / (this.width * this.height));
    }
    this.dpr = Math.max(0.5, dpr);

    document.documentElement.style.setProperty('--vh', `${this.height * 0.01}px`);
  },
};

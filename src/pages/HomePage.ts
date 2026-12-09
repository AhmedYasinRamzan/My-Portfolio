import {
  clamp,
  createSeededRandom,
  ease,
  fit,
  mix,
} from '../core/math';
import { config } from '../core/config';
import { scroll } from '../core/scroll';
import { ScrollRange } from '../core/scrollRange';
import {
  ParagraphAnimation,
  SplitText,
  TitleAnimation,
} from '../core/textAnimation';
import { BackgroundGrid } from '../sections/BackgroundGrid';
import { WebGLManager } from '../gl/WebGLManager';
import { createCtaBackdropDataUrl } from '../gl/proceduralAssets';

interface SplitRecord {
  split: SplitText;
  revert: () => void;
}

export interface PageController {
  init(): void;
  resize(): void;
  update(dt: number, elapsed: number, startTime: number, pageTime: number): void;
  destroy(): void;
}

export class HomePage implements PageController {
  private root: HTMLElement;
  private gl: WebGLManager;
  private bgGrid: BackgroundGrid;

  // Ranges
  private heroRange: ScrollRange | null = null;
  private introRange: ScrollRange | null = null;
  private droneRange: ScrollRange | null = null;
  private motorRange: ScrollRange | null = null;
  private thesisRange: ScrollRange | null = null;
  private thesisImgRange: ScrollRange | null = null;
  private galleryRange: ScrollRange | null = null;
  private specsRange: ScrollRange | null = null;
  private specsMarkRange: ScrollRange | null = null;
  private specsCardRanges: ScrollRange[] = [];
  private ctaRange: ScrollRange | null = null;

  // Elements
  private heroInner: HTMLElement | null = null;
  private heroTitleEl: HTMLElement | null = null;
  private heroCopyEl: HTMLElement | null = null;
  private heroScrollCta: HTMLElement | null = null;
  private heroChars: Array<{
    el: HTMLElement;
    fromX: number;
    fromY: number;
    rand: number;
    idxInLine: number;
    lineIdx: number;
    lineLen: number;
  }> = [];
  private scrollCtaOpacity = 1;

  private introInner: HTMLElement | null = null;
  private introChars: HTMLElement[] = [];

  private droneInner: HTMLElement | null = null;
  private droneChars: Array<{ el: HTMLElement; rand: number }> = [];
  private droneWords: HTMLElement[] = [];

  private motorInner: HTMLElement | null = null;
  private motorNavItems: HTMLElement[] = [];
  private motorNumbers: HTMLElement[] = [];
  private motorTitles: HTMLElement[] = [];
  private motorLines: HTMLElement[] = [];
  private motorDescWords: HTMLElement[][] = [];
  private motorDescRatios = [1, 0, 0, 0];
  private motorLineRatios = [1, 0, 0, 0];
  private activeMotorIndex = 0;
  private engineIndexEased = 0;

  private thesisImg: HTMLImageElement | null = null;
  private thesisParaAnim: ParagraphAnimation | null = null;

  private galleryStageEl: HTMLElement | null = null;
  private galleryFallbackImg: HTMLImageElement | null = null;
  private galleryCaptionEl: HTMLElement | null = null;
  private galleryButtons: HTMLButtonElement[] = [];

  private specsMarkEl: HTMLElement | null = null;
  private specsMarkSeen = false;
  private specsMarkClock = 0;
  private specsRobotSlot: HTMLElement | null = null;
  private specsCardStates: Array<{
    card: HTMLElement;
    outline: HTMLElement | null;
    title: HTMLElement | null;
    desc: HTMLElement | null;
    tags: HTMLElement[];
    progress: number;
  }> = [];

  private ctaBgImg: HTMLImageElement | null = null;
  private ctaTitleEl: HTMLElement | null = null;
  private ctaTitleAnim: TitleAnimation | null = null;

  private splits: SplitRecord[] = [];

  constructor(root: HTMLElement, gl: WebGLManager, bgGrid: BackgroundGrid) {
    this.root = root;
    this.gl = gl;
    this.bgGrid = bgGrid;
  }

  init(): void {
    this.initHero();
    this.initIntro();
    this.initDrone();
    this.initMotor();
    this.initThesis();
    this.initGallery();
    this.initSpecs();
    this.initCta();
    this.initFooterDialog();

    this.bgGrid.setTargetFromElement(this.heroTitleEl, true);
  }

  private addSplit(el: HTMLElement, type: string): SplitText | null {
    if (config.prefersReducedMotion || config.isStaticFallback) return null;
    try {
      const split = new SplitText(el, { type });
      this.splits.push({ split, revert: () => split.revert() });
      return split;
    } catch {
      return null;
    }
  }

  private initHero(): void {
    const sec = this.root.querySelector<HTMLElement>('#home-hero');
    if (!sec) return;
    this.heroRange = new ScrollRange(sec);
    this.heroInner = sec.querySelector('.pinned-inner');
    this.heroTitleEl = sec.querySelector('.hero-title');
    this.heroCopyEl = sec.querySelector('.hero-copy');
    this.heroScrollCta = sec.querySelector('.hero-scroll-cta');

    if (this.heroTitleEl && !config.prefersReducedMotion && !config.isStaticFallback) {
      const rand = createSeededRandom('hero-title-chars');
      const lineEls = Array.from(
        this.heroTitleEl.querySelectorAll<HTMLElement>('.hero-line')
      );
      const titleRect = this.heroTitleEl.getBoundingClientRect();

      lineEls.forEach((lineEl, lineIdx) => {
        const lineRect = lineEl.getBoundingClientRect();
        const fromX =
          (titleRect.width - lineRect.width) * 0.5 -
          (lineRect.left - titleRect.left);
        const fromY =
          (titleRect.height - lineEls.length * lineRect.height) * 0.5 -
          (lineRect.top - titleRect.top) +
          lineRect.height * lineIdx;

        const sp = this.addSplit(lineEl, 'chars');
        const chars = (sp?.chars as HTMLElement[]) || [];
        chars.forEach((ch, idxInLine) => {
          ch.setAttribute('aria-hidden', 'true');
          ch.style.display = 'inline-block';
          ch.style.opacity = '0';
          this.heroChars.push({
            el: ch,
            fromX,
            fromY,
            rand: rand(),
            idxInLine,
            lineIdx,
            lineLen: chars.length,
          });
        });
      });
    }
  }

  private initIntro(): void {
    const sec = this.root.querySelector<HTMLElement>('#home-intro');
    if (!sec) return;
    this.introRange = new ScrollRange(sec);
    this.introInner = sec.querySelector('.pinned-inner');
    const st = sec.querySelector<HTMLElement>('.intro-statement');
    if (st) {
      st.setAttribute('aria-label', st.textContent?.trim() || '');
      const sp = this.addSplit(st, 'words,chars');
      this.introChars = (sp?.chars as HTMLElement[]) || [];
      for (const ch of this.introChars) {
        ch.setAttribute('aria-hidden', 'true');
        ch.style.display = 'inline-block';
      }
    }
  }

  private initDrone(): void {
    const sec = this.root.querySelector<HTMLElement>('#home-drone');
    if (!sec) return;
    this.droneRange = new ScrollRange(sec);
    this.droneInner = sec.querySelector('.pinned-inner');
    const title = sec.querySelector<HTMLElement>('.drone-title');
    const desc = sec.querySelector<HTMLElement>('.drone-desc');

    if (title) {
      const rand = createSeededRandom('drone-title');
      const sp = this.addSplit(title, 'words,chars');
      const chars = (sp?.chars as HTMLElement[]) || [];
      for (const ch of chars) {
        ch.style.display = 'inline-block';
        this.droneChars.push({ el: ch, rand: rand() });
      }
    }
    if (desc) {
      const sp = this.addSplit(desc, 'words');
      this.droneWords = (sp?.words as HTMLElement[]) || [];
    }
  }

  private initMotor(): void {
    const sec = this.root.querySelector<HTMLElement>('#home-motor');
    if (!sec) return;
    this.motorRange = new ScrollRange(sec);
    this.motorInner = sec.querySelector('.pinned-inner');
    this.motorNavItems = Array.from(sec.querySelectorAll('.motor-nav li'));
    this.motorNumbers = Array.from(sec.querySelectorAll('.motor-numbers span'));
    this.motorTitles = Array.from(sec.querySelectorAll('.motor-titles span'));
    this.motorLines = Array.from(sec.querySelectorAll('.motor-lines span'));

    const descs = Array.from(sec.querySelectorAll<HTMLElement>('.motor-desc'));
    this.motorDescWords = descs.map((d) => {
      const sp = this.addSplit(d, 'lines,words');
      const words = (sp?.words as HTMLElement[]) || [];
      for (const w of words) w.style.display = 'inline-block';
      return words;
    });

    this.motorNavItems.forEach((li, idx) => {
      const btn = li.querySelector('button');
      btn?.addEventListener('click', () => {
        if (!this.motorRange) return;
        const targetPx =
          this.motorRange.docTop + (this.motorRange.height * idx) / 4;
        scroll.scrollToPixel(targetPx, false);
      });
    });
  }

  private initThesis(): void {
    const sec = this.root.querySelector<HTMLElement>('#home-thesis');
    if (!sec) return;
    this.thesisRange = new ScrollRange(sec);
    const imgWrap = sec.querySelector<HTMLElement>('.thesis-media');
    this.thesisImg = sec.querySelector<HTMLImageElement>('.thesis-media img');
    if (imgWrap) this.thesisImgRange = new ScrollRange(imgWrap);

    const stmt = sec.querySelector<HTMLElement>('.thesis-statement');
    if (stmt) this.thesisParaAnim = new ParagraphAnimation(stmt);
  }

  private initGallery(): void {
    const sec = this.root.querySelector<HTMLElement>('#home-gallery');
    if (!sec) return;
    this.galleryRange = new ScrollRange(sec);
    this.galleryStageEl = sec.querySelector('#gallery-stage');
    this.galleryFallbackImg = sec.querySelector('.gallery-fallback-img');
    this.galleryCaptionEl = sec.querySelector('#gallery-caption');
    this.galleryButtons = Array.from(
      sec.querySelectorAll<HTMLButtonElement>('.thumbnail-button')
    );

    const assets = this.gl.galleryAssets;
    if (assets.length > 0) {
      if (this.galleryFallbackImg) {
        this.galleryFallbackImg.src = assets[0].dataUrl;
      }
      this.galleryButtons.forEach((btn, idx) => {
        const img = btn.querySelector('img');
        if (img && assets[idx]) img.src = assets[idx].dataUrl;
        btn.addEventListener('click', () => this.selectGalleryIndex(idx));
      });
    }
  }

  private selectGalleryIndex(idx: number): void {
    const assets = this.gl.galleryAssets;
    if (!assets[idx]) return;

    this.galleryButtons.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (this.galleryCaptionEl) {
      this.galleryCaptionEl.textContent = assets[idx].title;
    }

    if (!scroll.isNativeMode && !config.isStaticFallback) {
      this.gl.gallery.selectIndex(idx);
    } else if (this.galleryFallbackImg) {
      const dur = config.prefersReducedMotion ? 0 : 180;
      this.galleryFallbackImg.style.transition = `opacity ${dur}ms ease`;
      this.galleryFallbackImg.style.opacity = '0.2';
      window.setTimeout(() => {
        if (!this.galleryFallbackImg) return;
        this.galleryFallbackImg.src = assets[idx].dataUrl;
        this.galleryFallbackImg.style.opacity = '1';
      }, dur * 0.5);
    }
  }

  private initSpecs(): void {
    const sec = this.root.querySelector<HTMLElement>('#home-specs');
    if (!sec) return;
    this.specsRange = new ScrollRange(sec);
    this.specsMarkEl = sec.querySelector('#specs-mark');
    if (this.specsMarkEl) this.specsMarkRange = new ScrollRange(this.specsMarkEl);

    this.specsRobotSlot = sec.querySelector('#specs-robot-slot');
    const fallbackImg = sec.querySelector<HTMLImageElement>('#specs-robot-fallback');
    if (fallbackImg && this.gl.robotFallbackDataUrl) {
      fallbackImg.src = this.gl.robotFallbackDataUrl;
    }

    const cards = Array.from(sec.querySelectorAll<HTMLElement>('.specs-card'));
    this.specsCardRanges = cards.map((c) => new ScrollRange(c));
    this.specsCardStates = cards.map((card) => ({
      card,
      outline: card.querySelector('.specs-card__outline'),
      title: card.querySelector('.specs-card__title'),
      desc: card.querySelector('.specs-card__desc'),
      tags: Array.from(card.querySelectorAll('.specs-card__tags li')),
      progress: 0,
    }));
  }

  private initCta(): void {
    const sec = this.root.querySelector<HTMLElement>('#home-build-to-spec');
    if (!sec) return;
    this.ctaRange = new ScrollRange(sec);
    this.ctaBgImg = sec.querySelector('#cta-bg');
    if (this.ctaBgImg) {
      this.ctaBgImg.src = createCtaBackdropDataUrl();
    }
    this.ctaTitleEl = sec.querySelector('.cta-title');
    if (this.ctaTitleEl) {
      this.ctaTitleAnim = new TitleAnimation(this.ctaTitleEl);
    }
  }

  private initFooterDialog(): void {
    const openBtn = this.root.querySelector<HTMLButtonElement>('#open-privacy-dialog');
    const dialog = document.getElementById('privacy-dialog') as HTMLDialogElement | null;
    const closeBtn = document.getElementById('close-privacy-dialog');
    openBtn?.addEventListener('click', () => {
      dialog?.showModal();
    });
    closeBtn?.addEventListener('click', () => {
      dialog?.close();
      openBtn?.focus();
    });
  }

  private applyPin(range: ScrollRange | null, inner: HTMLElement | null, release = true): void {
    if (!range || !inner) return;
    range.update();

    if (config.isStaticFallback) {
      inner.style.visibility = 'visible';
      inner.style.transform = '';
      return;
    }

    if (!range.isActive) {
      inner.style.visibility = 'hidden';
      return;
    }
    inner.style.visibility = 'visible';

    if (scroll.isNativeMode) {
      inner.style.transform = '';
      return;
    }

    const vh = config.height;
    let y = Math.max(0, -range.top);
    if (release) {
      const maxPin = Math.max(0, range.height - vh);
      y = Math.min(y, maxPin);
    }
    inner.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
  }

  resize(): void {
    const allRanges = [
      this.heroRange,
      this.introRange,
      this.droneRange,
      this.motorRange,
      this.thesisRange,
      this.thesisImgRange,
      this.galleryRange,
      this.specsRange,
      this.specsMarkRange,
      ...this.specsCardRanges,
      this.ctaRange,
    ];
    for (const r of allRanges) r?.measure();
    this.thesisParaAnim?.resize();
    this.ctaTitleAnim?.resize();
    this.bgGrid.setTargetFromElement(this.heroTitleEl, true);
  }

  update(dt: number, _elapsed: number, startTime: number, pageTime: number): void {
    const canAnimate = startTime > 0;

    // a) home-hero
    if (this.heroRange) {
      this.applyPin(this.heroRange, this.heroInner, true);

      // Video ratio rises at +1/s when scrolled >1% past top, falls at -1/s otherwise (reversible)
      const scrolledPast = scroll.scrollPixel > config.height * 0.01;
      const targetVideo = scrolledPast ? 1 : 0;
      const vDiff = targetVideo - this.gl.hero.videoRatio;
      this.gl.hero.videoRatio =
        Math.abs(vDiff) <= dt
          ? targetVideo
          : this.gl.hero.videoRatio + Math.sign(vDiff) * dt;

      // hero.animation 0..1 over first 3 viewports scrolled in hero
      let heroAnim = fit(scroll.scrollView, 0, 3, 0, 1);

      // Hero stacked-to-rest char choreography on pageTime
      if (canAnimate && this.heroChars.length > 0) {
        for (const c of this.heroChars) {
          const op = fit(pageTime, 0.25 + c.rand * 0.2, 1.0 + c.rand * 0.2, 0, 1);
          const y = fit(pageTime, 1.0, 1.5, c.fromY, 0, ease.expoInOut);
          const idx =
            c.lineIdx === 2 ? c.lineLen - 1 - c.idxInLine : c.idxInLine;
          const d = idx * 0.02;
          const x = fit(pageTime, 1.5 + d, 2.0 + d, c.fromX, 0, ease.expoInOut);
          c.el.style.opacity = op.toFixed(3);
          c.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        }
      }

      if (this.heroCopyEl && this.heroRange) {
        const yOff = fit(this.heroRange.hideScreenOffset, -2, -1, config.height * 0.25, 0);
        const op = fit(this.heroRange.showScreenOffset, 1.0, 1.8, 0.9, 1);
        this.heroCopyEl.style.transform = `translate3d(0, ${yOff.toFixed(1)}px, 0)`;
        this.heroCopyEl.style.opacity = op.toFixed(3);
      }

      if (this.heroScrollCta) {
        const targetCtaOp = heroAnim > 0.01 ? 0 : 1;
        this.scrollCtaOpacity +=
          Math.sign(targetCtaOp - this.scrollCtaOpacity) *
          Math.min(Math.abs(targetCtaOp - this.scrollCtaOpacity), 4 * dt);
        this.heroScrollCta.style.opacity = this.scrollCtaOpacity.toFixed(3);
      }

      // Grid wraps hero h1; gradientRatio -> 0 at pageTime ~0.1
      if (this.heroRange.isActive && canAnimate) {
        this.bgGrid.gradientRatio = fit(pageTime, 0.05, 0.65, 1, 0);
      }

      // c) home-drone feeds hero.animation 1..2..3 and cross-dissolves into engine
      if (this.droneRange) {
        this.applyPin(this.droneRange, this.droneInner, true);
        heroAnim = fit(this.droneRange.showScreenOffset, -1, 1, heroAnim, 2);
        heroAnim = fit(this.droneRange.hideScreenOffset, -1, 0, heroAnim, 3);

        this.gl.hero.activeRatio = fit(this.droneRange.hideScreenOffset, -1, 0, 1, 0);
        this.gl.engine.activeRatio = fit(this.droneRange.hideScreenOffset, -1, 0, 0, 1);

        if (this.droneRange.isActive && this.droneChars.length > 0) {
          const K = Math.max(1, this.droneChars.length);
          for (let k = 0; k < this.droneChars.length; k++) {
            const c = this.droneChars[k];
            const st = (k / K) * 0.5;
            const y = fit(
              this.droneRange.showScreenOffset,
              st,
              st + 0.5,
              1,
              0,
              ease.expoOut
            );
            const fadeOut = fit(
              this.droneRange.showScreenOffset,
              c.rand * 0.7 + 1.5,
              c.rand * 0.7 + 2.0,
              1,
              0
            );
            c.el.style.transform = `translate3d(0, ${y.toFixed(3)}em, 0)`;
            c.el.style.opacity = fadeOut.toFixed(3);
          }
          const W = Math.max(1, this.droneWords.length);
          for (let w = 0; w < this.droneWords.length; w++) {
            const st = 0.25 + (w / W) * 0.45;
            const opIn = fit(this.droneRange.showScreenOffset, st, st + 0.35, 0, 1);
            const opOut = fit(this.droneRange.hideScreenOffset, -0.9, -0.35, 1, 0);
            this.droneWords[w].style.opacity = (opIn * opOut).toFixed(3);
          }
        }
      }

      this.gl.hero.animation = heroAnim;
    }

    // b) home-intro (char blur 0.2em -> 0 -> 0.2em)
    if (this.introRange) {
      this.applyPin(this.introRange, this.introInner, true);
      if (this.introRange.isActive && this.introChars.length > 0) {
        const iVal = fit(this.introRange.ratio, -0.6, -0.2, 0, 1);
        const oVal = fit(this.introRange.ratio, 0.2, 0.6, 0, 1);
        const K = Math.max(1, this.introChars.length);
        for (let k = 0; k < this.introChars.length; k++) {
          const wStart = (k / K) * 0.7;
          const inK = fit(iVal, wStart, wStart + 0.3, 0, 1, ease.cubicOut);
          const outK = fit(oVal, wStart, wStart + 0.3, 0, 1, ease.cubicIn);
          const op = inK * (1 - outK);
          const blur = (1 - inK) * 0.2 + outK * 0.2;
          const ch = this.introChars[k];
          ch.style.opacity = op.toFixed(3);
          ch.style.filter = blur > 0.005 ? `blur(${blur.toFixed(3)}em)` : 'none';
        }
      }
    }

    // d) home-motor (4-step process + exploded blueprint engine)
    if (this.motorRange) {
      this.applyPin(this.motorRange, this.motorInner, true);

      const navIndex = clamp(
        Math.floor(fit(this.motorRange.ratio, -0.75, 0.75, 0, 4)),
        0,
        3
      );
      if (navIndex !== this.activeMotorIndex) {
        this.activeMotorIndex = navIndex;
        this.motorNavItems.forEach((li, i) =>
          li.classList.toggle('is-active', i === navIndex)
        );
        this.motorNumbers.forEach((sp, i) => {
          sp.classList.toggle('is-active', i === navIndex);
          sp.classList.toggle('is-next', i < navIndex);
        });
        this.motorTitles.forEach((sp, i) =>
          sp.classList.toggle('is-active', i === navIndex)
        );
        this.motorLines.forEach((sp, i) =>
          sp.classList.toggle('is-active', i === navIndex)
        );
      }

      // Word animation on active description (2/s showRatio)
      for (let i = 0; i < this.motorDescWords.length; i++) {
        const target = i === this.activeMotorIndex ? 1 : 0;
        const diff = target - this.motorDescRatios[i];
        this.motorDescRatios[i] +=
          Math.sign(diff) * Math.min(Math.abs(diff), 2 * dt);
        const r = this.motorDescRatios[i];
        const words = this.motorDescWords[i];
        const K = Math.max(1, words.length - 1);
        for (let k = 0; k < words.length; k++) {
          const l = k / K;
          const ty = fit(r, l * 0.15, 0.45 + l * 0.15, 1, 0, ease.cubicOut) * 100;
          const op = fit(r, l * 0.15, 0.45 + l * 0.15, 0, 1);
          words[k].style.transform = `translate3d(0, ${ty.toFixed(1)}%, 0)`;
          words[k].style.opacity = op.toFixed(3);
        }

        // Thin decorative lines scale/translate on active
        const lDiff = target - this.motorLineRatios[i];
        this.motorLineRatios[i] +=
          Math.sign(lDiff) * Math.min(Math.abs(lDiff), 3 * dt);
        const g = ease.cubicOut(this.motorLineRatios[i]);
        if (this.motorLines[i]) {
          this.motorLines[i].style.transform = `translate3d(${(-10 * g).toFixed(1)}%, 0, 0) scale(${(1 + g).toFixed(3)}, 1)`;
        }
      }

      if (this.motorInner) {
        const innerOp =
          fit(this.motorRange.showScreenOffset, 0.5, 1, 0, 1) *
          fit(pageTime, 0, 0.33, 0, 1);
        this.motorInner.style.opacity = innerOp.toFixed(3);
      }

      // Drive WebGL Engine
      const engineTarget =
        clamp(Math.floor(fit(this.motorRange.ratio, -0.75, 0.75, 0, 4)), 0, 4) +
        (this.motorRange.showScreenOffset > 0.9 ? 1 : 0);
      this.engineIndexEased = mix(
        this.engineIndexEased,
        engineTarget,
        1 - Math.exp(-dt * 5)
      );
      this.gl.engine.animation = this.engineIndexEased;

      if (this.motorRange.showScreenOffset > 0.4) {
        const exitFade = fit(this.motorRange.hideScreenOffset, -1, 0, 1, 0);
        this.gl.engine.activeRatio = Math.max(
          this.gl.engine.activeRatio,
          fit(this.motorRange.showScreenOffset, 0.4, 1, 0, 1)
        ) * exitFade;
        this.gl.engine.viewOffsetY = fit(
          this.motorRange.hideScreenOffset,
          -1,
          0,
          0,
          -1
        );
      }

      // Terrain appears on home only after the process section
      this.gl.terrain.targetActiveRatio = fit(
        this.motorRange.hideScreenOffset,
        -1,
        0,
        0,
        1
      );
    }

    // e) home-thesis
    if (this.thesisImgRange && this.thesisImg) {
      this.thesisImgRange.update();
      const scl = fit(this.thesisImgRange.ratio, -1, 1, 1.25, 1);
      this.thesisImg.style.transform = `scale(${scl.toFixed(4)})`;
    }
    this.thesisParaAnim?.update(dt, canAnimate);

    // f) home-gallery
    if (this.galleryRange && this.galleryStageEl) {
      this.galleryRange.update();
      this.gl.gallery.rangeRatio = this.galleryRange.ratio;

      if (!scroll.isNativeMode && !config.isStaticFallback && this.galleryRange.isActive) {
        const rect = this.galleryStageEl.getBoundingClientRect();
        this.gl.gallery.syncToRect(rect);
        this.gl.gallery.activeRatio = 1;
        if (this.galleryFallbackImg) {
          this.galleryFallbackImg.style.opacity = '0';
        }
      } else {
        this.gl.gallery.activeRatio = 0;
        if (this.galleryFallbackImg) {
          this.galleryFallbackImg.style.opacity = '1';
          const scl = fit(this.galleryRange.ratio, -1, 1, 1.25, 1);
          this.galleryFallbackImg.style.transform = `scale(${scl.toFixed(4)})`;
        }
      }
    }

    // g) home-specs (rotating mark + 3 cards + screen paint robot slot)
    if (this.specsRange) {
      this.specsRange.update();
      if (this.specsMarkEl && this.specsMarkRange) {
        this.specsMarkRange.update();
        if (
          !this.specsMarkSeen &&
          this.specsMarkRange.showScreenOffset >= 0.2 &&
          this.specsMarkRange.showScreenOffset <= 0.8
        ) {
          this.specsMarkSeen = true;
        }
        if (this.specsMarkSeen && this.specsMarkClock < 0.5) {
          this.specsMarkClock = Math.min(0.5, this.specsMarkClock + dt);
        }
        const scl = this.specsMarkSeen
          ? fit(this.specsMarkClock, 0, 0.5, 0.75, 1, ease.expoOut)
          : 0.75;
        const op = this.specsMarkSeen
          ? fit(this.specsMarkClock, 0, 0.5, 0, 1)
          : 0;
        const rot = scroll.scrollView * 1000;
        this.specsMarkEl.style.transform = `scale(${scl.toFixed(3)}) rotate(${rot.toFixed(1)}deg)`;
        this.specsMarkEl.style.opacity = op.toFixed(3);
      }

      // 3 cards reveal at 0.75/s when showScreenOffset > 0.25, reset when out of view
      for (let i = 0; i < this.specsCardStates.length; i++) {
        const st = this.specsCardStates[i];
        const r = this.specsCardRanges[i];
        r.update();
        if (!r.isActive) {
          st.progress = 0;
        } else if (r.showScreenOffset > 0.25) {
          st.progress = Math.min(1, st.progress + 0.75 * dt);
        }

        const p = config.prefersReducedMotion ? 1 : st.progress;
        if (st.outline) {
          const os = fit(p, 0, 0.5, 0.2, 1, ease.expoOut);
          st.outline.style.transform = `scale(${os.toFixed(3)})`;
          st.outline.style.opacity = fit(p, 0, 0.35, 0, 1).toFixed(3);
        }
        if (st.title) {
          st.title.style.opacity = fit(p, 0, 0.8, 0, 1).toFixed(3);
        }
        if (st.desc) {
          st.desc.style.opacity = fit(p, 0.2, 1, 0, 1).toFixed(3);
        }
        st.tags.forEach((tag, tIdx) => {
          const ts = 0.4 + tIdx * 0.08;
          tag.style.opacity = fit(p, ts, ts + 0.4, 0, 1).toFixed(3);
        });
      }

      // Screen paint robot image plane
      if (this.specsRobotSlot && this.specsRange.isActive && !config.isStaticFallback) {
        this.gl.screenPaint.syncRobotRect(
          this.specsRobotSlot.getBoundingClientRect()
        );
        this.gl.screenPaint.robotActiveRatio = 1;
      } else {
        this.gl.screenPaint.robotActiveRatio = 0;
      }
    }

    // h) home-build-to-spec / CTA
    if (this.ctaRange) {
      this.ctaRange.update();
      if (this.ctaBgImg) {
        const scl = fit(this.ctaRange.showScreenOffset, 0, 1, 1.75, 1);
        this.ctaBgImg.style.transform = `scale(${scl.toFixed(4)})`;
      }
      this.ctaTitleAnim?.update(dt, canAnimate);

      if (
        this.ctaRange.showScreenOffset > 0.5 &&
        this.ctaRange.showScreenOffset < 1.3 &&
        this.ctaTitleEl
      ) {
        this.bgGrid.setTargetFromElement(this.ctaTitleEl, true);
        this.bgGrid.gradientRatio = fit(this.ctaRange.showScreenOffset, 0.5, 1, 1, 0);
      }
    }
  }

  destroy(): void {
    for (const s of this.splits) {
      try {
        s.revert();
      } catch {
        // ignore
      }
    }
    this.splits = [];
    this.thesisParaAnim?.revert();
    this.ctaTitleAnim?.revert();
  }
}

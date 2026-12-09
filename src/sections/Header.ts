import { ease, fit } from '../core/math';
import { config } from '../core/config';
import { scroll } from '../core/scroll';

export class HeaderController {
  private rootEl: HTMLElement | null = null;
  private leftEl: HTMLElement | null = null;
  private rightEl: HTMLElement | null = null;
  private logoEl: HTMLElement | null = null;
  private navLinks: HTMLElement[] = [];
  private sepEl: HTMLElement | null = null;
  private ctaSubEl: HTMLElement | null = null;
  private ctaBtnEl: HTMLElement | null = null;
  private mobileBtnEl: HTMLButtonElement | null = null;
  private mobileMenuEl: HTMLElement | null = null;
  private dockOffsetX = 0;
  private dockOffsetY = 0;

  init(): void {
    this.rootEl = document.getElementById('site-header');
    if (!this.rootEl) return;

    this.leftEl = this.rootEl.querySelector('.site-header__left');
    this.rightEl = this.rootEl.querySelector('.site-header__right');
    this.logoEl = this.rootEl.querySelector('.site-header__logo');
    this.navLinks = Array.from(
      this.rootEl.querySelectorAll('.site-header__nav a')
    );
    this.sepEl = this.rootEl.querySelector('.site-header__separator');
    this.ctaSubEl = this.rootEl.querySelector('.site-header__cta-subtitle');
    this.ctaBtnEl = this.rootEl.querySelector('.site-header__cta');
    this.mobileBtnEl = document.getElementById(
      'site-header-mobile-menu-button'
    ) as HTMLButtonElement | null;
    this.mobileMenuEl = document.getElementById('site-mobile-menu');

    this.mobileBtnEl?.addEventListener('click', this.onToggleMobile);
    this.mobileMenuEl?.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', this.closeMobileMenu);
    });
    window.addEventListener('keydown', this.onKeyDown);

    this.resize();
  }

  destroy(): void {
    this.mobileBtnEl?.removeEventListener('click', this.onToggleMobile);
    window.removeEventListener('keydown', this.onKeyDown);
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    if (e.key === 'Escape' && this.mobileMenuEl?.classList.contains('is-open')) {
      this.closeMobileMenu();
      this.mobileBtnEl?.focus();
    }
  };

  private onToggleMobile = (): void => {
    if (!this.mobileMenuEl || !this.mobileBtnEl) return;
    const willOpen = !this.mobileMenuEl.classList.contains('is-open');
    this.mobileMenuEl.classList.toggle('is-open', willOpen);
    this.mobileMenuEl.setAttribute('aria-hidden', String(!willOpen));
    this.mobileBtnEl.setAttribute('aria-expanded', String(willOpen));
    this.mobileBtnEl.textContent = willOpen ? 'Close' : 'Menu';
    scroll.locked = willOpen;
    document.body.style.overflow = willOpen ? 'hidden' : '';
    if (willOpen) {
      const firstLink = this.mobileMenuEl.querySelector<HTMLElement>('a');
      firstLink?.focus();
    }
  };

  closeMobileMenu = (): void => {
    if (!this.mobileMenuEl || !this.mobileBtnEl) return;
    this.mobileMenuEl.classList.remove('is-open');
    this.mobileMenuEl.setAttribute('aria-hidden', 'true');
    this.mobileBtnEl.setAttribute('aria-expanded', 'false');
    this.mobileBtnEl.textContent = 'Menu';
    scroll.locked = false;
    document.body.style.overflow = '';
  };

  updateActiveNav(pathname: string): void {
    const clean = pathname.replace(/\/$/, '') || '/';
    for (const a of this.navLinks) {
      const href = (a.getAttribute('href') || '').replace(/\/$/, '') || '/';
      if (href === clean) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }
  }

  resize(): void {
    if (config.isMobile || config.prefersReducedMotion || config.isStaticFallback) {
      this.dockOffsetX = 0;
      this.dockOffsetY = 0;
      return;
    }
    const refEl = document.getElementById('background-grid-ref__center');
    const outerPad = Math.max(16, Math.min(40, (32 * config.width) / 1440));
    if (refEl && this.leftEl) {
      const rect = refEl.getBoundingClientRect();
      const navH = this.leftEl.offsetHeight || 68;
      this.dockOffsetX = Math.max(0, rect.left - outerPad);
      this.dockOffsetY = Math.max(0, Math.min(180, rect.top - 1.5 * navH - 48));
    } else {
      this.dockOffsetX = 0;
      this.dockOffsetY = 0;
    }
  }

  update(startTime: number): void {
    if (!this.rootEl) return;

    if (config.prefersReducedMotion || config.isStaticFallback || startTime >= 1.6) {
      if (this.logoEl) {
        this.logoEl.style.transform = 'translate3d(0,0,0)';
        this.logoEl.style.opacity = '1';
      }
      for (const a of this.navLinks) {
        a.style.transform = 'translate3d(0,0,0)';
        a.style.opacity = '1';
      }
      if (this.leftEl) this.leftEl.style.transform = 'translate3d(0,0,0)';
      if (this.rightEl) this.rightEl.style.transform = 'translate3d(0,0,0)';
      if (this.ctaBtnEl) {
        this.ctaBtnEl.style.transform = 'translate3d(0,0,0)';
        this.ctaBtnEl.style.opacity = '1';
      }
      if (this.ctaSubEl) this.ctaSubEl.style.opacity = '0';
      if (this.sepEl) this.sepEl.style.opacity = '0';
      return;
    }

    // Logo: 0.25..0.75 cubicInOut
    if (this.logoEl) {
      const y = fit(startTime, 0.25, 0.75, -100, 0, ease.cubicInOut);
      const op = fit(startTime, 0.25, 0.75, 0, 1, ease.cubicInOut);
      this.logoEl.style.transform = `translate3d(0, ${y.toFixed(1)}%, 0)`;
      this.logoEl.style.opacity = op.toFixed(3);
    }

    // Nav links staggered inside 0.25..0.75
    const nCount = Math.max(1, this.navLinks.length);
    for (let i = 0; i < this.navLinks.length; i++) {
      const st = 0.25 + (i / nCount) * 0.2 * 0.5;
      const y = fit(startTime, st, st + 0.4, -100, 0, ease.cubicInOut);
      const op = fit(startTime, st, st + 0.4, 0, 1, ease.cubicInOut);
      this.navLinks[i].style.transform = `translate3d(0, ${y.toFixed(1)}%, 0)`;
      this.navLinks[i].style.opacity = op.toFixed(3);
    }

    if (this.ctaBtnEl) {
      const y = fit(startTime, 0.35, 0.8, -100, 0, ease.cubicInOut);
      const op = fit(startTime, 0.35, 0.8, 0, 1, ease.cubicInOut);
      this.ctaBtnEl.style.transform = `translate3d(0, ${y.toFixed(1)}%, 0)`;
      this.ctaBtnEl.style.opacity = op.toFixed(3);
    }

    if (config.isMobile) return;

    // Desktop docking: x 1.0..1.3, y 1.2..1.5
    const x = fit(startTime, 1.0, 1.3, this.dockOffsetX, 0, ease.cubicInOut);
    const y = fit(startTime, 1.2, 1.5, this.dockOffsetY, 0, ease.cubicInOut);

    if (this.leftEl) {
      this.leftEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    }
    if (this.rightEl) {
      const subH = this.ctaSubEl ? this.ctaSubEl.offsetHeight + 6 : 0;
      const liftY = fit(startTime, 1.2, 1.5, 0, -subH, ease.cubicInOut);
      this.rightEl.style.transform = `translate3d(${(-x).toFixed(1)}px, ${(y + liftY).toFixed(1)}px, 0)`;
    }

    if (this.ctaSubEl) {
      const subIn = fit(startTime, 0.3, 0.75, 0, 1, ease.cubicInOut);
      const subOut = fit(startTime, 1.2, 1.5, 1, 0, ease.cubicInOut);
      this.ctaSubEl.style.opacity = (subIn * subOut).toFixed(3);
    }

    if (this.sepEl && this.leftEl && this.rightEl) {
      const navW = this.leftEl.offsetWidth;
      const ctaW = this.rightEl.offsetWidth;
      const leftPx = navW + x + 16;
      const rightPx = ctaW + x + 16;
      this.sepEl.style.left = `${leftPx.toFixed(1)}px`;
      this.sepEl.style.right = `${rightPx.toFixed(1)}px`;
      const scale = fit(startTime, 0.35, 0.8, 0, 1, ease.cubicInOut);
      const fade = fit(startTime, 1.0, 1.5, 1, 0, ease.cubicInOut);
      this.sepEl.style.transform = `scaleX(${scale.toFixed(3)})`;
      this.sepEl.style.opacity = fade.toFixed(3);
    }
  }
}

import { config } from './config';
import { scroll } from './scroll';

interface PrefetchedDoc {
  html: string;
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  pageEl: HTMLElement;
}

export class HistoryRouter {
  private container: HTMLElement | null = null;
  private cache = new Map<string, Promise<PrefetchedDoc | null>>();
  private transitioning = false;
  private onMountPage: (pageEl: HTMLElement, pathname: string, hash: string) => void;
  private onBeforeUnmount: () => void;

  constructor(
    onMountPage: (pageEl: HTMLElement, pathname: string, hash: string) => void,
    onBeforeUnmount: () => void
  ) {
    this.onMountPage = onMountPage;
    this.onBeforeUnmount = onBeforeUnmount;
  }

  init(): void {
    this.container = document.getElementById('pages-container');
    document.addEventListener('click', this.onClick);
    document.addEventListener('mouseenter', this.onMouseEnter, true);
    window.addEventListener('popstate', this.onPopState);
  }

  destroy(): void {
    document.removeEventListener('click', this.onClick);
    document.removeEventListener('mouseenter', this.onMouseEnter, true);
    window.removeEventListener('popstate', this.onPopState);
  }

  private isInterceptableLink(a: HTMLAnchorElement): boolean {
    if (config.isStaticFallback) return false;
    if (a.target === '_blank' || a.hasAttribute('download')) return false;
    const href = a.getAttribute('href') || '';
    if (
      !href ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      href.startsWith('javascript:')
    ) {
      return false;
    }
    const url = new URL(a.href, window.location.href);
    if (url.origin !== window.location.origin) return false;
    if (/\.(pdf|zip|png|jpg|jpeg|webp|svg|mp4)$/i.test(url.pathname)) return false;
    return true;
  }

  private onMouseEnter = (e: Event): void => {
    const target = e.target as HTMLElement | null;
    const a = target?.closest?.('a');
    if (!a || !this.isInterceptableLink(a)) return;
    const url = new URL(a.href, window.location.href);
    if (url.pathname !== window.location.pathname) {
      void this.prefetch(url.pathname);
    }
  };

  private onClick = (e: MouseEvent): void => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    const target = e.target as HTMLElement | null;
    const a = target?.closest?.('a');
    if (!a || !this.isInterceptableLink(a)) return;

    const url = new URL(a.href, window.location.href);
    e.preventDefault();

    // Same page hash navigation
    if (url.pathname === window.location.pathname && url.hash) {
      window.history.pushState({}, '', `${url.pathname}${window.location.search}${url.hash}`);
      scroll.scrollTo(url.hash, 0, false);
      return;
    }

    void this.navigate(url.pathname, url.hash, true);
  };

  private onPopState = (): void => {
    void this.navigate(window.location.pathname, window.location.hash, false);
  };

  private prefetch(pathname: string): Promise<PrefetchedDoc | null> {
    if (this.cache.has(pathname)) return this.cache.get(pathname)!;

    const promise = (async (): Promise<PrefetchedDoc | null> => {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 10000);
      try {
        const res = await fetch(pathname, {
          signal: controller.signal,
          headers: { Accept: 'text/html' },
        });
        if (!res.ok) return null;
        const html = await res.text();
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const pageEl = doc.querySelector<HTMLElement>('.page');
        if (!pageEl) return null;

        return {
          html,
          title: doc.title || document.title,
          description:
            doc.querySelector<HTMLMetaElement>('meta[name="description"]')?.content || '',
          canonical:
            doc.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href || '',
          ogTitle:
            doc.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.content || '',
          pageEl,
        };
      } catch {
        return null;
      } finally {
        window.clearTimeout(timeoutId);
      }
    })();

    this.cache.set(pathname, promise);
    return promise;
  }

  async navigate(pathname: string, hash: string, pushState: boolean): Promise<void> {
    if (!this.container || this.transitioning) return;
    this.transitioning = true;
    this.container.setAttribute('aria-busy', 'true');

    const fetched = await this.prefetch(pathname);
    if (!fetched) {
      // Fallback to normal browser navigation on failure
      this.transitioning = false;
      this.container.removeAttribute('aria-busy');
      window.location.href = `${pathname}${hash}`;
      return;
    }

    const oldPage = this.container.querySelector<HTMLElement>('.page');
    const nextPage = fetched.pageEl.cloneNode(true) as HTMLElement;
    nextPage.classList.add('is-preparing');
    nextPage.setAttribute('inert', '');
    this.container.appendChild(nextPage);

    // Wait for first image inside nextPage if any
    const firstImg = nextPage.querySelector<HTMLImageElement>('img[src]');
    if (firstImg && !firstImg.complete) {
      await new Promise<void>((resolve) => {
        firstImg.addEventListener('load', () => resolve(), { once: true });
        firstImg.addEventListener('error', () => resolve(), { once: true });
        window.setTimeout(resolve, 1500);
      });
    }

    // Fade out old page over 0.2s
    if (oldPage) {
      oldPage.style.transition = 'opacity 200ms ease';
      oldPage.style.opacity = '0';
      await new Promise((r) => window.setTimeout(r, 200));
      this.onBeforeUnmount();
      oldPage.remove();
    }

    // Reveal new page over 0.3s
    nextPage.classList.remove('is-preparing');
    nextPage.removeAttribute('inert');
    nextPage.style.opacity = '0';
    nextPage.style.transition = 'opacity 300ms ease';

    if (pushState) {
      const merged = `${pathname}${window.location.search}${hash}`;
      window.history.pushState({}, '', merged);
    }

    // Update SEO metadata
    document.title = fetched.title;
    const descEl = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (descEl && fetched.description) descEl.content = fetched.description;
    const ogEl = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogEl && fetched.ogTitle) ogEl.content = fetched.ogTitle;
    const canonEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonEl && fetched.canonical) canonEl.href = fetched.canonical;

    scroll.scrollToPixel(0, true);
    scroll.measureContent();
    this.onMountPage(nextPage, pathname, hash);

    requestAnimationFrame(() => {
      nextPage.style.opacity = '1';
      if (hash) {
        window.setTimeout(() => scroll.scrollTo(hash, 0, false), 80);
      }
    });

    await new Promise((r) => window.setTimeout(r, 300));
    nextPage.style.transition = '';
    this.container.removeAttribute('aria-busy');
    this.transitioning = false;
  }
}

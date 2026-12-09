import './styles/main.css';
import { config } from './core/config';
import { input } from './core/input';
import { scroll } from './core/scroll';
import { devTools } from './core/devTools';
import { FrameLoop } from './core/loop';
import { DeferredSceneGroup, QueueLoader } from './core/loader';
import { HistoryRouter } from './core/router';
import { Preloader } from './sections/Preloader';
import { HeaderController } from './sections/Header';
import { BackgroundGrid } from './sections/BackgroundGrid';
import { WebGLManager } from './gl/WebGLManager';
import { HomePage, type PageController } from './pages/HomePage';
import { SubPage } from './pages/SubPage';

class App {
  private loader = new QueueLoader(4, 25000);
  private preloader = new Preloader(this.loader);
  private header = new HeaderController();
  private bgGrid = new BackgroundGrid();
  private gl = new WebGLManager();
  private router: HistoryRouter;
  private activePage: PageController | null = null;
  private loop: FrameLoop;
  private pageTime = 0;
  private deferredGroups: DeferredSceneGroup[] = [];
  private startupWatchdog = 0;

  constructor() {
    this.router = new HistoryRouter(
      (pageEl, pathname, hash) => this.mountPage(pageEl, pathname, hash),
      () => this.unmountPage()
    );

    this.loop = new FrameLoop({
      onResize: () => this.onResize(),
      onInputUpdate: (dt) => input.update(dt),
      onScrollUpdate: (dt) => scroll.update(dt, this.preloader.startTime),
      onPageUpdate: (dt, elapsed) => this.onPageUpdate(dt, elapsed),
      onUiUpdate: (dt) => this.onUiUpdate(dt),
      onGlRender: (dt, elapsed) => this.gl.render(dt, elapsed),
      onInputPostUpdate: () => input.postUpdate(),
    });
  }

  start(): void {
    config.init();
    input.init();
    devTools.init();

    const contentEl = document.getElementById('site-content');
    scroll.init(contentEl);
    this.header.init();
    this.bgGrid.init();
    this.preloader.init();

    // Listen for visual failure / static fallback
    window.addEventListener('atlas:visual-failure', () =>
      this.enterStaticFallback()
    );

    // 30s startup watchdog -> static fallback if startup stalls
    this.startupWatchdog = window.setTimeout(() => {
      if (!this.preloader.isDone) {
        window.dispatchEvent(
          new CustomEvent('atlas:visual-failure', {
            detail: { reason: 'Startup exceeded 30s' },
          })
        );
      }
    }, 30000);

    // Initialize WebGL2
    const glOk = this.gl.init();

    // Mount initial route page
    const pageEl = document.querySelector<HTMLElement>('.page');
    if (pageEl) {
      this.mountPage(pageEl, window.location.pathname, window.location.hash);
    }

    this.router.init();

    // Setup DeferredScene groups (started after startTime > 1.5, ordered by viewport distance)
    this.deferredGroups = [
      new DeferredSceneGroup('hero-scenery', '#home-hero', [
        { id: 'hero-ready', run: async () => Promise.resolve() },
      ]),
      new DeferredSceneGroup('engine-group', '#home-motor', [
        { id: 'engine-ready', run: async () => Promise.resolve() },
      ]),
      new DeferredSceneGroup('gallery-group', '#home-gallery', [
        { id: 'gallery-ready', run: async () => Promise.resolve() },
      ]),
      new DeferredSceneGroup('specs-group', '#home-specs', [
        { id: 'specs-ready', run: async () => Promise.resolve() },
      ]),
    ];

    // Queue real font loading + shader compilation behind the preloader
    this.loader.add({
      id: 'fonts-300',
      weight: 2,
      run: async () => {
        if ('fonts' in document) {
          await document.fonts.load('300 16px "Inter Tight"');
        }
      },
    });
    this.loader.add({
      id: 'fonts-500',
      weight: 2,
      run: async () => {
        if ('fonts' in document) {
          await document.fonts.load('500 48px "Inter Tight"');
        }
      },
    });

    this.loader
      .start()
      .then(async () => {
        if (glOk) {
          await this.gl.compileShaders((compiled, total) => {
            this.loader.setCompileProgress(compiled, total);
          });
        } else {
          this.loader.setCompileProgress(1, 1);
        }
        window.clearTimeout(this.startupWatchdog);

        // Apply ?jumpSection=<id>&jumpOffset=<n> dev tool param
        if (config.dev.jumpSection) {
          scroll.measureContent();
          scroll.scrollTo(
            config.dev.jumpSection,
            config.dev.jumpOffset,
            true
          );
        }
      })
      .catch(() => {
        this.loader.setCompileProgress(1, 1);
      });

    // Re-measure active page when content height changes
    scroll.onContentResize(() => {
      this.activePage?.resize();
    });

    this.loop.start();
  }

  private mountPage(pageEl: HTMLElement, pathname: string, hash: string): void {
    this.unmountPage();
    this.pageTime = 0;
    const isHome = pageEl.dataset.page === 'home' || pathname === '/' || pathname === '/index.html';

    this.gl.setRouteMode(isHome);
    this.header.updateActiveNav(pathname);

    this.activePage = isHome
      ? new HomePage(pageEl, this.gl, this.bgGrid)
      : new SubPage(pageEl, this.bgGrid);

    this.activePage.init();
    scroll.measureContent();

    if (hash) {
      window.setTimeout(() => scroll.scrollTo(hash, 0, true), 50);
    }
  }

  private unmountPage(): void {
    this.activePage?.destroy();
    this.activePage = null;
  }

  private onResize(): void {
    scroll.resize();
    this.header.resize();
    this.bgGrid.resize();
    this.gl.resize();
    this.activePage?.resize();
  }

  private onPageUpdate(dt: number, elapsed: number): void {
    if (this.preloader.startTime > 0) {
      this.pageTime += dt;
    }
    this.activePage?.update(dt, elapsed, this.preloader.startTime, this.pageTime);

    // Start DeferredScene groups ordered by distance to viewport when startTime > 1.5
    if (this.preloader.startTime > 1.5 && !document.hidden) {
      const pending = this.deferredGroups
        .filter((g) => !g.isStarted)
        .sort((a, b) => a.distanceToViewport() - b.distanceToViewport());
      if (pending[0]) pending[0].start();
    }
  }

  private onUiUpdate(dt: number): void {
    this.preloader.update(dt);
    this.header.update(this.preloader.startTime);
    this.bgGrid.update(dt, this.pageTime);
    devTools.update(dt);
  }

  private enterStaticFallback(): void {
    if (config.isStaticFallback) return;
    config.isStaticFallback = true;
    document.documentElement.classList.add('is-static-fallback');
    this.preloader.hideImmediately();
    scroll.disableVirtualScroll();
    this.unmountPage();
    this.gl.dispose();
    document.querySelectorAll('video').forEach((v) => v.pause());
  }
}

const app = new App();
app.start();

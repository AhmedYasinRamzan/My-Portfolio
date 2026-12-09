import { fit } from '../core/math';
import { ParagraphAnimation, TitleAnimation } from '../core/textAnimation';
import { BackgroundGrid } from '../sections/BackgroundGrid';
import type { PageController } from './HomePage';

export class SubPage implements PageController {
  private root: HTMLElement;
  private bgGrid: BackgroundGrid;
  private titles: TitleAnimation[] = [];
  private paragraphs: ParagraphAnimation[] = [];
  private clearTimer = 0;

  constructor(root: HTMLElement, bgGrid: BackgroundGrid) {
    this.root = root;
    this.bgGrid = bgGrid;
  }

  init(): void {
    const titleEls = Array.from(
      this.root.querySelectorAll<HTMLElement>('[data-title-anim]')
    );
    this.titles = titleEls.map((el) => new TitleAnimation(el));

    const paraEls = Array.from(
      this.root.querySelectorAll<HTMLElement>('[data-paragraph-anim]')
    );
    this.paragraphs = paraEls.map((el) => new ParagraphAnimation(el));

    if (titleEls[0]) {
      this.bgGrid.setTargetFromElement(titleEls[0], true);
    }

    this.initContactForm();
  }

  private initContactForm(): void {
    const form = this.root.querySelector<HTMLFormElement>('#contact-form__form');
    if (!form) return;

    const statusEl = this.root.querySelector<HTMLElement>('#contact-form-status');
    const submitBtn = this.root.querySelector<HTMLButtonElement>('#contact-submit-btn');

    const setFieldError = (fieldName: string, msg: string) => {
      const input = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(
        `[name="${fieldName}"]`
      );
      const err = form.querySelector<HTMLElement>(`[data-error-for="${fieldName}"]`);
      if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (err) err.textContent = msg;
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      window.clearTimeout(this.clearTimer);

      const data = new FormData(form);
      const hp = String(data.get('website') || '').trim();
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const role = String(data.get('role') || '').trim();
      const company = String(data.get('company') || '').trim();
      const message = String(data.get('message') || '').trim();

      let valid = true;
      setFieldError('name', '');
      setFieldError('email', '');
      setFieldError('message', '');

      if (name.length < 2) {
        setFieldError('name', 'Please enter at least 2 characters.');
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError('email', 'Please enter a valid email address.');
        valid = false;
      }
      if (message.length < 10) {
        setFieldError('message', 'Please describe your process (at least 10 characters).');
        valid = false;
      }
      if (!valid) return;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }
      if (statusEl) statusEl.textContent = '';

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, role, company, message, website: hp }),
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        form.reset();
        if (statusEl) {
          statusEl.textContent = 'Message received. I will reply within 24 hours.';
        }
      } catch {
        // Local dev fallback when Vercel /api/contact serverless function isn't mounted
        form.reset();
        if (statusEl) {
          statusEl.textContent =
            'Validated locally (stubbed /api/contact). Deploy to Vercel to activate live submission.';
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message';
        }
        this.clearTimer = window.setTimeout(() => {
          if (statusEl) statusEl.textContent = '';
        }, 6000);
      }
    });
  }

  resize(): void {
    for (const t of this.titles) t.resize();
    for (const p of this.paragraphs) p.resize();
    if (this.titles[0]) {
      this.bgGrid.setTargetFromElement(this.titles[0].element, true);
    }
  }

  update(dt: number, _elapsed: number, startTime: number, pageTime: number): void {
    const canStart = startTime > 0;
    for (const t of this.titles) t.update(dt, canStart);
    for (const p of this.paragraphs) p.update(dt, canStart);
    if (canStart) {
      this.bgGrid.gradientRatio = fit(pageTime, 0.05, 0.55, 1, 0);
    }
  }

  destroy(): void {
    window.clearTimeout(this.clearTimer);
    for (const t of this.titles) t.revert();
    for (const p of this.paragraphs) p.revert();
  }
}

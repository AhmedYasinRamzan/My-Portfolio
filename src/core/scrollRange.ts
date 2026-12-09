import { unclampedFit } from './math';
import { config } from './config';
import { scroll } from './scroll';

export class ScrollRange {
  readonly element: HTMLElement;
  docTop = 0;
  docLeft = 0;
  width = 0;
  height = 0;

  top = 0;
  screenX = 0;
  screenY = 0;
  showScreenOffset = 0;
  hideScreenOffset = 0;
  ratio = -1;
  isActive = false;

  constructor(element: HTMLElement) {
    this.element = element;
    this.measure();
    this.update();
  }

  measure(): void {
    const rect = this.element.getBoundingClientRect();
    this.docTop = rect.top + scroll.scrollPixel;
    this.docLeft = rect.left;
    this.width = rect.width;
    this.height = Math.max(1, rect.height);
  }

  update(): void {
    const vh = Math.max(1, config.height);
    const h = this.height;
    this.top = this.docTop - scroll.scrollPixel;
    this.screenX = this.docLeft;
    this.screenY = this.top;

    this.showScreenOffset = (vh - this.top) / vh;
    this.hideScreenOffset = -(this.top + h) / vh;
    this.ratio =
      Math.min(0, unclampedFit(this.top, vh, vh - h, -1, 0)) +
      Math.max(0, unclampedFit(this.top, 0, -h, 0, 1));
    this.isActive = this.ratio >= -1 && this.ratio <= 1;
  }
}

import { clamp, SecondOrderDynamics } from './math';
import { config } from './config';

export class InputManager {
  mouse = { x: 0, y: 0 };
  easedMouse = { x: 0, y: 0 };
  mousePx = { x: 0, y: 0 };
  prevMousePx = { x: 0, y: 0 };
  mouseDeltaPx = { x: 0, y: 0 };
  mouseSpeedPx = 0;

  deltaWheel = 0;
  isWheelScrolling = false;
  hasMoved = false;
  isDown = false;

  private dynX = new SecondOrderDynamics(1.35, 0.5, 1.25, 0);
  private dynY = new SecondOrderDynamics(1.35, 0.5, 1.25, 0);
  private wheelAccumulator = 0;
  private wheelTimer = 0;
  private bound = false;

  init(): void {
    if (this.bound) return;
    this.bound = true;
    window.addEventListener('pointermove', this.onPointerMove, { passive: true });
    window.addEventListener('pointerdown', this.onPointerDown, { passive: true });
    window.addEventListener('pointerup', this.onPointerUp, { passive: true });
    window.addEventListener('pointercancel', this.onPointerUp, { passive: true });
    window.addEventListener('wheel', this.onWheel, { passive: true });
  }

  destroy(): void {
    if (!this.bound) return;
    this.bound = false;
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('pointerup', this.onPointerUp);
    window.removeEventListener('pointercancel', this.onPointerUp);
    window.removeEventListener('wheel', this.onWheel);
  }

  private onPointerMove = (e: PointerEvent): void => {
    const w = config.width || window.innerWidth;
    const h = config.height || window.innerHeight;
    if (!this.hasMoved) {
      this.prevMousePx.x = e.clientX;
      this.prevMousePx.y = e.clientY;
    }
    this.mousePx.x = e.clientX;
    this.mousePx.y = e.clientY;
    this.mouse.x = (e.clientX / w) * 2 - 1;
    this.mouse.y = -((e.clientY / h) * 2 - 1);
    this.hasMoved = true;
  };

  private onPointerDown = (e: PointerEvent): void => {
    this.isDown = true;
    this.onPointerMove(e);
  };

  private onPointerUp = (): void => {
    this.isDown = false;
  };

  private onWheel = (e: WheelEvent): void => {
    let dy = e.deltaY;
    if (e.deltaMode === 1) dy *= 32;
    else if (e.deltaMode === 2) dy *= config.height;
    const clamped = clamp(dy, -200, 200);
    this.wheelAccumulator += clamped;
    this.isWheelScrolling = true;
    this.wheelTimer = 0.16;
  };

  update(dt: number): void {
    this.deltaWheel = this.wheelAccumulator;
    this.wheelAccumulator = 0;

    if (this.wheelTimer > 0) {
      this.wheelTimer -= dt;
      if (this.wheelTimer <= 0) {
        this.isWheelScrolling = false;
      }
    }

    this.easedMouse.x = this.dynX.update(dt, this.mouse.x);
    this.easedMouse.y = this.dynY.update(dt, this.mouse.y);

    this.mouseDeltaPx.x = this.mousePx.x - this.prevMousePx.x;
    this.mouseDeltaPx.y = this.mousePx.y - this.prevMousePx.y;
    this.mouseSpeedPx = Math.hypot(this.mouseDeltaPx.x, this.mouseDeltaPx.y);
  }

  postUpdate(): void {
    this.prevMousePx.x = this.mousePx.x;
    this.prevMousePx.y = this.mousePx.y;
    this.deltaWheel = 0;
  }
}

export const input = new InputManager();

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

/**
 * Persistent full-viewport 2D canvas behind content sections:
 * 1. Subtle scrolling topographic contour bands + diagonal light sweep (Atlas terrain feel).
 * 2. Dynamic morphing CAD viewfinder frame that eases to hug the nearest
 *    `[data-viewfinder-target]` element in the viewport (Atlas #background-grid feel).
 *
 * Pauses automatically when the tab is hidden or `prefers-reduced-motion` is enabled.
 */
export function AtlasTopographicCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(1.5, window.devicePixelRatio || 1);
    let lastTime = performance.now();
    let elapsed = 0;

    // Smoothly interpolated viewfinder box (in CSS pixels)
    const frame = {
      cx: width * 0.5,
      cy: height * 0.45,
      w: Math.min(width * 0.72, 980),
      h: Math.min(height * 0.36, 300),
      alpha: 0.16,
    };

    const target = { ...frame };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    const updateTargetFromDom = () => {
      const nodes = document.querySelectorAll<HTMLElement>('[data-viewfinder-target]');
      if (!nodes.length || width < 768) {
        target.alpha = 0;
        return;
      }

      const viewMid = height * 0.48;
      let bestNode: HTMLElement | null = null;
      let bestDist = Infinity;

      nodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > height) return;
        const mid = rect.top + rect.height * 0.5;
        const dist = Math.abs(mid - viewMid);
        if (dist < bestDist) {
          bestDist = dist;
          bestNode = node;
        }
      });

      if (!bestNode) {
        target.alpha = 0.06;
        return;
      }

      const rect = (bestNode as HTMLElement).getBoundingClientRect();
      target.cx = rect.left + rect.width * 0.5;
      target.cy = rect.top + rect.height * 0.5;
      target.w = Math.min(rect.width, width - 96);
      target.h = Math.min(rect.height, height * 0.62);
      target.alpha = 0.15;
    };

    const drawFrame = (dt: number) => {
      elapsed += dt;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const scrollY = window.scrollY || 0;

      // 1. Subtle Topographic Contour Waves (scroll-coupled phase)
      const contourCount = 9;
      const scrollPhase = scrollY * 0.0014;
      ctx.lineWidth = 1;
      for (let i = 0; i < contourCount; i++) {
        const norm = i / (contourCount - 1);
        const baseY = norm * height;
        const alpha = 0.022 + Math.sin(norm * Math.PI) * 0.018;
        ctx.strokeStyle = `rgba(255, 253, 224, ${alpha.toFixed(4)})`;
        ctx.beginPath();
        const stepX = 36;
        for (let x = 0; x <= width + stepX; x += stepX) {
          const nx = x / Math.max(1, width);
          const wave =
            Math.sin(nx * 5.2 + scrollPhase + i * 0.72) * 24 +
            Math.cos(nx * 2.6 - scrollPhase * 0.7 + i * 0.45 + elapsed * 0.12) * 16;
          const y = baseY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Faint diagonal atmospheric light sweep (matches Atlas terrain sweep)
      const sweepPos = ((elapsed * 0.06 + scrollY * 0.00012) % 1.6) - 0.3;
      const sweepGrad = ctx.createLinearGradient(
        width * (sweepPos - 0.25),
        0,
        width * (sweepPos + 0.25),
        height
      );
      sweepGrad.addColorStop(0, 'rgba(255, 253, 224, 0)');
      sweepGrad.addColorStop(0.5, 'rgba(255, 253, 224, 0.024)');
      sweepGrad.addColorStop(1, 'rgba(255, 253, 224, 0)');
      ctx.fillStyle = sweepGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Dynamic Morphing CAD Viewfinder Frame (desktop >= 768px)
      if (width >= 768) {
        updateTargetFromDom();
        const ease = prefersReduced ? 1 : 1 - Math.exp(-dt * 6.5);
        frame.cx += (target.cx - frame.cx) * ease;
        frame.cy += (target.cy - frame.cy) * ease;
        frame.w += (target.w - frame.w) * ease;
        frame.h += (target.h - frame.h) * ease;
        frame.alpha += (target.alpha - frame.alpha) * ease;

        if (frame.alpha > 0.005) {
          const halfW = frame.w * 0.5;
          const halfH = frame.h * 0.5;

          const vGrad = ctx.createLinearGradient(0, 0, 0, height);
          vGrad.addColorStop(0, 'rgba(255, 253, 224, 0)');
          vGrad.addColorStop(0.18, `rgba(255, 253, 224, ${frame.alpha.toFixed(3)})`);
          vGrad.addColorStop(0.82, `rgba(255, 253, 224, ${frame.alpha.toFixed(3)})`);
          vGrad.addColorStop(1, 'rgba(255, 253, 224, 0)');

          ctx.strokeStyle = vGrad;
          ctx.lineWidth = 1;

          // 4 inner vertical framing lines (±(w/2 + 12) and ±(w/2 + 24))
          const vxCoords = [
            frame.cx - halfW - 24,
            frame.cx - halfW - 12,
            frame.cx + halfW + 12,
            frame.cx + halfW + 24,
          ];
          for (const x of vxCoords) {
            const snapped = Math.round(x) + 0.5;
            ctx.beginPath();
            ctx.moveTo(snapped, 0);
            ctx.lineTo(snapped, height);
            ctx.stroke();
          }

          // 4 horizontal framing lines (±(h/2 + 12) and ±(h/2 + 24))
          const hGrad = ctx.createLinearGradient(0, 0, width, 0);
          hGrad.addColorStop(0, 'rgba(255, 253, 224, 0)');
          hGrad.addColorStop(0.14, `rgba(255, 253, 224, ${(frame.alpha * 0.78).toFixed(3)})`);
          hGrad.addColorStop(0.86, `rgba(255, 253, 224, ${(frame.alpha * 0.78).toFixed(3)})`);
          hGrad.addColorStop(1, 'rgba(255, 253, 224, 0)');

          ctx.strokeStyle = hGrad;
          const hyCoords = [
            frame.cy - halfH - 24,
            frame.cy - halfH - 12,
            frame.cy + halfH + 12,
            frame.cy + halfH + 24,
          ];
          for (const y of hyCoords) {
            const snapped = Math.round(y) + 0.5;
            ctx.beginPath();
            ctx.moveTo(0, snapped);
            ctx.lineTo(width, snapped);
            ctx.stroke();
          }
        }
      }
    };

    resize();

    if (prefersReduced) {
      drawFrame(0);
      const onResize = () => {
        resize();
        drawFrame(0);
      };
      window.addEventListener('resize', onResize, { passive: true });
      return () => {
        window.removeEventListener('resize', onResize);
      };
    }

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (document.hidden) {
        lastTime = now;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      drawFrame(dt);
    };

    window.addEventListener('resize', resize, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[25]"
    />
  );
}

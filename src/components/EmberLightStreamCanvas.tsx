import { useEffect, useRef } from 'react';
import { type MotionValue, useReducedMotion } from 'motion/react';

interface EmberLightStreamCanvasProps {
  scrollProgress: MotionValue<number>;
}

/**
 * 60fps GPU-friendly continuous diagonal light stream behind Liquid Glass surfaces.
 *
 * Uses layered translucent strokes & radial blooms (ZERO per-frame `ctx.filter` blur),
 * preventing Chromium Canvas 2D software readback stalls while keeping rich warm-ember
 * and cool-slate refraction behind every Liquid Glass card.
 */
export function EmberLightStreamCanvas({
  scrollProgress,
}: EmberLightStreamCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(1.5, window.devicePixelRatio || 1);
    let lastTime = performance.now();
    let elapsed = 0;

    const sparks = Array.from({ length: 24 }, (_, i) => ({
      t: (i / 24) % 1,
      offset: ((i * 41) % 90) - 45,
      size: 1.1 + (i % 3) * 0.55,
      speed: 0.013 + (i % 4) * 0.004,
      warm: i % 4 !== 0,
    }));

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    const traceRibbonPath = (
      progress: number,
      time: number,
      phaseOffset: number,
      amplitude: number
    ) => {
      ctx.beginPath();
      const steps = 36;
      const scrollDrift = progress * Math.PI * 2.0;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const x =
          width * (1.12 - u * 1.24) +
          Math.sin(u * 3.2 + time * 0.38 + phaseOffset + scrollDrift * 0.55) *
            amplitude;
        const y =
          height * (-0.08 + u * 1.16) +
          Math.cos(u * 2.6 - time * 0.28 + phaseOffset + scrollDrift * 0.42) *
            (amplitude * 0.62);

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    };

    const drawLayeredRibbon = (
      progress: number,
      time: number,
      phaseOffset: number,
      amplitude: number,
      layers: Array<{ width: number; color: string }>
    ) => {
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      traceRibbonPath(progress, time, phaseOffset, amplitude);
      for (const layer of layers) {
        ctx.lineWidth = layer.width;
        ctx.strokeStyle = layer.color;
        ctx.stroke();
      }
    };

    const renderFrame = (dt: number) => {
      elapsed += dt;
      const progress = scrollProgress.get();

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Soft atmospheric blooms (pure radial gradients — zero blur cost)
      const bloomX = width * (0.74 - progress * 0.36);
      const bloomY = height * (0.26 + Math.sin(progress * Math.PI) * 0.38);
      const emberGlow = ctx.createRadialGradient(
        bloomX,
        bloomY,
        0,
        bloomX,
        bloomY,
        Math.max(width, height) * 0.5
      );
      emberGlow.addColorStop(0, 'rgba(232, 93, 42, 0.16)');
      emberGlow.addColorStop(0.38, 'rgba(201, 122, 66, 0.065)');
      emberGlow.addColorStop(1, 'rgba(7, 8, 10, 0)');
      ctx.fillStyle = emberGlow;
      ctx.fillRect(0, 0, width, height);

      const slateX = width * (0.18 + progress * 0.46);
      const slateY = height * 0.74;
      const slateGlow = ctx.createRadialGradient(
        slateX,
        slateY,
        0,
        slateX,
        slateY,
        Math.max(width, height) * 0.42
      );
      slateGlow.addColorStop(0, 'rgba(79, 109, 138, 0.13)');
      slateGlow.addColorStop(0.5, 'rgba(79, 109, 138, 0.035)');
      slateGlow.addColorStop(1, 'rgba(7, 8, 10, 0)');
      ctx.fillStyle = slateGlow;
      ctx.fillRect(0, 0, width, height);

      // Primary Signal Ember soft volumetric ribbon (multi-pass alpha stack)
      drawLayeredRibbon(progress, elapsed, 0, 68, [
        { width: 120, color: 'rgba(232, 93, 42, 0.025)' },
        { width: 64, color: 'rgba(232, 93, 42, 0.048)' },
        { width: 26, color: 'rgba(255, 118, 66, 0.075)' },
        { width: 2.2, color: 'rgba(255, 138, 92, 0.38)' },
      ]);

      // Secondary Slate-Steel counter ribbon
      drawLayeredRibbon(progress, elapsed, 1.85, 86, [
        { width: 96, color: 'rgba(79, 109, 138, 0.022)' },
        { width: 42, color: 'rgba(110, 148, 184, 0.045)' },
        { width: 1.4, color: 'rgba(160, 195, 226, 0.22)' },
      ]);

      // Drifting ambient signal sparks
      for (const s of sparks) {
        const u = (s.t + elapsed * s.speed + progress * 0.22) % 1;
        const x =
          width * (1.08 - u * 1.16) +
          Math.sin(u * 3.2 + elapsed * 0.38 + progress * 1.1) * 62 +
          s.offset;
        const y =
          height * (-0.04 + u * 1.08) +
          Math.cos(u * 2.6 - elapsed * 0.28 + progress) * 42 +
          s.offset * 0.55;
        const alpha = Math.sin(u * Math.PI) * 0.52;
        ctx.fillStyle = s.warm
          ? `rgba(255, 128, 82, ${alpha.toFixed(3)})`
          : `rgba(180, 208, 232, ${(alpha * 0.65).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();

    if (prefersReduced) {
      renderFrame(0);
      const onResize = () => {
        resize();
        renderFrame(0);
      };
      window.addEventListener('resize', onResize, { passive: true });
      return () => window.removeEventListener('resize', onResize);
    }

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (document.hidden) {
        lastTime = now;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      renderFrame(dt);
    };

    window.addEventListener('resize', resize, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReduced, scrollProgress]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}

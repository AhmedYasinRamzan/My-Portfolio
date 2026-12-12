import { useEffect, useRef } from 'react';
import { type MotionValue, useReducedMotion } from 'motion/react';

interface EmberLightStreamCanvasProps {
  scrollProgress: MotionValue<number>;
}

/**
 * Relay-inspired continuous diagonal light stream weaving behind Liquid Glass surfaces.
 *
 * Rendered in Signal Ember (#E85D2A), Warm Copper (#C97A42), and Cool Slate-Steel (#4F6D8A)
 * on a lightweight 2D Canvas (zero Three.js bundle weight, zero WebGL context loss).
 * Coupled to the single shared scrollProgress MotionValue, pauses on hidden tabs,
 * and renders a clean static composition under prefers-reduced-motion.
 */
export function EmberLightStreamCanvas({
  scrollProgress,
}: EmberLightStreamCanvasProps) {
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

    // Deterministic ambient ember sparks
    const sparks = Array.from({ length: 28 }, (_, i) => ({
      t: (i / 28) % 1,
      offset: ((i * 37) % 100) - 50,
      size: 1.1 + (i % 3) * 0.65,
      speed: 0.014 + (i % 5) * 0.004,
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

    const drawRibbon = (
      progress: number,
      time: number,
      phaseOffset: number,
      amplitude: number,
      strokeStyle: string | CanvasGradient,
      lineWidth: number,
      blurPx: number
    ) => {
      ctx.save();
      ctx.beginPath();
      ctx.lineWidth = lineWidth;
      ctx.strokeStyle = strokeStyle;
      ctx.lineCap = 'round';
      if (blurPx > 0) {
        ctx.filter = `blur(${blurPx}px)`;
      }

      const steps = 42;
      const scrollDrift = progress * Math.PI * 2.2;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        // Diagonal stream sweeping from upper-right through center to lower-left, shifting subtly with scroll
        const x =
          width * (1.12 - u * 1.24) +
          Math.sin(u * 3.4 + time * 0.42 + phaseOffset + scrollDrift * 0.6) *
            amplitude;
        const y =
          height * (-0.08 + u * 1.16) +
          Math.cos(u * 2.8 - time * 0.32 + phaseOffset + scrollDrift * 0.45) *
            (amplitude * 0.65);

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    };

    const renderFrame = (dt: number) => {
      elapsed += dt;
      const progress = scrollProgress.get();

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric ember + slate bloom behind the hero and active scroll position
      const bloomX = width * (0.72 - progress * 0.34);
      const bloomY = height * (0.28 + Math.sin(progress * Math.PI) * 0.36);

      const emberGlow = ctx.createRadialGradient(
        bloomX,
        bloomY,
        0,
        bloomX,
        bloomY,
        Math.max(width, height) * 0.48
      );
      emberGlow.addColorStop(0, 'rgba(232, 93, 42, 0.16)');
      emberGlow.addColorStop(0.42, 'rgba(201, 122, 66, 0.06)');
      emberGlow.addColorStop(1, 'rgba(7, 8, 10, 0)');
      ctx.fillStyle = emberGlow;
      ctx.fillRect(0, 0, width, height);

      const slateGlow = ctx.createRadialGradient(
        width * (0.2 + progress * 0.45),
        height * 0.72,
        0,
        width * (0.2 + progress * 0.45),
        height * 0.72,
        Math.max(width, height) * 0.42
      );
      slateGlow.addColorStop(0, 'rgba(79, 109, 138, 0.12)');
      slateGlow.addColorStop(0.55, 'rgba(79, 109, 138, 0.03)');
      slateGlow.addColorStop(1, 'rgba(7, 8, 10, 0)');
      ctx.fillStyle = slateGlow;
      ctx.fillRect(0, 0, width, height);

      // Diagonal gradient for primary ember ribbon
      const emberGrad = ctx.createLinearGradient(width, 0, 0, height);
      emberGrad.addColorStop(0, 'rgba(255, 106, 51, 0.04)');
      emberGrad.addColorStop(0.32, 'rgba(232, 93, 42, 0.34)');
      emberGrad.addColorStop(0.68, 'rgba(201, 122, 66, 0.24)');
      emberGrad.addColorStop(1, 'rgba(79, 109, 138, 0.05)');

      const slateGrad = ctx.createLinearGradient(width, 0, 0, height);
      slateGrad.addColorStop(0, 'rgba(79, 109, 138, 0.04)');
      slateGrad.addColorStop(0.45, 'rgba(110, 148, 184, 0.22)');
      slateGrad.addColorStop(0.85, 'rgba(232, 93, 42, 0.14)');
      slateGrad.addColorStop(1, 'rgba(7, 8, 10, 0)');

      // Soft wide glowing ribbon (creates strong refraction through Liquid Glass)
      drawRibbon(progress, elapsed, 0, 74, emberGrad, 64, 34);
      // Secondary slate-steel counter ribbon
      drawRibbon(progress, elapsed, 1.8, 92, slateGrad, 44, 26);
      // Crisp luminous core filaments
      drawRibbon(progress, elapsed, 0.15, 62, 'rgba(255, 138, 92, 0.42)', 2.2, 0);
      drawRibbon(progress, elapsed, 1.95, 80, 'rgba(155, 190, 224, 0.24)', 1.3, 0);

      // Fine drifting sparks along the stream
      for (const s of sparks) {
        const u = (s.t + elapsed * s.speed + progress * 0.25) % 1;
        const x =
          width * (1.08 - u * 1.16) +
          Math.sin(u * 3.4 + elapsed * 0.42 + progress * 1.3) * 65 +
          s.offset;
        const y =
          height * (-0.04 + u * 1.08) +
          Math.cos(u * 2.8 - elapsed * 0.32 + progress) * 44 +
          s.offset * 0.6;
        const alpha = Math.sin(u * Math.PI) * 0.55;
        ctx.fillStyle = s.warm
          ? `rgba(255, 128, 82, ${alpha.toFixed(3)})`
          : `rgba(180, 208, 232, ${(alpha * 0.7).toFixed(3)})`;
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

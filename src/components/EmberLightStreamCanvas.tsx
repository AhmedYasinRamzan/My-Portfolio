import { useEffect, useRef } from 'react';
import { type MotionValue, useReducedMotion } from 'motion/react';

interface EmberLightStreamCanvasProps {
  scrollProgress: MotionValue<number>;
}

/**
 * 60fps Relay-inspired sweeping 3D ribbon of fine glowing orange (#F95A1F),
 * warm amber (#FF8A3D), and white-hot (#FFF1E6) light filaments curving diagonally
 * behind Liquid Glass surfaces — zero per-frame ctx.filter blur for locked 60fps.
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

    // Fine luminous filament strands forming a sweeping braided ribbon
    const strands = [
      { offset: -24, amp: 58, freq: 2.8, phase: 0.0, width: 1.5, color: 'rgba(249, 90, 31, 0.42)' },
      { offset: -12, amp: 66, freq: 3.1, phase: 0.25, width: 1.8, color: 'rgba(255, 138, 61, 0.50)' },
      { offset: 0, amp: 62, freq: 2.9, phase: 0.45, width: 2.2, color: 'rgba(255, 241, 230, 0.56)' },
      { offset: 11, amp: 70, freq: 3.0, phase: 0.65, width: 1.6, color: 'rgba(255, 138, 61, 0.46)' },
      { offset: 22, amp: 54, freq: 2.7, phase: 0.9, width: 1.2, color: 'rgba(249, 90, 31, 0.34)' },
      { offset: 34, amp: 78, freq: 2.5, phase: 1.3, width: 1.0, color: 'rgba(255, 180, 130, 0.22)' },
    ];

    const sparks = Array.from({ length: 26 }, (_, i) => ({
      t: (i / 26) % 1,
      spread: ((i * 47) % 86) - 43,
      size: 1.0 + (i % 3) * 0.55,
      speed: 0.014 + (i % 4) * 0.004,
      hot: i % 3 === 0,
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

    const traceRibbon = (
      progress: number,
      time: number,
      offset: number,
      amp: number,
      freq: number,
      phase: number
    ) => {
      ctx.beginPath();
      const steps = 40;
      const scrollPhase = progress * Math.PI * 1.9;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        // S-curve sweep: upper-right behind hero glass window -> center bend -> lower-right/left
        const baseX =
          width * (0.96 - u * 0.78) +
          Math.sin(u * Math.PI * 1.35) * (width * 0.16);
        const baseY = height * (-0.06 + u * 1.14);

        const waveX = Math.sin(u * freq + time * 0.42 + phase + scrollPhase * 0.55) * amp;
        const waveY = Math.cos(u * (freq * 0.8) - time * 0.32 + phase + scrollPhase * 0.4) * (amp * 0.5);

        const x = baseX + waveX + offset;
        const y = baseY + waveY + offset * 0.45;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    };

    const renderFrame = (dt: number) => {
      elapsed += dt;
      const progress = scrollProgress.get();

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Luminous focal bloom behind the hero workflow window (shifts smoothly on scroll)
      const glowX = width * (0.58 - progress * 0.18);
      const glowY = height * (0.44 + Math.sin(progress * Math.PI) * 0.22);

      const coreBloom = ctx.createRadialGradient(
        glowX,
        glowY,
        0,
        glowX,
        glowY,
        Math.max(width, height) * 0.46
      );
      coreBloom.addColorStop(0, 'rgba(255, 241, 230, 0.10)');
      coreBloom.addColorStop(0.24, 'rgba(249, 90, 31, 0.18)');
      coreBloom.addColorStop(0.55, 'rgba(255, 138, 61, 0.06)');
      coreBloom.addColorStop(1, 'rgba(8, 9, 11, 0)');
      ctx.fillStyle = coreBloom;
      ctx.fillRect(0, 0, width, height);

      // Volumetric multi-pass aura under the braided filaments (no ctx.filter blur)
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      traceRibbon(progress, elapsed, 0, 62, 2.9, 0.45);
      const auraPasses = [
        { w: 140, c: 'rgba(249, 90, 31, 0.032)' },
        { w: 72, c: 'rgba(249, 90, 31, 0.062)' },
        { w: 30, c: 'rgba(255, 138, 61, 0.095)' },
        { w: 10, c: 'rgba(255, 241, 230, 0.11)' },
      ];
      for (const pass of auraPasses) {
        ctx.lineWidth = pass.w;
        ctx.strokeStyle = pass.c;
        ctx.stroke();
      }

      // Fine luminous braided filaments
      for (const s of strands) {
        traceRibbon(progress, elapsed, s.offset, s.amp, s.freq, s.phase);
        ctx.lineWidth = s.width;
        ctx.strokeStyle = s.color;
        ctx.stroke();
      }

      // Drifting white-hot & amber light particles along the stream
      for (const sp of sparks) {
        const u = (sp.t + elapsed * sp.speed + progress * 0.25) % 1;
        const baseX =
          width * (0.96 - u * 0.78) +
          Math.sin(u * Math.PI * 1.35) * (width * 0.16);
        const baseY = height * (-0.06 + u * 1.14);
        const x = baseX + Math.sin(u * 2.9 + elapsed * 0.42 + progress) * 58 + sp.spread;
        const y = baseY + Math.cos(u * 2.3 - elapsed * 0.32 + progress) * 34 + sp.spread * 0.5;
        const alpha = Math.sin(u * Math.PI) * 0.65;
        ctx.fillStyle = sp.hot
          ? `rgba(255, 241, 230, ${alpha.toFixed(3)})`
          : `rgba(255, 138, 61, ${(alpha * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, sp.size, 0, Math.PI * 2);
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

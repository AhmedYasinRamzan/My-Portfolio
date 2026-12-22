import { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface Particle {
  baseX: number;
  baseY: number;
  baseZ: number;
  size: number;
  color: string;
  alpha: number;
  phase: number;
}

interface OrbitalNode {
  label: string;
  angle: number;
  tiltX: number;
  tiltZ: number;
  color: string;
  isGate?: boolean;
}

const PARTICLE_COUNT = 620;
const PARTICLE_PALETTE = [
  '#5CFFCB',
  '#5CFFCB',
  '#38D6A4',
  '#38D6A4',
  '#9EB7F8',
  '#EDEDF8',
];

const ORBITAL_NODES: OrbitalNode[] = [
  { label: 'INTAKE', angle: 0.4, tiltX: 0.42, tiltZ: -0.22, color: '#9EB7F8' },
  { label: 'RAG', angle: 2.0, tiltX: -0.35, tiltZ: 0.28, color: '#C4BDFF' },
  { label: 'SYNC', angle: 3.7, tiltX: 0.42, tiltZ: -0.22, color: '#38D6A4' },
  { label: 'GATE', angle: 5.1, tiltX: -0.35, tiltZ: 0.28, color: '#5CFFCB', isGate: true },
];

function createFibonacciParticles(): Particle[] {
  const particles: Particle[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const y = 1 - (i / (PARTICLE_COUNT - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    // Slight radial variance so the shell feels organic and dimensional
    const shell = 0.88 + ((i * 97) % 19) * 0.012;

    particles.push({
      baseX: Math.cos(theta) * radiusAtY * shell,
      baseY: y * shell,
      baseZ: Math.sin(theta) * radiusAtY * shell,
      size: i % 11 === 0 ? 2.1 : i % 3 === 0 ? 1.45 : 1.0,
      color: PARTICLE_PALETTE[i % PARTICLE_PALETTE.length],
      alpha: 0.26 + ((i * 31) % 60) / 100,
      phase: (i * 0.37) % (Math.PI * 2),
    });
  }
  return particles;
}

function rotatePoint(
  x: number,
  y: number,
  z: number,
  rotX: number,
  rotY: number
): { x: number; y: number; z: number } {
  // Rotate around Y
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = x * cosY - z * sinY;
  const z1 = x * sinY + z * cosY;

  // Rotate around X
  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function WorkflowOrbCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();
  const shouldReduce = Boolean(prefersReduced);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.78]);
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, 76]);
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.82, 1], [1, 0.7, 0]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles = createFibonacciParticles();
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let isMounted = true;
    const startTime = performance.now();

    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(240, rect.width);
      height = Math.max(220, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawRing = (
      cx: number,
      cy: number,
      radius: number,
      tiltX: number,
      tiltZ: number,
      spin: number,
      strokeStyle: string,
      signalAngle: number,
      signalColor: string
    ) => {
      const segments = 88;
      ctx.beginPath();
      for (let s = 0; s <= segments; s++) {
        const a = (s / segments) * Math.PI * 2;
        const rx = Math.cos(a) * radius;
        const ry = Math.sin(a) * radius * Math.sin(tiltX);
        const rz = Math.sin(a) * radius * Math.cos(tiltX);
        // Apply Z tilt
        const tx = rx * Math.cos(tiltZ) - ry * Math.sin(tiltZ);
        const ty = rx * Math.sin(tiltZ) + ry * Math.cos(tiltZ);
        const p = rotatePoint(tx, ty, rz, 0.08 + currentPointerY * 0.14, spin * 0.2);
        const perspective = 520 / (520 + p.z);
        const px = cx + p.x * perspective;
        const py = cy + p.y * perspective;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Traveling signal arc along ring
      ctx.beginPath();
      for (let s = 0; s <= 14; s++) {
        const a = signalAngle + (s / 14) * 0.62;
        const rx = Math.cos(a) * radius;
        const ry = Math.sin(a) * radius * Math.sin(tiltX);
        const rz = Math.sin(a) * radius * Math.cos(tiltX);
        const tx = rx * Math.cos(tiltZ) - ry * Math.sin(tiltZ);
        const ty = rx * Math.sin(tiltZ) + ry * Math.cos(tiltZ);
        const p = rotatePoint(tx, ty, rz, 0.08 + currentPointerY * 0.14, spin * 0.2);
        const perspective = 520 / (520 + p.z);
        const px = cx + p.x * perspective;
        const py = cy + p.y * perspective;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = signalColor;
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.stroke();
    };

    const renderFrame = (elapsedMs: number) => {
      const cx = width / 2;
      const cy = height / 2;
      const minDim = Math.min(width, height);
      const baseRadius = minDim * 0.41;

      ctx.clearRect(0, 0, width, height);

      // Gentle 0.85s coalesce entrance (skipped under reduced motion)
      const introProgress = shouldReduce
        ? 1
        : Math.min(1, elapsedMs / 850);
      const easedIntro = easeOutCubic(introProgress);
      const spread = 1 + (1 - easedIntro) * 0.36;
      const breathe = shouldReduce ? 1 : 1 + Math.sin(elapsedMs * 0.0014) * 0.022;
      const radius = baseRadius * spread * breathe;

      // Soft inner radial emerald core glow
      const glow = ctx.createRadialGradient(cx, cy, baseRadius * 0.08, cx, cy, baseRadius * 1.48);
      glow.addColorStop(0, 'rgba(92, 255, 203, 0.22)');
      glow.addColorStop(0.38, 'rgba(56, 214, 164, 0.10)');
      glow.addColorStop(0.72, 'rgba(15, 70, 62, 0.05)');
      glow.addColorStop(1, 'rgba(1, 1, 14, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * 1.48, 0, Math.PI * 2);
      ctx.fill();

      // Smooth pointer parallax lerp
      currentPointerX += (targetPointerX - currentPointerX) * 0.06;
      currentPointerY += (targetPointerY - currentPointerY) * 0.06;

      const t = shouldReduce ? 0 : elapsedMs * 0.001;
      const rotY = t * 0.22 + currentPointerX * 0.22;
      const rotX = 0.28 + Math.sin(t * 0.35) * 0.08 + currentPointerY * 0.16;

      // Project particles and depth-sort
      const projected = particles.map((pt) => {
        const wobble = shouldReduce ? 1 : 1 + Math.sin(t * 1.3 + pt.phase) * 0.015;
        const rotated = rotatePoint(
          pt.baseX * radius * wobble,
          pt.baseY * radius * wobble,
          pt.baseZ * radius * wobble,
          rotX,
          rotY
        );
        const perspective = 560 / (560 + rotated.z);
        return {
          x: cx + rotated.x * perspective,
          y: cy + rotated.y * perspective,
          z: rotated.z,
          scale: perspective,
          color: pt.color,
          size: pt.size,
          alpha: pt.alpha,
        };
      });

      projected.sort((a, b) => b.z - a.z);

      // Draw far particles behind core rings
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        if (p.z <= 0) continue;
        const depthFade = Math.max(0.14, 0.58 - p.z / (radius * 1.65));
        ctx.globalAlpha = p.alpha * depthFade * (0.4 + easedIntro * 0.6);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.7, p.size * p.scale), 0, Math.PI * 2);
        ctx.fill();
      }

      // 3 Subtle Orbital Routing Rings
      ctx.globalAlpha = 0.9 * (0.35 + easedIntro * 0.65);
      drawRing(
        cx,
        cy,
        baseRadius * 1.18,
        0.42,
        -0.22,
        t,
        'rgba(92, 255, 203, 0.14)',
        t * 0.85,
        'rgba(92, 255, 203, 0.85)'
      );
      drawRing(
        cx,
        cy,
        baseRadius * 1.07,
        -0.35,
        0.28,
        -t * 0.8,
        'rgba(158, 183, 248, 0.12)',
        -t * 0.65 + 2.2,
        'rgba(158, 183, 248, 0.72)'
      );
      drawRing(
        cx,
        cy,
        baseRadius * 1.29,
        0.18,
        0.04,
        t * 0.5,
        'rgba(237, 237, 248, 0.06)',
        t * 0.42 + 4.1,
        'rgba(56, 214, 164, 0.65)'
      );

      // Draw near particles in front of rings
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        if (p.z > 0) continue;
        const depthBoost = Math.min(1, 0.65 + Math.abs(p.z) / (radius * 1.4));
        ctx.globalAlpha = Math.min(1, p.alpha * depthBoost * (0.4 + easedIntro * 0.6));
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.85, p.size * p.scale), 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw 4 Cardinal Workflow Nodes on the Orbital Rings (specific to Ahmed's system pattern)
      const showLabels = width >= 420;
      ORBITAL_NODES.forEach((node) => {
        const r = node.isGate ? baseRadius * 1.07 : baseRadius * 1.18;
        const a = node.angle + t * (node.isGate ? -0.26 : 0.22);
        const rx = Math.cos(a) * r;
        const ry = Math.sin(a) * r * Math.sin(node.tiltX);
        const rz = Math.sin(a) * r * Math.cos(node.tiltX);
        const tx = rx * Math.cos(node.tiltZ) - ry * Math.sin(node.tiltZ);
        const ty = rx * Math.sin(node.tiltZ) + ry * Math.cos(node.tiltZ);
        const spin = node.isGate ? -t * 0.8 : t;
        const p = rotatePoint(tx, ty, rz, 0.08 + currentPointerY * 0.14, spin * 0.2);
        const perspective = 520 / (520 + p.z);
        const px = cx + p.x * perspective;
        const py = cy + p.y * perspective;
        const frontFactor = p.z < 0 ? 1 : 0.52;

        ctx.globalAlpha = frontFactor * easedIntro;
        // Node outer ring
        ctx.fillStyle = '#050614';
        ctx.strokeStyle = node.color;
        ctx.lineWidth = node.isGate ? 1.8 : 1.25;
        ctx.beginPath();
        ctx.arc(px, py, node.isGate ? 6 : 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Inner core
        ctx.fillStyle = node.color;
        ctx.beginPath();
        ctx.arc(px, py, node.isGate ? 2.6 : 1.8, 0, Math.PI * 2);
        ctx.fill();

        if (showLabels && frontFactor > 0.7) {
          ctx.font = '500 9.5px "JetBrains Mono", ui-monospace, monospace';
          ctx.fillStyle = node.isGate ? '#5CFFCB' : 'rgba(237,237,248,0.78)';
          ctx.fillText(node.label, px + 10, py + 3);
        }
      });

      // Subtle center core anchor dot
      ctx.globalAlpha = 0.75 * easedIntro;
      ctx.fillStyle = '#5CFFCB';
      ctx.beginPath();
      ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      if (!isMounted || !isVisible) {
        rafId = 0;
        return;
      }
      renderFrame(now - startTime);
      rafId = window.requestAnimationFrame(tick);
    };

    resize();
    renderFrame(shouldReduce ? 1000 : 0);

    const handleResize = () => {
      resize();
      if (shouldReduce || !isVisible) {
        renderFrame(shouldReduce ? 1000 : performance.now() - startTime);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetPointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      targetPointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const handlePointerLeave = () => {
      targetPointerX = 0;
      targetPointerY = 0;
    };

    window.addEventListener('resize', handleResize, { passive: true });
    if (!shouldReduce) {
      container.addEventListener('pointermove', handlePointerMove, { passive: true });
      container.addEventListener('pointerleave', handlePointerLeave, { passive: true });

      const observer =
        typeof IntersectionObserver !== 'undefined'
          ? new IntersectionObserver(
              (entries) => {
                isVisible = Boolean(entries[0]?.isIntersecting);
                if (isVisible && !rafId) {
                  rafId = window.requestAnimationFrame(tick);
                }
              },
              { threshold: 0.01 }
            )
          : null;

      if (observer) observer.observe(container);
      rafId = window.requestAnimationFrame(tick);

      return () => {
        isMounted = false;
        if (rafId) window.cancelAnimationFrame(rafId);
        observer?.disconnect();
        window.removeEventListener('resize', handleResize);
        container.removeEventListener('pointermove', handlePointerMove);
        container.removeEventListener('pointerleave', handlePointerLeave);
      };
    }

    return () => {
      isMounted = false;
      window.removeEventListener('resize', handleResize);
    };
  }, [shouldReduce]);

  return (
    <motion.div
      ref={containerRef}
      aria-hidden="true"
      style={shouldReduce ? undefined : { scale: scrollScale, y: scrollY, opacity: scrollOpacity }}
      className="relative flex h-[300px] w-full items-center justify-center sm:h-[400px] lg:h-[500px]"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </motion.div>
  );
}

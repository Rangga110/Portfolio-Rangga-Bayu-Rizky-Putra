import { useEffect, useRef } from 'react';
import { useTheme } from '../theme/ThemeContext';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: 'blue' | 'indigo' | 'violet';
}

export function ConstellationBackdrop() {
  const { resolvedTheme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(resolvedTheme);
  themeRef.current = resolvedTheme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let particles: Particle[] = [];
    const pointer = { x: -9999, y: -9999 };

    const initParticles = () => {
      const area = width * height;
      const isCompact = width < 640;
      const count = isCompact
        ? Math.min(28, Math.max(16, Math.floor(area / 18000)))
        : Math.min(64, Math.max(24, Math.floor(area / 24000)));
      const hues: Array<Particle['hue']> = ['blue', 'indigo', 'violet'];
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (isCompact ? 0.22 : 0.28),
        vy: (Math.random() - 0.5) * (isCompact ? 0.22 : 0.28),
        radius: isCompact ? 1.0 + Math.random() * 1.1 : 1.2 + Math.random() * 1.4,
        hue: hues[idx % hues.length],
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const drawFrame = (step: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      const maxDist = width < 640 ? 112 : 148;
      const colorForHue = (hue: Particle['hue'], alpha: number) => {
        if (isDark) {
          if (hue === 'blue') return `rgba(59, 130, 246, ${alpha})`;
          if (hue === 'violet') return `rgba(139, 92, 246, ${alpha})`;
          return `rgba(99, 102, 241, ${alpha})`;
        }
        if (hue === 'blue') return `rgba(37, 99, 235, ${alpha})`;
        if (hue === 'violet') return `rgba(124, 58, 237, ${alpha})`;
        return `rgba(79, 70, 229, ${alpha})`;
      };

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (step) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        // Subtle pointer proximity line
        const pdx = p.x - pointer.x;
        const pdy = p.y - pointer.y;
        const pDist = Math.hypot(pdx, pdy);
        if (pDist < 180) {
          const alpha = (1 - pDist / 180) * (isDark ? 0.24 : 0.2);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = isDark
            ? `rgba(96, 165, 250, ${alpha.toFixed(3)})`
            : `rgba(37, 99, 235, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        // Connect neighboring nodes
        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isDark ? 0.22 : 0.16);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = colorForHue(p.hue, Number(alpha.toFixed(3)));
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Draw node dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = colorForHue(p.hue, isDark ? 0.55 : 0.36);
        ctx.fill();
      }

      if (step && !prefersReduced) {
        rafId = window.requestAnimationFrame(() => drawFrame(true));
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const handlePointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    resize();
    drawFrame(!prefersReduced);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

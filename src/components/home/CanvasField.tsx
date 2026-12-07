import { useEffect, useRef } from 'react';

interface CanvasFieldProps {
  accentRgb: string;
  className?: string;
}

/**
 * Lightweight 60fps pointer-reactive dot/wave field (ReactBits DotField inspiration).
 * Zero external WebGL dependencies; respects prefers-reduced-motion.
 */
export function CanvasField({
  accentRgb,
  className = '',
}: CanvasFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let time = 0;

    function resize() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame() {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      ctx.clearRect(0, 0, width, height);

      const gap = 28;
      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;
      const isDark = document.documentElement.classList.contains('dark');
      const baseAlpha = isDark ? 0.16 : 0.14;
      const baseColor = isDark ? '246, 244, 249' : '18, 15, 23';

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * gap;
          const y = r * gap;

          const wave = reducedMotion
            ? 0
            : Math.sin(c * 0.35 + time * 0.028) * Math.cos(r * 0.35 + time * 0.022);

          let proximity = 0;
          if (pointerRef.current.active) {
            const dx = x - pointerRef.current.x;
            const dy = y - pointerRef.current.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 170) {
              proximity = 1 - dist / 170;
            }
          }

          const radius = 1.15 + Math.max(0, wave) * 0.55 + proximity * 1.9;

          if (proximity > 0.05) {
            ctx.fillStyle = `rgba(${accentRgb}, ${(0.25 + proximity * 0.68).toFixed(3)})`;
          } else {
            const alpha = baseAlpha + Math.max(0, wave) * 0.08;
            ctx.fillStyle = `rgba(${baseColor}, ${alpha.toFixed(3)})`;
          }

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function loop() {
      time += 1;
      drawFrame();
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    function handleMove(e: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    }

    function handleLeave() {
      pointerRef.current.active = false;
    }

    resize();
    drawFrame();
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }

    const parent = canvas.parentElement;
    window.addEventListener('resize', resize);
    parent?.addEventListener('pointermove', handleMove);
    parent?.addEventListener('pointerleave', handleLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      parent?.removeEventListener('pointermove', handleMove);
      parent?.removeEventListener('pointerleave', handleLeave);
    };
  }, [accentRgb]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}

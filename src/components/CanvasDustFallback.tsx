import React, { useEffect, useRef } from 'react';

interface CanvasDustFallbackProps {
  reducedMotion: boolean;
}

export const CanvasDustFallback: React.FC<CanvasDustFallbackProps> = ({ reducedMotion }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const count = width < 768 ? 28 : 48;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.7 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.08 - Math.random() * 0.2,
      alpha: 0.15 + Math.random() * 0.45,
      amber: Math.random() > 0.25,
    }));

    const render = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(render);
        return;
      }
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.amber
          ? `rgba(245, 176, 65, ${p.alpha})`
          : `rgba(45, 212, 191, ${p.alpha * 0.7})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [reducedMotion]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Projector volumetric gradient fallback */}
      <div
        className="absolute inset-0 opacity-85"
        style={{
          background:
            'radial-gradient(ellipse 65% 58% at 50% 20%, rgba(245,176,65,0.16), rgba(45,212,191,0.04) 48%, rgba(5,5,7,0) 78%)',
        }}
      />
      {!reducedMotion && (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-75" />
      )}
    </div>
  );
};

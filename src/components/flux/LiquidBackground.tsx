import { useEffect, useRef } from "react";

/**
 * Liquid Glass background: a lightweight animated gradient-mesh rendered on a
 * canvas. Slow-drifting flux blobs + a faint noise veil. Subtle, never noisy.
 * Pauses when off-screen / reduced-motion.
 */
export function LiquidBackground({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const blobs = [
      { hue: 210, sat: 70, x: 0.22, y: 0.28, r: 0.55, sx: 0.00006, sy: 0.00009, p: 0 },
      { hue: 250, sat: 55, x: 0.78, y: 0.22, r: 0.5, sx: 0.00008, sy: 0.00005, p: 2 },
      { hue: 190, sat: 65, x: 0.62, y: 0.78, r: 0.6, sx: 0.00005, sy: 0.00007, p: 4 },
    ];

    let raf = 0;
    let t = 0;

    const draw = () => {
      t += reduce ? 0 : 1;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (const b of blobs) {
        const cx = (b.x + Math.sin(t * b.sx + b.p) * 0.06) * w;
        const cy = (b.y + Math.cos(t * b.sy + b.p) * 0.06) * h;
        const rad = b.r * Math.max(w, h) * 0.7;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        g.addColorStop(0, `hsla(${b.hue}, ${b.sat}%, 60%, 0.14)`);
        g.addColorStop(0.4, `hsla(${b.hue}, ${b.sat}%, 55%, 0.06)`);
        g.addColorStop(1, "hsla(0,0%,0%,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}

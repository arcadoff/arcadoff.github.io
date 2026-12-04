'use client';
import { useEffect, useRef } from 'react';

type P = { x: number; y: number; vx: number; vy: number; s: number; c: string; life: number; max: number; burst: boolean };
const COLORS = ['#ff5a1f', '#35e0ff', '#ff3fa4', '#ffffff', '#8a5cff'];

export default function PixelBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext('2d')!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, raf = 0;
    const px = 4;
    const ps: P[] = [];
    const mouse = { x: -999, y: -999 };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(110, Math.floor((w * h) / 14000));
      ps.length = 0;
      for (let i = 0; i < n; i++) ps.push(spawn(false));
    };
    const spawn = (burst: boolean, x?: number, y?: number): P => {
      const a = Math.random() * Math.PI * 2;
      const sp = burst ? 1 + Math.random() * 3 : 0.1 + Math.random() * 0.3;
      return {
        x: x ?? Math.random() * w, y: y ?? Math.random() * h,
        vx: burst ? Math.cos(a) * sp : (Math.random() - 0.5) * 0.15,
        vy: burst ? Math.sin(a) * sp : -sp,
        s: px * (1 + Math.floor(Math.random() * (burst ? 2 : 3))),
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
        life: 0, max: burst ? 40 + Math.random() * 30 : 1e9, burst,
      };
    };
    const move = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const down = (e: PointerEvent) => { for (let i = 0; i < 18; i++) ps.push(spawn(true, e.clientX, e.clientY)); };
    const leave = () => { mouse.x = mouse.y = -999; };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (!p.burst && d2 < 14000) { const f = 1 - d2 / 14000; p.vx += (dx / 40) * f * 0.2; p.vy += (dy / 40) * f * 0.2; }
        p.x += p.vx; p.y += p.vy;
        if (!p.burst) { p.vx *= 0.97; p.vy = p.vy * 0.97 - 0.004; if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; } if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10; }
        else { p.life++; p.vy += 0.06; if (p.life > p.max) { ps.splice(i, 1); continue; } }
        const a = p.burst ? 1 - p.life / p.max : 0.25 + 0.35 * ((Math.sin((performance.now() + i * 400) / 900) + 1) / 2);
        ctx.globalAlpha = a; ctx.fillStyle = p.c;
        ctx.fillRect(Math.round(p.x / px) * px, Math.round(p.y / px) * px, p.s, p.s);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    resize();
    window.addEventListener('resize', resize);
    if (!reduce) {
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerdown', down);
      document.addEventListener('pointerleave', leave);
      raf = requestAnimationFrame(draw);
    } else draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      document.removeEventListener('pointerleave', leave);
    };
  }, []);
  return <canvas ref={ref} className="pixbg" aria-hidden="true" />;
}

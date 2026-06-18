"use client";

import { useEffect, useRef, useCallback } from "react";

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  life: number; decay: number; r: number;
}

export default function GridBackground(): React.ReactElement {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const particlesRef = useRef<Particle[]>([]);
  const tRef = useRef(0);
  const rafRef = useRef<number>(0);

  const ROSE = { r: 220, g: 35, b: 65 };
  const TEAL = { r: 20, g: 180, b: 140 };
  const CELL = 32;

  const spawnParticle = useCallback((x: number, y: number) => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.4 + Math.random() * 1.2;
    particlesRef.current.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: 0.018 + Math.random() * 0.022,
      r: 1.5 + Math.random() * 2,
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const wrap = canvas.parentElement!;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const resize = () => {
      const W = wrap.offsetWidth;
      const H = wrap.offsetHeight;
      canvas.width = W * devicePixelRatio;
      canvas.height = H * devicePixelRatio;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.scale(devicePixelRatio, devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      const rect = wrap.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      if (Math.random() < 0.25) spawnParticle(mouseRef.current.x, mouseRef.current.y);
    };
    const onLeave = () => { mouseRef.current = { x: -9999, y: -9999 }; };
    wrap.addEventListener("mousemove", onMove);
    wrap.addEventListener("mouseleave", onLeave);

    const frame = () => {
      tRef.current += 0.016;
      const t = tRef.current;
      const W = wrap.offsetWidth;
      const H = wrap.offsetHeight;
      const mouse = mouseRef.current;

      ctx.clearRect(0, 0, W, H);

      // Grid
      const cols = Math.ceil(W / CELL) + 1;
      const rows = Math.ceil(H / CELL) + 1;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const cx = col * CELL;
          const cy = row * CELL;
          const dx = mouse.x - cx;
          const dy = mouse.y - cy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const proximity = Math.max(0, 1 - dist / 180);
          const breathe = (Math.sin(t * 0.8 + col * 0.35 + row * 0.45) + 1) * 0.5;
          const alpha = breathe * 0.06 + proximity * (0.55 + 0.2 * Math.sin(t * 3 + dist * 0.05));
          if (alpha < 0.005) continue;

          const hx = Math.round(lerp(ROSE.r, TEAL.r, breathe));
          const hy = Math.round(lerp(ROSE.g, TEAL.g, breathe));
          const hz = Math.round(lerp(ROSE.b, TEAL.b, breathe));

          if (proximity > 0.01) {
            const gr = ctx.createRadialGradient(cx, cy, 0, cx, cy, CELL * 0.7);
            gr.addColorStop(0, `rgba(${hx},${hy},${hz},${(alpha * 0.7).toFixed(3)})`);
            gr.addColorStop(1, `rgba(${hx},${hy},${hz},0)`);
            ctx.fillStyle = gr;
            ctx.fillRect(cx - CELL * 0.7, cy - CELL * 0.7, CELL * 1.4, CELL * 1.4);
          }

          ctx.strokeStyle = `rgba(${hx},${hy},${hz},${(alpha * 0.55).toFixed(3)})`;
          ctx.lineWidth = proximity > 0.01 ? 0.6 + proximity * 0.8 : 0.3;
          ctx.beginPath();
          ctx.rect(cx - CELL / 2, cy - CELL / 2, CELL, CELL);
          ctx.stroke();

          if (proximity > 0.6) {
            ctx.fillStyle = `rgba(${hx},${hy},${hz},${proximity.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(cx, cy, 1.5 + proximity * 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Particles
      const ps = particlesRef.current;
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.x += p.vx; p.y += p.vy; p.vy += 0.015; p.life -= p.decay;
        if (p.life <= 0) { ps.splice(i, 1); continue; }
        ctx.globalAlpha = p.life * 0.7;
        ctx.fillStyle = `rgb(${ROSE.r},${ROSE.g},${ROSE.b})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Vignette
      const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.2, W / 2, H / 2, H * 0.85);
      vg.addColorStop(0, "rgba(13,11,16,0)");
      vg.addColorStop(1, "rgba(13,11,16,0.7)");
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);

      // Scanline
      const sy = ((t * 28) % (H + 80)) - 40;
      const sg = ctx.createLinearGradient(0, sy, 0, sy + 40);
      sg.addColorStop(0, "rgba(220,35,65,0)");
      sg.addColorStop(0.5, "rgba(220,35,65,0.04)");
      sg.addColorStop(1, "rgba(220,35,65,0)");
      ctx.fillStyle = sg;
      ctx.fillRect(0, sy, W, 40);

      rafRef.current = requestAnimationFrame(frame);
    };

    rafRef.current = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      wrap.removeEventListener("mousemove", onMove);
      wrap.removeEventListener("mouseleave", onLeave);
    };
  }, [spawnParticle]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden
    />
  );
}
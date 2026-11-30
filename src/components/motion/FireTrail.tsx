"use client";

import { useEffect, useRef } from "react";

/*
  All 2D fire on the page, drawn on one fixed canvas (no three.js):
  - Cursor trail: over elements marked data-fire-trail, the cursor sheds flames and sparks.
    Desktop mice only.
  - Emitters: elements marked data-fire-emitter burn along their edges while on screen
    (e.g. the portrait frame). Works on touch screens too.
  Two particle kinds: soft FLAMES (the body of the fire) and bright SPARKS (fast streaks).
  The loop sleeps when nothing is burning. Everything is off with reduced motion.
*/

const FLAME = 0;
const SPARK = 1;
type Particle = {
  kind: typeof FLAME | typeof SPARK;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number; // frames lived
  max: number; // frames until burnt out
  size: number;
  seed: number;
};

const MAX_PARTICLES = 520;

export function FireTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hasMouse = window.matchMedia("(pointer: fine)").matches;

    const particles: Particle[] = [];
    const visibleEmitters = new Set<Element>();
    let last: { x: number; y: number } | null = null;
    let frame = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const add = (p: Omit<Particle, "life" | "seed">) => {
      particles.push({ ...p, life: 0, seed: Math.random() * 100 });
      if (particles.length > MAX_PARTICLES) particles.shift();
    };
    const flame = (x: number, y: number, scale = 1, vx = 0) =>
      add({
        kind: FLAME,
        x,
        y,
        vx: vx + (Math.random() - 0.5) * 0.7,
        vy: -(0.4 + Math.random() * 1.0),
        max: 28 + Math.random() * 28,
        size: (7 + Math.random() * 9) * scale,
      });
    const spark = (x: number, y: number, scale = 1) =>
      add({
        kind: SPARK,
        x,
        y,
        vx: (Math.random() - 0.5) * 2.4,
        vy: -(1.4 + Math.random() * 2.6),
        max: 45 + Math.random() * 55,
        size: (1 + Math.random() * 1.4) * scale,
      });

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    // Emitters: burn along the sides and bottom of each visible emitter
    const emit = () => {
      for (const el of visibleEmitters) {
        const r = el.getBoundingClientRect();
        // bottom edge: a steady row of flames
        for (let i = 0; i < 2; i++) flame(r.left + Math.random() * r.width, r.bottom + 2, 0.75);
        if (Math.random() < 0.35) spark(r.left + Math.random() * r.width, r.bottom, 0.9);
        // lower part of the left and right edges, drifting slightly outward
        const sideY = () => r.bottom - Math.random() * r.height * 0.6;
        if (Math.random() < 0.6) flame(r.left - 2, sideY(), 0.6, -0.3);
        if (Math.random() < 0.6) flame(r.right + 2, sideY(), 0.6, 0.3);
        if (Math.random() < 0.08) spark(Math.random() < 0.5 ? r.left : r.right, sideY(), 0.8);
      }
    };

    function tick() {
      ctx!.clearRect(0, 0, window.innerWidth, window.innerHeight);
      emit();
      const light = document.documentElement.classList.contains("light");
      // Dark mode: additive light, so overlapping fire glows. Light mode: normal paint.
      ctx!.globalCompositeOperation = light ? "source-over" : "lighter";

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        const t = p.life / p.max; // 0 = just born, 1 = burnt out
        if (t >= 1) {
          particles.splice(i, 1);
          continue;
        }

        if (p.kind === FLAME) {
          p.vy -= 0.045; // flames accelerate upward
          p.vx *= 0.96;
          p.x += p.vx + Math.sin((p.life + p.seed) * 0.3) * 0.35; // lick sideways
          p.y += p.vy;
          const radius = p.size * (1 - t * 0.75);
          const hue = 46 - t * 46; // yellow -> red as it cools
          const alpha = (1 - t) * (light ? 0.55 : 0.7);
          const g = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
          g.addColorStop(0, `hsla(${hue}, 100%, ${light ? 55 : 68}%, ${alpha})`);
          g.addColorStop(0.45, `hsla(${hue - 8}, 100%, 50%, ${alpha * 0.45})`);
          g.addColorStop(1, `hsla(${hue - 12}, 100%, 40%, 0)`);
          ctx!.fillStyle = g;
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx!.fill();
        } else {
          p.vy += 0.025; // sparks slow down, arc a little
          p.vx *= 0.99;
          p.x += p.vx;
          p.y += p.vy;
          const flicker = 0.6 + 0.4 * Math.sin(p.life * 0.9 + p.seed);
          const alpha = (1 - t) * flicker;
          ctx!.strokeStyle = `hsla(${44 - t * 30}, 100%, ${light ? 50 : 75}%, ${alpha})`;
          ctx!.lineWidth = p.size;
          ctx!.lineCap = "round";
          ctx!.beginPath();
          ctx!.moveTo(p.x, p.y);
          ctx!.lineTo(p.x - p.vx * 3, p.y - p.vy * 3); // short streak behind it
          ctx!.stroke();
        }
      }

      // keep running while anything is alive or an emitter is on screen
      frame = particles.length || visibleEmitters.size ? requestAnimationFrame(tick) : 0;
    }

    // Cursor trail
    const onMove = (e: PointerEvent) => {
      const overFire = (e.target as Element | null)?.closest?.("[data-fire-trail]");
      if (!overFire) {
        last = null;
        return;
      }
      // Spread particles along the path so fast moves leave no gaps
      const from = last ?? { x: e.clientX, y: e.clientY };
      const dist = Math.hypot(e.clientX - from.x, e.clientY - from.y);
      const steps = Math.min(10, 2 + Math.floor(dist / 7));
      for (let i = 0; i < steps; i++) {
        const k = (i + 1) / steps;
        const x = from.x + (e.clientX - from.x) * k;
        const y = from.y + (e.clientY - from.y) * k;
        flame(x, y);
        if (Math.random() < 0.35) spark(x, y);
      }
      last = { x: e.clientX, y: e.clientY };
      wake();
    };

    // Watch emitters entering/leaving the screen
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visibleEmitters.add(entry.target);
        else visibleEmitters.delete(entry.target);
      }
      if (visibleEmitters.size) wake();
    });
    document.querySelectorAll("[data-fire-emitter]").forEach((el) => observer.observe(el));

    if (hasMouse) window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-40 h-full w-full" />;
}

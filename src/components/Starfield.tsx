"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  drift: number;
  cyan: boolean;
}

/** Animated twinkling starfield (canvas). Static frame under reduced motion. */
export default function Starfield({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const parent = canvas.parentElement;
    if (!ctx || !parent) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = true;
    let stars: Star[] = [];

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(star.phase + time * 0.001 * star.speed));
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = star.cyan ? "#4cd6fb" : "#ffffff";
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
        if (star.r > 1.25) {
          ctx.globalAlpha = twinkle * 0.22;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.r * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(220, Math.max(60, Math.round((width * height) / 9000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.3,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 1.2,
        drift: (Math.random() - 0.5) * 0.06,
        cyan: Math.random() < 0.18,
      }));
      draw(0);
    };

    const loop = (time: number) => {
      if (!visible) return;
      for (const star of stars) {
        star.y -= 0.03 * star.speed;
        star.x += star.drift;
        if (star.y < -4) {
          star.y = height + 4;
          star.x = Math.random() * width;
        }
        if (star.x < -4) star.x = width + 4;
        if (star.x > width + 4) star.x = -4;
      }
      draw(time);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (!reduced && visible) raf = requestAnimationFrame(loop);
    };

    resize();
    start();

    const onResize = () => {
      resize();
      start();
    };
    window.addEventListener("resize", onResize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else cancelAnimationFrame(raf);
      },
      { threshold: 0 },
    );
    observer.observe(parent);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}

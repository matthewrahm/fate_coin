"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  maxOpacity: number;
  life: number;
  maxLife: number;
  color: [number, number, number];
  twinkleSpeed: number;
  twinkleOffset: number;
}

const COLORS: [number, number, number][] = [
  [160, 200, 255],   // blue-white (majority)
  [140, 180, 255],   // brighter blue
  [100, 160, 240],   // cobalt blue (matching logo)
  [80, 140, 230],    // vivid blue
  [212, 168, 83],    // gold (rare accent)
];

export function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const stars: Star[] = [];
    const STAR_COUNT = 55;
    const LINE_DIST = 120;
    const LINE_OPACITY = 0.03;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const createStar = (): Star => ({
      x: Math.random() * canvas.width,
      y: canvas.height + 10,
      size: Math.random() * 2 + 0.5,
      speedY: -(Math.random() * 0.2 + 0.05),
      speedX: (Math.random() - 0.5) * 0.1,
      opacity: 0,
      maxOpacity: Math.random() * 0.25 + 0.05,
      life: 0,
      maxLife: Math.random() * 800 + 500,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      twinkleSpeed: Math.random() * 0.02 + 0.01,
      twinkleOffset: Math.random() * Math.PI * 2,
    });

    for (let i = 0; i < STAR_COUNT; i++) {
      const s = createStar();
      s.y = Math.random() * canvas.height;
      s.life = Math.random() * s.maxLife;
      s.opacity = s.maxOpacity * Math.min(1, s.life / 100);
      stars.push(s);
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw faint constellation lines
      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const dx = stars[i].x - stars[j].x;
          const dy = stars[i].y - stars[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINE_DIST) {
            const lineAlpha = LINE_OPACITY * (1 - dist / LINE_DIST) * Math.min(stars[i].opacity, stars[j].opacity) * 4;
            ctx.beginPath();
            ctx.moveTo(stars[i].x, stars[i].y);
            ctx.lineTo(stars[j].x, stars[j].y);
            ctx.strokeStyle = `rgba(80, 140, 230, ${lineAlpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      for (let i = stars.length - 1; i >= 0; i--) {
        const s = stars[i];
        s.x += s.speedX;
        s.y += s.speedY;
        s.life++;

        // Fade in
        if (s.life < 100) {
          s.opacity = s.maxOpacity * (s.life / 100);
        }
        // Fade out
        else if (s.life > s.maxLife - 100) {
          s.opacity = s.maxOpacity * ((s.maxLife - s.life) / 100);
        }

        // Twinkle
        const twinkle = 0.7 + 0.3 * Math.sin(s.life * s.twinkleSpeed + s.twinkleOffset);
        const finalOpacity = s.opacity * twinkle;

        if (s.life >= s.maxLife || s.y < -10) {
          stars[i] = createStar();
          continue;
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color[0]}, ${s.color[1]}, ${s.color[2]}, ${finalOpacity})`;
        ctx.fill();
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0"
      style={{ zIndex: 1 }}
    />
  );
}

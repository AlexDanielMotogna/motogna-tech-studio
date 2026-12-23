'use client';

import { useEffect, useRef } from 'react';
import { useChristmas } from '@/lib/today';

/** Christmas snow behind a section's content. The section needs `relative isolate overflow-hidden`. */
export default function Snow({ color = '#a3b7ff' }: { color?: string }) {
  return useChristmas() ? <SnowCanvas color={color} /> : null;
}

const SPRITE = 64;

function drawSprite(paint: (ctx: CanvasRenderingContext2D) => void) {
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = SPRITE;
  const ctx = sprite.getContext('2d');
  if (ctx) {
    ctx.translate(SPRITE / 2, SPRITE / 2);
    paint(ctx);
  }
  return sprite;
}

const drawDot = (color: string) =>
  drawSprite((ctx) => {
    ctx.fillStyle = color;
    ctx.filter = 'blur(3px)';
    ctx.arc(0, 0, 20, 0, Math.PI * 2);
    ctx.fill();
  });

const drawCrystal = (color: string) =>
  drawSprite((ctx) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (let arm = 0; arm < 6; arm++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -28);
      ctx.moveTo(-8, -25);
      ctx.lineTo(0, -17);
      ctx.lineTo(8, -25);
      ctx.stroke();
      ctx.rotate(Math.PI / 3);
    }
  });

function SnowCanvas({ color }: { color: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dot = drawDot(color);
    const crystal = drawCrystal(color);
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let flakes: { x: number; y: number; size: number; crystal: boolean; speed: number; sway: number; phase: number }[] = [];

    const draw = (time: number) => {
      const seconds = last ? Math.min((time - last) / 1000, 0.05) : 0;
      last = time;
      ctx.clearRect(0, 0, width, height);
      for (const flake of flakes) {
        flake.y += flake.speed * seconds;
        if (flake.y > height + flake.size) {
          flake.y = -flake.size;
          flake.x = Math.random() * width;
        }
        const x = flake.x + Math.sin(time / 1800 + flake.phase) * flake.sway;
        ctx.save();
        ctx.translate(x, flake.y);
        if (flake.crystal) ctx.rotate(time / 6000 + flake.phase);
        ctx.globalAlpha = flake.crystal ? 0.9 : 0.75;
        ctx.drawImage(flake.crystal ? crystal : dot, -flake.size / 2, -flake.size / 2, flake.size, flake.size);
        ctx.restore();
      }
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      const changedWidth = canvas.clientWidth !== width;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (changedWidth) {
        flakes = Array.from({ length: Math.min(110, Math.round((width * height) / 9000)) }, () => {
          const crystal = Math.random() < 0.35;
          const size = crystal ? 12 + Math.random() * 10 : 4 + Math.random() * 5;
          return {
            x: Math.random() * width,
            y: Math.random() * height,
            size,
            crystal,
            speed: 18 + size * 1.6,
            sway: 6 + Math.random() * 14,
            phase: Math.random() * Math.PI * 2,
          };
        });
      }
      draw(last);
    });
    resize.observe(canvas);

    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
    });
    visible.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visible.disconnect();
    };
  }, [color]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />;
}

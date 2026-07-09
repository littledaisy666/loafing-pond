import { useEffect, useRef, type RefObject } from 'react';
import { drawDuck } from '../renderer/drawDuck';
import { drawPool } from '../renderer/drawPool';
import { drawRipples } from '../renderer/drawRipples';
import { drawWater } from '../renderer/drawWater';
import type { Ripple } from '../types/pool';

const duckSpeed = 0.00016;

export function useCanvasRenderer(canvasRef: RefObject<HTMLCanvasElement | null>) {
  const ripplesRef = useRef<Ripple[]>([]);
  const lastRippleAtRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrame = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      width = Math.max(320, rect.width);
      height = Math.max(320, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(parent);
    resize();

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      drawPool(ctx, width, height);
      drawWater(ctx, width, height, time);

      const inset = Math.max(48, Math.min(width, height) * 0.1);
      const usableWidth = Math.max(1, width - inset * 2);
      const usableHeight = Math.max(1, height - inset * 2);
      const progress = (time * duckSpeed) % 1;
      const duckX = inset + usableWidth * (0.5 + 0.42 * Math.sin(progress * Math.PI * 2));
      const duckY = inset + usableHeight * (0.5 + 0.32 * Math.sin(progress * Math.PI * 4 + 1.1));
      const nextX = inset + usableWidth * (0.5 + 0.42 * Math.sin((progress + 0.003) * Math.PI * 2));
      const nextY = inset + usableHeight * (0.5 + 0.32 * Math.sin((progress + 0.003) * Math.PI * 4 + 1.1));
      const angle = Math.atan2(nextY - duckY, nextX - duckX);

      if (time - lastRippleAtRef.current > 520) {
        ripplesRef.current.push({
          x: duckX - Math.cos(angle) * 20,
          y: duckY - Math.sin(angle) * 20,
          bornAt: time,
          lifeMs: 1800,
          maxRadius: 42,
        });
        lastRippleAtRef.current = time;
      }

      ripplesRef.current = ripplesRef.current.filter((ripple) => time - ripple.bornAt < ripple.lifeMs);
      drawRipples(ctx, ripplesRef.current, time);
      drawDuck(ctx, {
        x: duckX,
        y: duckY,
        angle,
        bob: Math.sin(time * 0.004) * 3,
      });

      animationFrame = requestAnimationFrame(render);
    };

    animationFrame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
    };
  }, [canvasRef]);
}

import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import type { DuckState, Viewport } from '@loafing-pond/shared';
import { isDuckInViewport, worldToScreen } from '../renderer/coordinates';
import { drawDuck } from '../renderer/drawDuck';
import { drawPool } from '../renderer/drawPool';
import { drawRipples } from '../renderer/drawRipples';
import { drawWater } from '../renderer/drawWater';
import type { Ripple } from '../types/pool';

interface CanvasRendererOptions {
  ducks: DuckState[];
  viewport: Viewport | null;
}

const demoDuckSpeed = 0.00016;
const minCanvasWidth = 320;
const minCanvasHeight = 320;

export function useCanvasRenderer(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  { ducks, viewport }: CanvasRendererOptions,
) {
  const ripplesRef = useRef<Ripple[]>([]);
  const lastRippleByDuckRef = useRef<Record<string, number>>({});
  const latestDucksRef = useRef(ducks);
  const latestViewportRef = useRef(viewport);

  useEffect(() => {
    latestDucksRef.current = ducks;
  }, [ducks]);

  useEffect(() => {
    latestViewportRef.current = viewport;
  }, [viewport]);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrame = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const size = measureCanvasSize(canvas, parent);
      const dpr = window.devicePixelRatio || 1;
      width = size.width;
      height = size.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const disconnectResizeObserver = observeCanvasSize(parent, resize);
    resize();

    const render = (time: number) => {
      if (width <= 0 || height <= 0) {
        resize();
      }

      ctx.clearRect(0, 0, width, height);
      drawPool(ctx, width, height);
      drawWater(ctx, width, height, time);

      const visibleDucks = getVisibleDucks(latestDucksRef.current, latestViewportRef.current, width, height, time);

      for (const duck of visibleDucks) {
        const lastRippleAt = lastRippleByDuckRef.current[duck.id] ?? 0;
        if (time - lastRippleAt > 520) {
          ripplesRef.current.push({
            x: duck.x - Math.cos(duck.angle) * 20,
            y: duck.y - Math.sin(duck.angle) * 20,
            bornAt: time,
            lifeMs: 1800,
            maxRadius: 42,
          });
          lastRippleByDuckRef.current[duck.id] = time;
        }
      }

      ripplesRef.current = ripplesRef.current.filter((ripple) => time - ripple.bornAt < ripple.lifeMs);
      drawRipples(ctx, ripplesRef.current, time);

      for (const duck of visibleDucks) {
        drawDuck(ctx, {
          x: duck.x,
          y: duck.y,
          angle: duck.angle,
          bob: Math.sin(time * 0.004 + duck.x * 0.01) * 3,
        });
      }

      animationFrame = requestAnimationFrame(render);
    };

    animationFrame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrame);
      disconnectResizeObserver();
    };
  }, [canvasRef]);
}

function observeCanvasSize(parent: HTMLElement, resize: () => void) {
  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(resize);
    observer.observe(parent);
    return () => observer.disconnect();
  }

  globalThis.addEventListener('resize', resize);
  return () => globalThis.removeEventListener('resize', resize);
}

function measureCanvasSize(canvas: HTMLCanvasElement, parent: HTMLElement) {
  const parentRect = parent.getBoundingClientRect();
  const canvasRect = canvas.getBoundingClientRect();
  const fallbackWidth = Math.min(1120, Math.max(minCanvasWidth, window.innerWidth - 28));
  const fallbackHeight = Math.min(680, Math.max(minCanvasHeight, window.innerHeight * 0.56));

  return {
    width: Math.max(minCanvasWidth, parentRect.width || canvasRect.width || fallbackWidth),
    height: Math.max(minCanvasHeight, parentRect.height || canvasRect.height || fallbackHeight),
  };
}

function getVisibleDucks(
  ducks: DuckState[],
  viewport: Viewport | null,
  canvasWidth: number,
  canvasHeight: number,
  time: number,
) {
  if (!viewport) {
    return [createLocalDemoDuck(canvasWidth, canvasHeight, time)];
  }

  return ducks.filter((duck) => isDuckInViewport(duck, viewport)).map((duck) => {
    const screen = worldToScreen(duck.x, duck.y, viewport, canvasWidth, canvasHeight);
    return {
      id: duck.id,
      x: screen.x,
      y: screen.y,
      angle: duck.angle,
    };
  });
}

function createLocalDemoDuck(width: number, height: number, time: number) {
  const inset = Math.max(48, Math.min(width, height) * 0.1);
  const usableWidth = Math.max(1, width - inset * 2);
  const usableHeight = Math.max(1, height - inset * 2);
  const progress = (time * demoDuckSpeed) % 1;
  const x = inset + usableWidth * (0.5 + 0.42 * Math.sin(progress * Math.PI * 2));
  const y = inset + usableHeight * (0.5 + 0.32 * Math.sin(progress * Math.PI * 4 + 1.1));
  const nextX = inset + usableWidth * (0.5 + 0.42 * Math.sin((progress + 0.003) * Math.PI * 2));
  const nextY = inset + usableHeight * (0.5 + 0.32 * Math.sin((progress + 0.003) * Math.PI * 4 + 1.1));

  return {
    id: 'local-demo-duck',
    x,
    y,
    angle: Math.atan2(nextY - y, nextX - x),
  };
}

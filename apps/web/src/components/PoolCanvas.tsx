import { useRef } from 'react';
import type { DuckState, Viewport } from '@loafing-pond/shared';
import { useCanvasRenderer } from '../hooks/useCanvasRenderer';

interface PoolCanvasProps {
  ducks: DuckState[];
  viewport: Viewport | null;
}

export function PoolCanvas({ ducks, viewport }: PoolCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useCanvasRenderer(canvasRef, { ducks, viewport });

  return <canvas ref={canvasRef} className="pool-canvas" aria-label="俯视视角摸鱼池" />;
}

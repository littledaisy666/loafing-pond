import { useRef } from 'react';
import { useCanvasRenderer } from '../hooks/useCanvasRenderer';

export function PoolCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useCanvasRenderer(canvasRef);

  return <canvas ref={canvasRef} className="pool-canvas" aria-label="俯视视角摸鱼池" />;
}

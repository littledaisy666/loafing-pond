import type { Ripple } from '../types/pool';

export function drawRipples(ctx: CanvasRenderingContext2D, ripples: Ripple[], now: number) {
  ctx.save();
  for (const ripple of ripples) {
    const progress = Math.min(1, (now - ripple.bornAt) / ripple.lifeMs);
    const alpha = (1 - progress) * 0.55;
    const radius = ripple.maxRadius * progress;
    ctx.strokeStyle = `rgba(236, 253, 255, ${alpha})`;
    ctx.lineWidth = 2 * (1 - progress) + 0.4;
    ctx.beginPath();
    ctx.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = `rgba(236, 253, 255, ${alpha * 0.45})`;
    ctx.beginPath();
    ctx.arc(ripple.x, ripple.y, radius * 0.58, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

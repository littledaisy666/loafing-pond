import type { DuckVisualState } from '../types/pool';

export function drawDuck(ctx: CanvasRenderingContext2D, duck: DuckVisualState) {
  ctx.save();
  ctx.translate(duck.x, duck.y + duck.bob);
  ctx.rotate(duck.angle);

  ctx.shadowColor = 'rgba(0, 88, 111, 0.22)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 6;

  ctx.fillStyle = '#ffd83d';
  ctx.beginPath();
  ctx.ellipse(0, 0, 34, 24, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(24, -16, 18, 16, 0.25, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#f7b51f';
  ctx.beginPath();
  ctx.ellipse(-10, 2, 17, 11, -0.25, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ff8a2a';
  ctx.beginPath();
  ctx.moveTo(39, -15);
  ctx.lineTo(58, -10);
  ctx.lineTo(39, -5);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#24303f';
  ctx.beginPath();
  ctx.arc(30, -20, 2.6, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

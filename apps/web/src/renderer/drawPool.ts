export function drawPool(ctx: CanvasRenderingContext2D, width: number, height: number) {
  const radius = Math.min(36, width * 0.05, height * 0.07);
  ctx.save();
  ctx.fillStyle = '#d7f3f3';
  roundRect(ctx, 0, 0, width, height, radius);
  ctx.fill();

  const edge = Math.max(14, Math.min(width, height) * 0.035);
  const innerX = edge;
  const innerY = edge;
  const innerW = width - edge * 2;
  const innerH = height - edge * 2;

  const tileSize = 28;
  ctx.strokeStyle = 'rgba(73, 141, 153, 0.12)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= width; x += tileSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y += tileSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  const waterGradient = ctx.createLinearGradient(0, innerY, innerW, innerH);
  waterGradient.addColorStop(0, '#73d4ee');
  waterGradient.addColorStop(0.55, '#42bde3');
  waterGradient.addColorStop(1, '#27a9d5');
  roundRect(ctx, innerX, innerY, innerW, innerH, radius * 0.72);
  ctx.fillStyle = waterGradient;
  ctx.fill();
  ctx.lineWidth = Math.max(5, edge * 0.28);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.stroke();
  ctx.restore();
}

export function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

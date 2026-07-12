export function drawWater(ctx: CanvasRenderingContext2D, width: number, height: number, time: number) {
  ctx.save();
  ctx.globalAlpha = 0.32;
  ctx.strokeStyle = 'rgba(239, 253, 255, 0.75)';
  ctx.lineWidth = 1.5;

  const spacing = 44;
  const amplitude = 7;
  const speed = time * 0.001;

  for (let y = 34; y < height - 34; y += spacing) {
    ctx.beginPath();
    for (let x = 28; x < width - 28; x += 12) {
      const waveY = y + Math.sin(x * 0.022 + speed + y * 0.013) * amplitude;
      if (x === 28) ctx.moveTo(x, waveY);
      else ctx.lineTo(x, waveY);
    }
    ctx.stroke();
  }

  ctx.globalAlpha = 0.2;
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 14; i += 1) {
    const x = ((time * 0.012 + i * 157) % (width + 120)) - 60;
    const y = 58 + ((i * 83) % Math.max(80, height - 116));
    ctx.beginPath();
    ctx.ellipse(x, y, 24 + (i % 3) * 9, 4, -0.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

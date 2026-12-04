// Shared drawing helpers for the social images (pfp.html, banner.html).
// Seeded so every render is identical.
function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

// The Singularity: jagged, glowing red rings around a dark eye, like the key art.
function drawVortex(ctx, cx, cy, R, seed = 7, alpha = 1) {
  const r = rng(seed);
  ctx.save();
  ctx.globalAlpha = alpha;
  const halo = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 1.25);
  halo.addColorStop(0, 'rgba(255,40,20,0.0)');
  halo.addColorStop(0.35, 'rgba(200,20,10,0.35)');
  halo.addColorStop(0.7, 'rgba(120,8,4,0.18)');
  halo.addColorStop(1, 'rgba(60,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(cx - R * 1.3, cy - R * 1.3, R * 2.6, R * 2.6);
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  // Inward spiral strands: smooth, thin, brightest close to the eye.
  const strands = 46;
  for (let i = 0; i < strands; i++) {
    const t = r();                                  // 0 = inner, 1 = outer
    const r0 = R * (0.22 + 0.8 * t);
    const start = r() * Math.PI * 2, len = Math.PI * (0.5 + r() * 1.3);
    const pull = R * (0.04 + 0.08 * r());           // how far the strand spirals in
    const ph = r() * 6.28, wob = R * 0.008 * r();
    const hot = Math.pow(1 - t, 1.4);
    const pts = [];
    for (let a = 0; a <= len; a += 0.012) {
      const k = a / len;
      const rad = r0 - pull * k + wob * Math.sin(a * 7 + ph);
      pts.push([cx + Math.cos(start + a) * rad, cy + Math.sin(start + a) * rad * 0.97, k]);
    }
    const passes = [
      [R * (0.022 + 0.02 * r()), `rgba(255,${30 + 40 * hot | 0},12,${0.10 + 0.22 * hot})`, R * 0.07],
      [R * (0.005 + 0.004 * r()), `rgba(255,${120 + 120 * hot | 0},${90 + 120 * hot | 0},${0.25 + 0.6 * hot})`, R * 0.02],
    ];
    for (const [w, col, blur] of passes) {
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.shadowColor = 'rgba(255,30,10,0.9)'; ctx.shadowBlur = blur;
      // Taper: draw in short pieces with fading alpha at both ends.
      for (let j = 1; j < pts.length; j += 6) {
        const seg = pts.slice(j - 1, j + 6);
        const k = seg[0][2], fade = Math.sin(Math.PI * Math.min(1, Math.max(0, k)));
        ctx.globalAlpha = alpha * fade;
        ctx.beginPath(); ctx.moveTo(seg[0][0], seg[0][1]);
        for (const q of seg) ctx.lineTo(q[0], q[1]);
        ctx.stroke();
      }
    }
  }
  ctx.globalAlpha = alpha;
  ctx.globalCompositeOperation = 'source-over';
  ctx.shadowBlur = 0;
  const eye = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.2);
  eye.addColorStop(0, 'rgba(0,0,0,0.95)');
  eye.addColorStop(0.7, 'rgba(10,0,0,0.75)');
  eye.addColorStop(1, 'rgba(10,0,0,0)');
  ctx.fillStyle = eye;
  ctx.beginPath(); ctx.arc(cx, cy, R * 0.2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// Drifting embers.
function drawEmbers(ctx, w, h, n, seed = 3, box = null) {
  const r = rng(seed);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    const x = box ? box[0] + r() * box[2] : r() * w;
    const y = box ? box[1] + r() * box[3] : r() * h;
    const s = 0.6 + Math.pow(r(), 3) * 3.2;
    const hue = 18 + r() * 22;
    ctx.fillStyle = `hsla(${hue},100%,${55 + r() * 20}%,${0.35 + r() * 0.6})`;
    ctx.shadowColor = `hsla(${hue},100%,55%,1)`;
    ctx.shadowBlur = s * 5;
    ctx.beginPath();
    ctx.ellipse(x, y, s, s * (1 + r() * 1.5), r() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function loadImage(src) {
  return new Promise((ok, bad) => { const i = new Image(); i.onload = () => ok(i); i.onerror = bad; i.src = src; });
}

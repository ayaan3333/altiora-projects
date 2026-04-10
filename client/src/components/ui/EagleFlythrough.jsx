import React, { useEffect, useRef, useCallback } from 'react';

/**
 * EagleFlythrough v5 — Golden Metallic 3D Soaring Eagle
 *
 * Inspired by the reference: a gleaming all-gold eagle viewed from below,
 * wings fully spread in soaring pose, with luminous amber glow, individual
 * finger feathers, and rich metallic sheen.
 *
 * - Soars from bottom-left → centre screen → exits top-right
 * - No claw marks
 * - Hidden via `visible` prop when user scrolls down
 * - Loops every ~10 seconds
 */

const ACTIVE_MS = 6000;
const PAUSE_MS  = 4500;

/* ─── helpers ─── */
const lerp    = (a, b, t) => a + (b - a) * t;
const clamp   = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const easeOut = t => 1 - (1 - t) ** 3;
const easeIn  = t => t * t * t;

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   GOLDEN METALLIC PALETTE
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
const G = {
  bright:   '#FFE566',   // hot highlight
  gold:     '#FFD700',   // base gold
  mid:      '#E8A800',   // mid shadow
  deep:     '#B87400',   // deeper shadow
  dark:     '#7A4200',   // underside dark
  tip:      '#5A3000',   // feather tip
  rimLight: '#FFF4A0',   // specular rim
};

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   DRAW A SINGLE PRIMARY FEATHER
   Root at (0,0). Feather extends along +X.
   `len`  = total length
   `maxW` = maximum half-width (at widest belly)
   `bend` = vertical bend from flap
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function drawFeather(ctx, len, maxW, bend, bright, mid, dark, tip) {
  /* Upper vane */
  const ug = ctx.createLinearGradient(0, 0, len, 0);
  ug.addColorStop(0.0, bright);
  ug.addColorStop(0.3, mid);
  ug.addColorStop(0.7, dark);
  ug.addColorStop(1.0, tip);
  ctx.fillStyle = ug;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(len * 0.3, -maxW * 0.7 + bend, len * 0.65, -maxW + bend, len, -maxW * 0.06 + bend);
  ctx.bezierCurveTo(len * 0.65, maxW * 0.15 + bend, len * 0.3, maxW * 0.35, 0, 0);
  ctx.closePath();
  ctx.fill();

  /* Lower vane (slightly narrower, darker) */
  const lg = ctx.createLinearGradient(0, 0, len, 0);
  lg.addColorStop(0.0, mid);
  lg.addColorStop(0.4, dark);
  lg.addColorStop(1.0, tip);
  ctx.fillStyle = lg;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(len * 0.3, maxW * 0.35 + bend, len * 0.65, maxW * 0.6 + bend, len, maxW * 0.06 + bend);
  ctx.bezierCurveTo(len * 0.65, -maxW * 0.05 + bend, len * 0.3, -maxW * 0.1, 0, 0);
  ctx.closePath();
  ctx.fill();

  /* Central rachis (glowing spine) */
  ctx.strokeStyle = G.bright;
  ctx.lineWidth   = 0.9;
  ctx.globalAlpha = Math.min(ctx.globalAlpha, 1) * 0.5;
  ctx.beginPath();
  ctx.moveTo(1, 0.5);
  ctx.bezierCurveTo(len * 0.4, maxW * 0.08 + bend, len * 0.75, maxW * 0.05 + bend, len - 2, 0.3 + bend);
  ctx.stroke();
  ctx.globalAlpha = Math.min(ctx.globalAlpha, 1) * 2; // restore (rough)
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   DRAW ONE WING
   Wings lie along ±Y from the body (body runs along X).
   `sign` = -1 (left/top wing as seen on screen) or +1 (right/bottom)
   `beat` = flap angle driving the tip height
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function drawWing(ctx, sign, beat) {
  ctx.save();
  ctx.scale(1, sign);
  /* Flap: tips rise when beat < 0, dip when beat > 0 */
  ctx.rotate(sign * beat * 0.45);

  /* ── Wing surface covert (solid triangular base) ── */
  const cg = ctx.createLinearGradient(10, 0, -8, 95);
  cg.addColorStop(0.0, G.mid);
  cg.addColorStop(0.35, G.gold);
  cg.addColorStop(0.70, G.deep);
  cg.addColorStop(1.0, G.dark);
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.moveTo(12, 0);                              // body leading root
  ctx.bezierCurveTo(18, 22, 20, 50, 14, 78);     // leading edge
  ctx.bezierCurveTo(8, 88, 0, 96, -6, 100);      // outer tip region
  ctx.bezierCurveTo(-16, 92, -20, 68, -18, 44);  // trailing edge
  ctx.bezierCurveTo(-16, 22, -8, 8, -10, 0);     // trailing root
  ctx.closePath();
  ctx.fill();

  /* ── Highlight band along leading edge ── */
  ctx.strokeStyle = G.bright;
  ctx.lineWidth   = 1.8;
  ctx.globalAlpha *= 0.55;
  ctx.beginPath();
  ctx.moveTo(12, 0);
  ctx.bezierCurveTo(18, 22, 20, 50, 14, 78);
  ctx.stroke();
  ctx.globalAlpha /= 0.55;

  /* ── Secondary feathers (inner wing, y: 4 → 58) ── */
  for (let i = 0; i < 9; i++) {
    const t    = i / 8;
    const ry   = lerp(4, 56, t);
    const rx   = lerp(8, 10, Math.sin(t * Math.PI));
    const fLen = lerp(28, 22, t);
    const fAng = -Math.PI / 2 + lerp(-0.08, 0.06, t);

    ctx.save();
    ctx.translate(rx, ry);
    ctx.rotate(fAng);

    const blend = lerp(0, 1, t);
    drawFeather(ctx, fLen, lerp(5.5, 3.5, t), 0,
      lerp  ? lerp(G.gold, G.mid, blend * 0.5) : G.gold,
      G.mid, G.deep, G.tip);
    ctx.restore();
  }

  /* ── Primary feathers (outer wing, y: 55 → 102) ── */
  const primCount = 13;
  for (let i = 0; i < primCount; i++) {
    const t    = i / (primCount - 1);
    const ry   = lerp(54, 100, t);
    const rx   = lerp(14, -4,  t);
    /* Fan angle: from nearly perpendicular to trailing-swept */
    const fAng = lerp(-0.16, 0.42, t) - Math.PI / 2;
    const fLen = lerp(55, 82, Math.sin(t * Math.PI * 0.9) + 0.15);
    const fWid = lerp(8.5, 5.0, t);
    /* Tip bend from flap */
    const tipBend = lerp(0, beat * 12, t);

    ctx.save();
    ctx.translate(rx, ry);
    ctx.rotate(fAng);

    /* Metallic shimmer: alternate slight brightness */
    const shimmer = (i % 2 === 0) ? 0.08 : 0;
    drawFeather(ctx, fLen, fWid, tipBend,
      shimmer > 0 ? G.bright : G.gold,
      G.mid, G.deep, G.tip);

    /* Specular highlight on outer feathers */
    if (t > 0.45) {
      ctx.strokeStyle = G.rimLight;
      ctx.lineWidth   = 0.6;
      ctx.globalAlpha *= 0.25;
      ctx.beginPath();
      ctx.moveTo(fLen * 0.25, -fWid * 0.4 + tipBend * 0.5);
      ctx.lineTo(fLen * 0.65, -fWid * 0.55 + tipBend * 0.7);
      ctx.stroke();
      ctx.globalAlpha /= 0.25;
    }

    ctx.restore();
  }

  /* ── Alula / bastard wing (small thumb feathers at wrist) ── */
  const alx = 15, aly = 42;
  for (let i = 0; i < 3; i++) {
    const ang = -Math.PI / 2 + lerp(-0.35, -0.15, i / 2);
    ctx.save();
    ctx.translate(alx, aly + i * 4);
    ctx.rotate(ang);
    drawFeather(ctx, 16, 3.5, 0, G.gold, G.mid, G.deep, G.tip);
    ctx.restore();
  }

  ctx.restore();
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   DRAW FULL GOLDEN EAGLE
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function drawEagle(ctx, x, y, scale, alpha, rotation, beat) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.scale(scale, scale);

  /* ── Ambient golden glow ── */
  const glow = ctx.createRadialGradient(0, 0, 8, 0, 0, 130);
  glow.addColorStop(0,   'rgba(255, 230, 80, 0.35)');
  glow.addColorStop(0.4, 'rgba(255, 180, 0, 0.18)');
  glow.addColorStop(1,   'rgba(255, 120, 0, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, 130, 0, Math.PI * 2);
  ctx.fill();

  /* ── Wings (drawn first, behind body) ── */
  drawWing(ctx, -1, beat);   // top/left wing on screen
  drawWing(ctx,  1, beat);   // bottom/right wing

  /* ── Body ── */
  const bg = ctx.createLinearGradient(-30, -9, 30, 9);
  bg.addColorStop(0,    G.dark);
  bg.addColorStop(0.25, G.deep);
  bg.addColorStop(0.55, G.gold);
  bg.addColorStop(0.80, G.mid);
  bg.addColorStop(1,    G.dark);
  ctx.fillStyle = bg;
  ctx.shadowColor = 'rgba(255,200,0,0.3)';
  ctx.shadowBlur  = 12;
  ctx.beginPath();
  ctx.ellipse(0, 0, 30, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  /* Body top highlight seam */
  const seam = ctx.createLinearGradient(-20, -6, 20, -2);
  seam.addColorStop(0, 'rgba(255,255,180,0)');
  seam.addColorStop(0.5, 'rgba(255,255,180,0.45)');
  seam.addColorStop(1, 'rgba(255,255,180,0)');
  ctx.fillStyle = seam;
  ctx.beginPath();
  ctx.ellipse(0, -4, 22, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  /* ── Tail fan (grouped individual feathers) ── */
  for (let i = 0; i < 10; i++) {
    const spread = lerp(-0.32, 0.32, i / 9);
    ctx.save();
    ctx.rotate(spread);
    drawFeather(ctx, 46, 5.5, 0, G.gold, G.mid, G.deep, G.tip);
    ctx.restore();
  }

  /* ── Neck ── */
  const ng = ctx.createLinearGradient(14, -5, 28, -14);
  ng.addColorStop(0, G.mid);
  ng.addColorStop(1, G.gold);
  ctx.fillStyle = ng;
  ctx.beginPath();
  ctx.ellipse(22, -5, 12, 8, -0.4, 0, Math.PI * 2);
  ctx.fill();

  /* ── Golden crown / nape (signature of golden eagle) ── */
  const crownG = ctx.createRadialGradient(24, -12, 1, 24, -12, 10);
  crownG.addColorStop(0, G.bright);
  crownG.addColorStop(0.6, G.gold);
  crownG.addColorStop(1, G.mid);
  ctx.fillStyle = crownG;
  ctx.shadowColor = 'rgba(255,240,80,0.6)';
  ctx.shadowBlur  = 10;
  ctx.beginPath();
  ctx.ellipse(24, -13, 9, 6, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  /* ── Head ── */
  const hg = ctx.createRadialGradient(25, -11, 2, 25, -11, 13);
  hg.addColorStop(0, G.bright);
  hg.addColorStop(0.4, G.gold);
  hg.addColorStop(0.8, G.mid);
  hg.addColorStop(1, G.dark);
  ctx.fillStyle = hg;
  ctx.beginPath();
  ctx.arc(25, -11, 12, 0, Math.PI * 2);
  ctx.fill();

  /* ── Beak (strongly hooked) ── */
  ctx.fillStyle = G.gold;
  ctx.beginPath();
  ctx.moveTo(34, -12);
  ctx.bezierCurveTo(44, -12, 50, -8, 46, -4);
  ctx.bezierCurveTo(42, -1, 37, -4, 34, -8);
  ctx.closePath();
  ctx.fill();
  /* Hook tip */
  ctx.fillStyle = G.mid;
  ctx.beginPath();
  ctx.moveTo(45, -6);
  ctx.bezierCurveTo(51, -5, 51, -1, 45, -1);
  ctx.bezierCurveTo(42, -1, 41, -3.5, 43, -5);
  ctx.closePath();
  ctx.fill();
  /* Cere */
  ctx.fillStyle = G.bright;
  ctx.beginPath();
  ctx.ellipse(34, -13, 4, 2.5, -0.2, 0, Math.PI * 2);
  ctx.fill();

  /* ── Eye ── */
  ctx.fillStyle = G.mid;
  ctx.beginPath(); ctx.arc(28, -13, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5A3000';
  ctx.beginPath(); ctx.arc(28, -13, 3.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#0A0500';
  ctx.beginPath(); ctx.arc(28.3, -13.4, 2.0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.beginPath(); ctx.arc(29.3, -14.3, 0.8, 0, Math.PI * 2); ctx.fill();
  /* Golden iris rim glow */
  ctx.strokeStyle = G.bright;
  ctx.lineWidth   = 0.7;
  ctx.globalAlpha *= 0.4;
  ctx.beginPath(); ctx.arc(28, -13, 4.2, 0, Math.PI * 2); ctx.stroke();
  ctx.globalAlpha /= 0.4;

  /* ── Supercilium (fierce dark brow) ── */
  ctx.strokeStyle = G.dark;
  ctx.lineWidth   = 3;
  ctx.lineCap     = 'round';
  ctx.beginPath();
  ctx.moveTo(22, -18);
  ctx.bezierCurveTo(26, -21, 32, -20, 36, -17);
  ctx.stroke();

  /* ── Body gloss highlight ── */
  ctx.fillStyle = 'rgba(255,255,200,0.12)';
  ctx.beginPath();
  ctx.ellipse(-5, -4, 16, 3.5, -0.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FLIGHT PATH
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function getEagleState(t, W, H) {
  const SX = -200, SY = H + 140;
  const MX = W * 0.50, MY = H * 0.32;
  const EX = W + 200,  EY = H * 0.06;

  /* Wing beat pattern:
     - Fast flaps on approach (gaining altitude)
     - Broad glide near apex (soaring)
     - Gentle flaps on exit */
  const isGlide = t > 0.42 && t < 0.68;
  const freq    = isGlide ? 1100 : 145;
  const amp     = isGlide ? 0.08 : 0.40;
  const beat    = Math.sin(Date.now() / freq) * amp;

  if (t <= 0.62) {
    const p   = easeOut(t / 0.62);
    /* Quadratic bezier through a control point above the straight line */
    const cx  = W * 0.18, cy = H * 0.62;
    const bx  = (1-p)*(1-p)*SX + 2*(1-p)*p*cx + p*p*MX;
    const by  = (1-p)*(1-p)*SY + 2*(1-p)*p*cy + p*p*MY;
    const dp  = Math.min(1, p + 0.03);
    const bx2 = (1-dp)*(1-dp)*SX + 2*(1-dp)*dp*cx + dp*dp*MX;
    const by2 = (1-dp)*(1-dp)*SY + 2*(1-dp)*dp*cy + dp*dp*MY;
    const rot = Math.atan2(by2 - by, bx2 - bx);
    const sc  = lerp(2.0, 1.2, easeOut(p));
    const al  = clamp(t / 0.055, 0, 1);
    return { x: bx, y: by, scale: sc, alpha: al, rot, beat };
  }

  const p   = easeIn((t - 0.62) / 0.38);
  const x   = lerp(MX, EX, p);
  const y   = lerp(MY, EY, p);
  const rot = Math.atan2(EY - MY, EX - MX);
  const sc  = lerp(1.2, 0.65, p);
  const al  = lerp(1, 0, clamp((p - 0.48) / 0.52, 0, 1));
  return { x, y, scale: sc, alpha: al, rot, beat };
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   COMPONENT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
const EagleFlythrough = ({ visible = true }) => {
  const canvasRef = useRef(null);
  const animId    = useRef(null);
  const startMs   = useRef(null);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const p = canvas.parentElement;
    if (canvas.width !== p.offsetWidth || canvas.height !== p.offsetHeight) {
      canvas.width  = p.offsetWidth;
      canvas.height = p.offsetHeight;
    }
  }, []);

  useEffect(() => {
    resize();
    window.addEventListener('resize', resize, { passive: true });
    return () => window.removeEventListener('resize', resize);
  }, [resize]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const tick = (now) => {
      if (!startMs.current) startMs.current = now;
      const W = canvas.width, H = canvas.height;
      const phase = (now - startMs.current) % (ACTIVE_MS + PAUSE_MS);
      const t     = clamp(phase / ACTIVE_MS, 0, 1);

      ctx.clearRect(0, 0, W, H);

      if (phase < ACTIVE_MS) {
        const { x, y, scale, alpha, rot, beat } = getEagleState(t, W, H);

        /* ── Motion blur: 5 semi-transparent ghost copies trailing ── */
        if (alpha > 0.25) {
          for (let g = 5; g >= 1; g--) {
            const pt  = clamp(t - g * 0.013, 0, 1);
            const gh  = getEagleState(pt, W, H);
            drawEagle(ctx, gh.x, gh.y, gh.scale, alpha * 0.04 * (6 - g), gh.rot, gh.beat);
          }
        }

        /* ── Main eagle ── */
        drawEagle(ctx, x, y, scale, alpha, rot, beat);

        /* ── Luminous speed trails (air current lines) ── */
        if (alpha > 0.35) {
          ctx.save();
          for (let i = 0; i < 7; i++) {
            const offPerp = (i - 3) * 22;
            const bright  = clamp(alpha * (0.06 + (i === 3 ? 0.04 : 0)), 0, 0.18);
            const nx = -Math.sin(rot), ny = Math.cos(rot);
            const len = 80 + (i % 3) * 20;
            ctx.strokeStyle = `rgba(255,215,60,${bright})`;
            ctx.lineWidth   = 0.5 + (i % 2) * 0.4;
            ctx.lineCap     = 'round';
            ctx.beginPath();
            ctx.moveTo(x + nx*offPerp - Math.cos(rot)*len, y + ny*offPerp - Math.sin(rot)*len);
            ctx.lineTo(x + nx*offPerp - Math.cos(rot)*22,  y + ny*offPerp - Math.sin(rot)*22);
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      animId.current = requestAnimationFrame(tick);
    };

    animId.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animId.current);
      startMs.current = null;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position:      'absolute',
        inset:         0,
        width:         '100%',
        height:        '100%',
        pointerEvents: 'none',
        zIndex:        25,
        opacity:       visible ? 1 : 0,
        transition:    'opacity 0.5s ease',
      }}
      aria-hidden
    />
  );
};

export default EagleFlythrough;

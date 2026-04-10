import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight } from 'lucide-react';
import EagleFlythrough from './EagleFlythrough';

/**
 * BuildingSequence
 * ─ 220vh total scroll (no lag)
 * ─ object-contain so the full building is always visible
 * ─ GPU-accelerated crossfades via will-change + translateZ
 * ─ 5 frames, tight crossfade windows
 */

/* ─── opacity for each frame given 0-100 progress ─── */
const calcOp = (p, enter, peak, exit) => {
  if (p < enter) return 0;
  if (p < peak)  return (p - enter) / (peak - enter);
  if (p <= exit) return 1 - (p - peak)  / (exit - peak);
  return 0;
};

const BuildingSequence = () => {
  const outerRef = useRef(null);
  const [pct, setPct]   = useState(0);   // 0-100
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  /* ── RAF-throttled scroll handler ── */
  const rafRef = useRef(null);
  const compute = useCallback(() => {
    const el = outerRef.current;
    if (!el) return;
    const rect  = el.getBoundingClientRect();
    const total = el.offsetHeight - window.innerHeight;
    if (total <= 0) return;
    const raw = Math.max(0, Math.min(1, -rect.top / total));
    setPct(Math.round(raw * 100));
  }, []);

  // Track mobile breakpoint
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        compute();
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', compute,  { passive: true });
    compute();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', compute);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [compute]);

  const progress = pct / 100;
  
  const TOTAL_FRAMES = 192;
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const activeFrameRef = useRef(0);

  // Helper: draw a frame — letterbox on desktop, cover on mobile
  const drawFrame = useCallback((img) => {
    const canvas = canvasRef.current;
    if (!canvas || !img || !img.complete || img.naturalHeight === 0) return;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const srcW = img.naturalWidth  || 1920;
    const srcH = img.naturalHeight || 1080;
    const srcRatio   = srcW / srcH;
    const canvasRatio = canvas.width / canvas.height;
    let drawW, drawH, drawX, drawY;
    const mobile = window.innerWidth < 768;
    if (mobile) {
      // COVER: fill canvas, crop excess (building stretches full screen)
      if (srcRatio > canvasRatio) {
        drawH = canvas.height;
        drawW = drawH * srcRatio;
        drawX = (canvas.width - drawW) / 2;
        drawY = 0;
      } else {
        drawW = canvas.width;
        drawH = drawW / srcRatio;
        drawX = 0;
        drawY = (canvas.height - drawH) / 2;
      }
    } else {
      // LETTERBOX / CONTAIN: full building always visible (laptop)
      if (srcRatio > canvasRatio) {
        drawW = canvas.width;
        drawH = canvas.width / srcRatio;
        drawX = 0;
        drawY = (canvas.height - drawH) / 2;
      } else {
        drawH = canvas.height;
        drawW = canvas.height * srcRatio;
        drawX = (canvas.width - drawW) / 2;
        drawY = 0;
      }
    }
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }, []);

  // Resize canvas to match the actual CSS display size × device pixel ratio (sharp on HiDPI)
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2); // cap at 2 for performance
    const rect = canvas.getBoundingClientRect();
    const w = Math.round(rect.width  * dpr);
    const h = Math.round(rect.height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width  = w;
      canvas.height = h;
      // Redraw current frame after resize
      const img = imagesRef.current[activeFrameRef.current];
      drawFrame(img);
    }
  }, [drawFrame]);

  // Listen for resize to keep canvas sharp
  useEffect(() => {
    window.addEventListener('resize', resizeCanvas, { passive: true });
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [resizeCanvas]);

  // Preload frames once on mount
  useEffect(() => {
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/building new/${String(i).padStart(5, '0')}.png`;
      img.onload = () => {
        // If this frame is the active one when it loads, draw immediately
        if (activeFrameRef.current === i - 1) {
          if (!canvasRef.current.width) resizeCanvas();
          drawFrame(img);
        }
      };
      imagesRef.current.push(img);
    }
    // Kick off initial size after first paint
    requestAnimationFrame(resizeCanvas);
  }, [drawFrame, resizeCanvas]);

  // Update canvas when pct (scroll percentage) changes
  useEffect(() => {
    if (!canvasRef.current || imagesRef.current.length === 0) return;
    const frameIndex = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.floor((pct / 100) * TOTAL_FRAMES))
    );
    activeFrameRef.current = frameIndex;
    drawFrame(imagesRef.current[frameIndex]);
  }, [pct, drawFrame]);

  const heroOp    = Math.max(0, 1 - progress * 3.5);
  const heroLift  = -progress * 55;

  const stage =
    pct < 18 ? 'Fully Assembled'       :
    pct < 38 ? 'Early Disassembly'     :
    pct < 58 ? 'Structural Breakdown'  :
    pct < 78 ? 'Advanced Disassembly'  :
               'Complete Exploded View';



  return (
    /* 220vh — comfortable scroll to see all 5 frames */
    <div ref={outerRef} style={{ height: '220vh', position: 'relative' }}>

      <div style={{
        position: 'sticky', top: 0,
        width: '100%', height: '100vh',
        overflow: 'hidden',
        /* Background image layer handled inside */
      }}>

        {/* ══ Background: construction tools photo ══ */}
        <img
          src="/hero-bg.png"
          alt=""
          aria-hidden
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: 'center',
            zIndex: 0, pointerEvents: 'none',
            transform: 'translateZ(0)', userSelect: 'none',
          }}
        />
        {/* Dark cobalt tint over bg photo — let bg show through */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
          background: 'linear-gradient(160deg, rgba(4,15,55,0.62) 0%, rgba(6,25,80,0.52) 50%, rgba(3,10,45,0.70) 100%)',
        }} />

        {/* ══ Building canvas — SCALE 2, centered ══ */}
        <div style={{
          position: 'absolute',
          /* top/bottom inset keeps image away from navbar and progress bar */
          top: 0, bottom: 0, left: 0, right: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          /* Laptop: 1.1 scale. Mobile: no extra scale needed (cover fills screen) */
          transform: `scale(${isMobile ? 1.0 + progress * 0.05 : 1.1 + progress * 0.12}) translateZ(0)`,
          willChange: 'transform',
        }}>
          <canvas
            ref={canvasRef}
            style={{
              position: 'absolute',
              top: 0, left: 0,
              width: '100%', height: '100%',
              display: 'block',
              pointerEvents: 'none',
              transform: 'translateZ(0)',
              willChange: 'transform',
            }}
          />
        </div>

        {/* ── Dark vignette over building ── */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 4, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 75% 70% at 50% 48%, transparent 35%, rgba(3,12,48,0.88) 100%)',
        }} />
        {/* left edge */}
        <div style={{
          position: 'absolute', top: 0, left: 0, bottom: 0, width: '14%',
          zIndex: 5, pointerEvents: 'none',
          background: 'linear-gradient(to right, rgba(4,14,52,0.95) 0%, rgba(4,14,52,0.5) 55%, transparent 100%)',
        }} />
        {/* right edge */}
        <div style={{
          position: 'absolute', top: 0, right: 0, bottom: 0, width: '14%',
          zIndex: 5, pointerEvents: 'none',
          background: 'linear-gradient(to left, rgba(4,14,52,0.95) 0%, rgba(4,14,52,0.5) 55%, transparent 100%)',
        }} />
        {/* top edge */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 140,
          zIndex: 5, pointerEvents: 'none',
          background: 'linear-gradient(to bottom, rgba(4,14,52,0.92) 0%, rgba(4,14,52,0) 100%)',
        }} />
        {/* bottom edge */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 110,
          zIndex: 5, pointerEvents: 'none',
          background: 'linear-gradient(to top, rgba(3,10,40,1) 0%, rgba(3,10,40,0) 100%)',
        }} />

        {/* ── Eagle flythrough overlay ── */}
        <EagleFlythrough visible={heroOp > 0.05} />

        {/* ── Hero text (z-index above all blends) ── */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 20,
          display: 'flex', alignItems: 'center', paddingTop: 72,
          opacity: heroOp,
          transform: `translateY(${heroLift}px) translateZ(0)`,
          willChange: 'opacity, transform',
          pointerEvents: heroOp < 0.05 ? 'none' : 'auto',
        }}>
          <div className="container-custom">
            <div style={{ maxWidth: 520 }}>
              {/* Badge */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                border: '1px solid rgba(255,215,0,0.3)',
                background: 'rgba(0,50,140,0.4)', backdropFilter: 'blur(12px)',
                borderRadius: 999, padding: '6px 16px', marginBottom: 18,
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%',
                  background: '#FFD700', animation: 'pulse 2s infinite' }} />
                <span style={{ fontSize: 10, fontWeight: 700,
                  letterSpacing: '0.16em', textTransform: 'uppercase', color: '#FFD700' }}>
                  J&K's Premier Engineering Firm
                </span>
              </div>

              <h1 className="hero-title" style={{ color: '#fff', marginBottom: 12, lineHeight: 1.05 }}>
                Building the{' '}
                <span style={{
                  background: 'linear-gradient(135deg,#FFD700,#FFA500)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                }}>Future</span>
              </h1>

              <p className="hero-subtitle" style={{
                color: 'rgba(190,210,255,0.78)', marginBottom: 28, maxWidth: 420,
              }}>
                ALTIORA PROJECTS LLP — world-class construction,
                engineering &amp; smart infrastructure across India.
              </p>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/contact" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  padding: '13px 26px',
                  background: 'linear-gradient(135deg,#FFD700,#FFA500)',
                  color: '#051126', borderRadius: 14, fontWeight: 800,
                  fontSize: 15, textDecoration: 'none',
                  boxShadow: '0 4px 20px rgba(255,215,0,0.35)', whiteSpace: 'nowrap',
                }}>
                  Get a Free Quote <ArrowRight size={16} />
                </Link>
                <Link to="/projects" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  padding: '13px 26px',
                  background: 'rgba(255,255,255,0.07)',
                  border: '1.5px solid rgba(255,255,255,0.2)',
                  backdropFilter: 'blur(10px)',
                  color: '#fff', borderRadius: 14, fontWeight: 600,
                  fontSize: 15, textDecoration: 'none', whiteSpace: 'nowrap',
                }}>
                  View Projects
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ── Stage label ── */}
        <div style={{
          position: 'absolute', top: 86, right: 24, zIndex: 30,
          textAlign: 'right', pointerEvents: 'none',
          opacity: Math.min(progress * 5, 1) * (pct > 5 ? 1 : 0),
          transition: 'opacity 0.3s',
        }}>
          <div style={{ fontSize: 9, fontFamily: 'monospace', letterSpacing: '0.2em',
            textTransform: 'uppercase', color: 'rgba(150,180,255,0.5)', marginBottom: 3 }}>
            Phase
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{stage}</div>
        </div>

        {/* ── Floor annotation labels ── */}
        <div style={{
          position: 'absolute', left: 22, top: '50%', transform: 'translateY(-50%)',
          zIndex: 30, pointerEvents: 'none',
          opacity: Math.min(progress * 5, 1) * Math.max(1 - (progress - 0.82) * 6, 0),
          display: 'flex', flexDirection: 'column', gap: 11,
        }}>
          {['Roof', 'L3', 'MEZ', 'GF', 'FDN'].map(label => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 14, height: 1, background: 'rgba(255,215,0,0.45)' }} />
              <span style={{ fontSize: 8, fontFamily: 'monospace',
                color: 'rgba(160,190,255,0.5)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* ── Progress bar ── */}
        <div style={{
          position: 'absolute', bottom: 18, left: 0, right: 0,
          zIndex: 30, padding: '0 20px', pointerEvents: 'none',
        }}>
          <div style={{ maxWidth: 280, margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between',
              fontSize: 8, fontFamily: 'monospace',
              color: 'rgba(150,180,255,0.45)', marginBottom: 6 }}>
              <span>ASSEMBLED</span>
              <span style={{ color: '#FFD700', fontWeight: 700 }}>{pct}%</span>
              <span>EXPLODED</span>
            </div>
            <div style={{ height: 1.5, background: 'rgba(255,255,255,0.08)',
              borderRadius: 999, overflow: 'hidden' }}>
              <div style={{
                height: '100%', width: `${pct}%`,
                background: 'linear-gradient(90deg,#0047AB,#FFD700)',
                borderRadius: 999,
                boxShadow: pct > 10 ? '0 0 6px rgba(255,215,0,0.5)' : 'none',
              }} />
            </div>
          </div>
        </div>

        {/* ── Scroll hint (only at start) ── */}
        {pct < 4 && (
          <div style={{
            position: 'absolute', bottom: 52, left: '50%',
            transform: 'translateX(-50%)', zIndex: 20,
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            pointerEvents: 'none',
          }}>
            <span style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'rgba(190,210,255,0.35)', fontWeight: 600 }}>
              Scroll to explore
            </span>
            <ArrowDown size={14} color="rgba(255,215,0,0.6)" style={{ animation: 'bounce 1s infinite' }} />
          </div>
        )}
      </div>
    </div>
  );
};

export default BuildingSequence;

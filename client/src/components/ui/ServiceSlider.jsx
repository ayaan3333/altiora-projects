import React, { useRef, useEffect, useState } from 'react';
import ServiceCard from './ServiceCard';

/**
 * Infinite horizontal drag-to-scroll slider.
 * – Auto-scrolls at 0.5px/frame
 * – Pauses on hover / pointer-down (dragging)
 * – Duplicates cards to create a seamless loop
 */
const ServiceSlider = ({ services }) => {
  const trackRef = useRef(null);
  const animRef = useRef(null);
  const posRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const startXRef = useRef(0);
  const startScrollRef = useRef(0);

  // Duplicate cards for infinite illusion
  const items = [...services, ...services, ...services];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const SPEED = 0.6; // px per frame

    const tick = () => {
      if (!isPaused && !isDragging) {
        posRef.current += SPEED;
        // Reset when we've scrolled exactly one "set" width
        const singleSetWidth = track.scrollWidth / 3;
        if (posRef.current >= singleSetWidth) {
          posRef.current = 0;
        }
        track.style.transform = `translateX(-${posRef.current}px)`;
      }
      animRef.current = requestAnimationFrame(tick);
    };

    animRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animRef.current);
  }, [isPaused, isDragging]);

  /* ── Drag handlers ── */
  const onPointerDown = (e) => {
    setIsDragging(true);
    startXRef.current = e.clientX;
    startScrollRef.current = posRef.current;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!isDragging) return;
    const delta = startXRef.current - e.clientX;
    posRef.current = Math.max(0, startScrollRef.current + delta);
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(-${posRef.current}px)`;
    }
  };

  const onPointerUp = () => setIsDragging(false);

  return (
    <div
      className="relative mt-14 overflow-hidden cursor-grab active:cursor-grabbing select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {/* Fade edge masks */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-altiora-navy to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-altiora-navy to-transparent z-10 pointer-events-none" />

      {/* Sliding track */}
      <div
        ref={trackRef}
        className="flex gap-6 pb-4 pl-6 will-change-transform"
        style={{ width: 'max-content' }}
      >
        {items.map((service, idx) => (
          <div key={idx} className="w-[300px] shrink-0">
            <ServiceCard {...service} delay={0} index={idx % services.length} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceSlider;

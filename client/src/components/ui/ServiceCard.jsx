import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

// Per-card color accent — cycles through cobalt, gold, teal
const ACCENTS = [
  { from: '#1e40af', to: '#3b82f6', glow: 'rgba(59,130,246,0.35)' },   // cobalt
  { from: '#b45309', to: '#f59e0b', glow: 'rgba(245,158,11,0.35)' },   // gold
  { from: '#0f766e', to: '#14b8a6', glow: 'rgba(20,184,166,0.35)' },   // teal
  { from: '#7c3aed', to: '#a78bfa', glow: 'rgba(167,139,250,0.35)' },  // violet
  { from: '#be185d', to: '#ec4899', glow: 'rgba(236,72,153,0.35)' },   // rose
  { from: '#065f46', to: '#34d399', glow: 'rgba(52,211,153,0.35)' },   // emerald
];

const ServiceCard = ({ title, description, icon: Icon, delay = 0, index = 0 }) => {
  const accent = ACCENTS[index % ACCENTS.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: delay * 0.06, ease: 'easeOut' }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="relative group flex flex-col h-full min-w-[280px] rounded-2xl overflow-hidden cursor-pointer select-none"
      style={{
        background: 'linear-gradient(145deg, #0f1729 0%, #0d1526 100%)',
        border: '1px solid rgba(255,255,255,0.06)',
        boxShadow: '0 2px 20px rgba(0,0,0,0.4)',
      }}
    >
      {/* ── Hover glow backdrop ── */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
        style={{
          boxShadow: `inset 0 0 60px 0px ${accent.glow}, 0 0 40px 0px ${accent.glow}`,
        }}
      />

      {/* ── Accent gradient left bar ── */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl transition-all duration-500 group-hover:w-[3px]"
        style={{
          background: `linear-gradient(to bottom, ${accent.from}, ${accent.to})`,
        }}
      />

      {/* ── Decorative oversized number ── */}
      <div
        className="absolute -right-4 -top-4 text-[7rem] font-black leading-none pointer-events-none select-none opacity-[0.04] group-hover:opacity-[0.09] transition-opacity duration-500"
        style={{ color: accent.to }}
      >
        {String(index + 1).padStart(2, '0')}
      </div>

      {/* ── Top accent gradient strip ── */}
      <div
        className="absolute inset-x-0 top-0 h-[1.5px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(to right, transparent, ${accent.to}, transparent)`,
        }}
      />

      {/* ── Content ── */}
      <div className="relative z-10 p-8 flex flex-col h-full">

        {/* Icon badge */}
        <div
          className="w-[52px] h-[52px] rounded-xl flex items-center justify-center mb-6 shrink-0 transition-all duration-500"
          style={{
            background: `linear-gradient(135deg, ${accent.from}22, ${accent.to}33)`,
            border: `1px solid ${accent.to}44`,
          }}
        >
          <Icon
            className="w-6 h-6 transition-colors duration-500"
            style={{ color: accent.to }}
          />
        </div>

        <h3 className="text-lg font-bold tracking-tight text-white mb-3 group-hover:text-white transition-colors duration-300 leading-snug">
          {title}
        </h3>
        <p className="text-slate-400 font-normal leading-relaxed mb-6 flex-grow text-sm">
          {description}
        </p>

        {/* CTA */}
        <div className="mt-auto pt-4 border-t border-white/[0.06]">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-300"
            style={{ color: accent.to }}
          >
            Learn More
            <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;

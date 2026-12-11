'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Globe, Megaphone, Smartphone, Sparkles } from 'lucide-react';

const pillPairs = [
  ['Android', 'AI Systems'],
  ['Full-Stack', 'Web Apps'],
];

const telemetryPills = [
  {
    label: 'Kotlin & Jetpack Compose',
    icon: Smartphone,
    positionClass: 'sm:top-6 sm:right-0 md:-right-4',
    duration: '3.2s',
    delay: '0s',
  },
  {
    label: 'Next.js & Supabase',
    icon: Globe,
    positionClass: 'sm:top-1/2 sm:-translate-y-8 sm:left-0 md:-left-4',
    duration: '3.8s',
    delay: '0.4s',
  },
  {
    label: 'AI Agents & LLMs',
    icon: Sparkles,
    positionClass: 'sm:top-1/2 sm:translate-y-5 sm:right-2 md:-right-2',
    duration: '4.1s',
    delay: '0.8s',
  },
  {
    label: 'SEO & Meta Ads',
    icon: Megaphone,
    positionClass: 'sm:bottom-10 sm:left-3 md:left-0',
    duration: '4.5s',
    delay: '0.2s',
  },
];

export default function HeroSection() {
  const [pairIndex, setPairIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPairIndex((prev) => (prev + 1) % pillPairs.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const [leftWord, rightWord] = pillPairs[pairIndex];

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden font-jakarta flex flex-col justify-between pt-20 sm:pt-24 pb-12"
      style={{ backgroundColor: '#1A1446' }}
    >
      {/* Full-bleed Smooth Radial / Mesh Gradient Canvas */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: [
            'radial-gradient(circle at 0% 0%, #1A1446 0%, rgba(26, 20, 70, 0) 48%)',
            'radial-gradient(circle at 100% 0%, #231955 0%, rgba(35, 25, 85, 0) 48%)',
            'radial-gradient(ellipse 72% 58% at 50% 48%, rgba(167, 243, 208, 0.92) 0%, rgba(110, 231, 183, 0.58) 42%, rgba(56, 189, 248, 0.28) 68%, rgba(26, 20, 70, 0) 92%)',
            'radial-gradient(ellipse 85% 68% at 50% 66%, rgba(110, 231, 183, 0.95) 0%, rgba(74, 222, 128, 0.8) 28%, rgba(56, 189, 248, 0.65) 54%, rgba(35, 25, 85, 0.85) 80%, #1A1446 100%)',
          ].join(', '),
        }}
      />

      {/* Ultra-soft diffuse mesh glow orbs to eliminate banding */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#231955]/70 blur-[110px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[min(92vw,760px)] h-[460px] rounded-full bg-[#6EE7B7]/55 blur-[120px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/3 w-[min(85vw,620px)] h-[360px] rounded-full bg-[#38BDF8]/40 blur-[120px] pointer-events-none"
      />

      {/* Subtle bottom transition into the lower light-mint/slate sections */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent via-[#F0FDF4]/55 to-[#F8FAFC] pointer-events-none"
      />

      {/* Centerpiece Hero Copy */}
      <div className="relative z-10 pt-10 sm:pt-14 pb-4 sm:pb-8 text-center max-w-3xl mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-4xl md:text-6xl font-semibold tracking-tight text-[#0F172A] leading-[1.15]"
        >
          <span className="block">Building Intelligent</span>
          <span className="mt-2.5 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            <span className="inline-flex items-center justify-center px-4 py-1 mx-1 rounded-2xl bg-white/35 backdrop-blur-md border border-white/50 shadow-sm overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={leftWord}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="inline-block whitespace-nowrap"
                >
                  {leftWord}
                </motion.span>
              </AnimatePresence>
            </span>

            <span className="inline-flex items-center justify-center px-4 py-1 mx-1 rounded-2xl bg-white/35 backdrop-blur-md border border-white/50 shadow-sm overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={rightWord}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="inline-block whitespace-nowrap"
                >
                  {rightWord}
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="mt-5 text-base md:text-lg text-slate-800/90 max-w-xl mx-auto font-normal leading-relaxed"
        >
          I&apos;m Aryan Jadhav — a Software Developer, Android Kotlin Builder &amp; Digital Marketer
          crafting native apps, Next.js platforms, and growth systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="mt-7"
        >
          <button
            type="button"
            onClick={scrollToProjects}
            className="bg-[#0B0F19] text-white px-6 py-3 rounded-full text-sm font-medium inline-flex items-center gap-2 shadow-md hover:scale-[1.02] active:scale-[0.99] transition-transform"
          >
            <span>Launch Project Hub</span>
            <ArrowRight size={16} />
          </button>
        </motion.div>
      </div>

      {/* Bottom Visual Focal Point & Floating Telemetry Pills */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
        className="relative z-10 mt-6 sm:mt-8 mx-auto w-full max-w-lg px-4 flex flex-col sm:flex-row justify-center items-center sm:items-end"
      >
        {/* Portrait Frame */}
        <div className="relative w-64 sm:w-72 md:w-80 h-72 sm:h-80 md:h-[340px] flex items-end justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-x-4 bottom-4 top-8 rounded-full bg-white/30 blur-2xl pointer-events-none"
          />

          <div
            className="relative w-full h-full rounded-t-[2.5rem] overflow-hidden border-t border-x border-white/50 bg-white/15 backdrop-blur-[2px] shadow-2xl"
            style={{
              maskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)',
            }}
          >
            <img
              src="https://mtsvqzvisqfzlvbixepa.supabase.co/storage/v1/object/public/reels-videos/20260429_090420.jpg.jpeg"
              alt="Aryan Jadhav portrait"
              className="w-full h-full object-cover object-top"
            />

            {/* Subtle Halftone Dot-Matrix Grid Overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 mix-blend-overlay opacity-35 pointer-events-none"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(15, 23, 42, 0.85) 1.3px, transparent 1.3px)',
                backgroundSize: '8px 8px',
                maskImage:
                  'radial-gradient(circle at 50% 62%, black 22%, transparent 74%)',
                WebkitMaskImage:
                  'radial-gradient(circle at 50% 62%, black 22%, transparent 74%)',
              }}
            />
          </div>
        </div>

        {/* 4 Floating Glassmorphic Status Pills */}
        <div className="mt-5 w-full flex flex-wrap items-center justify-center gap-2.5 sm:mt-0 sm:w-auto sm:block">
          {telemetryPills.map((pill) => {
            const Icon = pill.icon;
            return (
              <div
                key={pill.label}
                style={{
                  animationDuration: pill.duration,
                  animationDelay: pill.delay,
                }}
                className={`animate-float sm:absolute ${pill.positionClass} z-20 bg-white/75 backdrop-blur-md border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-full px-3 sm:px-3.5 py-1.5 flex items-center gap-2 text-xs md:text-sm font-medium text-slate-900 whitespace-nowrap`}
              >
                <span className="w-5 h-5 rounded-full bg-[#0B0F19] text-white flex items-center justify-center shrink-0">
                  <Icon size={11} strokeWidth={2.2} />
                </span>
                <span>{pill.label}</span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

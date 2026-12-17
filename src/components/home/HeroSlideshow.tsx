'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

export interface HeroSlide {
  src: string;
  alt: string;
  division: string;
  caption: string;
}

const SLIDES: HeroSlide[] = [
  {
    src: '/images/hero-corporate.jpg',
    alt: 'Consultants and research professionals collaborating at ADVAIT',
    division: 'Research & Business Consulting',
    caption: 'Primary market intelligence, feasibility studies, and institutional advisory.',
  },
  {
    src: '/images/training-workshop.jpg',
    alt: 'Professional skill development classroom and workshop session',
    division: 'Education & Skill Development',
    caption: 'Structured cohorts across BFSI, IT, digital productivity, and workplace readiness.',
  },
  {
    src: '/images/about-research.jpg',
    alt: 'Analysts reviewing regional survey reports and workforce data',
    division: 'Workforce & Employer Solutions',
    caption: 'Connecting screened regional talent with verified employer requirements.',
  },
  {
    src: '/images/community-project.jpg',
    alt: 'Field coordinators planning community and district development initiatives',
    division: 'Field Implementation & CSR Support',
    caption: 'District and block-level coordination with transparent documentation and MIS.',
  },
];

export function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const current = SLIDES[index];

  return (
    <div
      className="relative border border-[#E2E8F0] rounded-[6px] overflow-hidden bg-[#10243A]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Image Viewport */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        {SLIDES.map((slide, idx) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-500 ${
              idx === index ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={idx === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Architectural Caption & Controls Bar */}
      <div className="bg-[#10243A] text-white px-5 py-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="min-w-0 space-y-0.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#087E8B]">
            {current.division}
          </p>
          <p className="text-xs sm:text-[13px] text-white/85 truncate">{current.caption}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-[11px] text-white/60 mr-1">
            {String(index + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
            onClick={() => setPaused((p) => !p)}
            className="p-1.5 border border-white/20 rounded-[4px] text-white/80 hover:text-white hover:border-white/40 transition-colors"
          >
            {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
            className="p-1.5 border border-white/20 rounded-[4px] text-white/80 hover:text-white hover:border-white/40 transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => setIndex((prev) => (prev + 1) % SLIDES.length)}
            className="p-1.5 border border-white/20 rounded-[4px] text-white/80 hover:text-white hover:border-white/40 transition-colors"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Thin Progress Bar Indicators */}
      <div className="grid grid-cols-4 bg-[#0B1929]">
        {SLIDES.map((slide, idx) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Go to slide ${idx + 1}: ${slide.division}`}
            onClick={() => setIndex(idx)}
            className={`h-1 transition-colors ${
              idx === index ? 'bg-[#087E8B]' : 'bg-white/15 hover:bg-white/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

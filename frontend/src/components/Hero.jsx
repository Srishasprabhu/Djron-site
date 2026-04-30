import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import WireTorus from './WireTorus';
import { heroData } from '../mock';

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden">
      {/* corner meta */}
      <div className="absolute top-6 left-6 md:top-10 md:left-10 mono text-[11px] text-white/55 z-30">
        {heroData.coords}
      </div>
      <div className="absolute top-6 right-6 md:top-10 md:right-48 mono text-[11px] text-white/55 z-30 hidden sm:flex items-center gap-3">
        <span className="pulse-dot" />
        {heroData.status}
      </div>
      <div className="absolute top-20 left-1/2 -translate-x-1/2 mono text-[11px] text-white/55 z-30 hidden md:block whitespace-nowrap">
        {heroData.location}
      </div>

      {/* vertical side labels */}
      <div className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-30 hidden md:block">
        <span className="vertical-tb mono text-[10px] text-white/40">
          {heroData.genresLeft}
        </span>
      </div>
      <div className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-30 hidden md:block">
        <span className="vertical-tb mono text-[10px] text-white/40" style={{ writingMode: 'vertical-rl' }}>
          {heroData.genresRight}
        </span>
      </div>

      {/* 3D torus behind text */}
      <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
        <div className="w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] translate-x-[8vw] translate-y-[2vw]">
          <WireTorus />
        </div>
      </div>

      {/* massive title */}
      <div className="relative z-20 pt-32 md:pt-40 pb-10 px-6 md:px-10 max-w-[1600px] mx-auto">
        <h1 className="dj-massive fade-up">
          <span className="block">DJ<span className="dj-slash">/</span></span>
          <span className="block">RON</span>
        </h1>

        {/* bio + cta row */}
        <div className="mt-10 md:mt-20 grid md:grid-cols-2 gap-10 md:gap-20 items-end">
          <p className="mono text-[14px] md:text-[15px] leading-relaxed text-white/75 max-w-md">
            {heroData.bio}
          </p>
          <div className="flex flex-wrap gap-4 md:justify-end">
            <a href="#archive" className="btn-lime">
              VIEW ARCHIVE <ArrowRight size={16} />
            </a>
            <a href="#mixes" className="btn-ghost">
              <Play size={14} fill="currentColor" /> LISTEN TO MIXES <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* scroll hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 mono text-[10px] text-white/40 tracking-[0.3em] animate-bounce">
        SCROLL ↓
      </div>
    </section>
  );
}

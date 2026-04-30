import React from 'react';
import { aboutStats } from '../mock';

export default function About() {
  return (
    <section id="about" className="relative z-20 bg-[#0a0a0b] py-24 md:py-32 px-6 md:px-10 border-t border-white/5">
      <div className="max-w-[1600px] mx-auto">
        <div className="mono text-[11px] text-[#CDFF1A] tracking-[0.3em] mb-6 flex items-center gap-3">
          <span className="inline-block w-0 h-0 border-l-[6px] border-l-[#CDFF1A] border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent" />
          02 &nbsp; / &nbsp; ABOUT
        </div>
        <h2 className="display text-5xl md:text-7xl lg:text-8xl leading-[0.88] mb-10">
          THE <span className="text-[#CDFF1A]">SIGNAL</span>
          <br />ON THE FLOOR.
        </h2>
        <div className="grid md:grid-cols-12 gap-10 mb-16">
          <p className="md:col-span-7 mono text-[15px] md:text-[16px] leading-[1.9] text-white/80">
            Rohan Sanil — known on decks as DJ RON — has been cutting his teeth on India's west‑coast circuit since 2013. What started as bedroom mixes in Manipal has matured into a decade‑plus of set work across clubs, rooftops, beach shacks and warehouse floors through Karnataka, Goa and beyond.
          </p>
          <p className="md:col-span-5 mono text-[13px] leading-[1.8] text-white/55">
            Sets pull from techno's cold architecture, melodic house's slow ignition, and afro's polyrhythmic heat — sequenced to the exact room he is reading. Off the decks, Ron engineers live sound and produces original cuts from a home studio in Mangalore.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-white/10">
          {aboutStats.map((s, i) => (
            <div
              key={s.label}
              className={`py-8 md:py-12 px-4 md:px-6 ${i < 3 ? 'md:border-r border-white/10' : ''} ${i < 2 ? 'border-b md:border-b-0' : ''} border-white/10`}
            >
              <div className="display text-white text-5xl md:text-7xl leading-none">{s.value}</div>
              <div className="mono text-[10px] text-white/45 tracking-[0.28em] mt-3">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

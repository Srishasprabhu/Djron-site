import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { archiveShows, socials } from '../mock';

export default function Archive() {
  return (
    <section id="archive" className="relative z-20 bg-[#0a0a0b] py-24 md:py-32 px-6 md:px-10 border-t border-white/5">
      <div className="max-w-[1600px] mx-auto">
        <div className="mono text-[11px] text-[#CDFF1A] tracking-[0.3em] mb-6 flex items-center gap-3">
          <span className="inline-block w-0 h-0 border-l-[6px] border-l-[#CDFF1A] border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent" />
          03 &nbsp; / &nbsp; ARCHIVE
        </div>
        <h2 className="display text-5xl md:text-7xl lg:text-8xl leading-[0.88] mb-6">
          PAST<br /><span className="text-[#CDFF1A]">SHOWS.</span>
        </h2>
        <p className="mono text-[13px] text-white/55 max-w-xl mb-14">
          A handful of moments from the residency circuit. Hover for caption.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {archiveShows.map((ev) => (
            <div
              key={ev.id}
              className="group relative overflow-hidden aspect-[16/10] cursor-pointer border border-white/5"
            >
              <img
                src={ev.image}
                alt={ev.title}
                className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.04] transition-all duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40" />
              <div className="absolute top-5 left-6 right-6 flex items-center justify-between mono text-[11px] tracking-[0.2em] text-[#CDFF1A]">
                <span>{ev.date}</span>
                <span className="text-white/70">{ev.tag}</span>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="display text-white text-2xl md:text-4xl leading-tight mb-1">
                  {ev.title}
                </div>
                <div className="mono text-[11px] tracking-[0.22em] text-white/70">{ev.venue}</div>
              </div>
            </div>
          ))}
        </div>

        <a
          href={socials.instagram}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-flex items-center gap-3 mono text-[13px] tracking-[0.25em] text-white/60 hover:text-[#CDFF1A]"
        >
          ☆ FULL ARCHIVE ON <span className="text-white group-hover:text-[#CDFF1A]">INSTAGRAM</span> <ArrowUpRight size={14} />
        </a>
      </div>
    </section>
  );
}

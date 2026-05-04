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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {archiveShows.map((ev) => (
            <div
              key={ev.id}
              className={`group relative overflow-hidden aspect-[3/4] cursor-pointer border border-white/5 ${
                ev.blend ? 'bg-[#1c1c20]' : 'bg-[#0a0a0b]'
              }`}
              style={{ isolation: 'isolate' }}
            >
              {/* radial lime glow backdrop */}
              <div
                className="absolute inset-0 opacity-60 group-hover:opacity-100 transition-opacity duration-700"
                style={{
                  background:
                    'radial-gradient(60% 70% at 50% 55%, rgba(205,255,26,0.18) 0%, rgba(205,255,26,0.05) 35%, transparent 70%)',
                }}
              />
              {/* portrait */}
              <img
                src={ev.image}
                alt={ev.title}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-[1.04] ${
                  ev.blend ? 'mix-blend-multiply' : ''
                }`}
                style={
                  ev.blend
                    ? { filter: 'brightness(2.2) contrast(1.1)', objectPosition: 'center 30%' }
                    : {}
                }
                loading="lazy"
              />
              {/* darken edges + bottom for legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/60" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/0 group-hover:ring-[#CDFF1A]/40 transition" />

              {/* top meta */}
              <div className="absolute top-5 left-6 right-6 flex items-center justify-between mono text-[11px] tracking-[0.2em] text-[#CDFF1A] z-10">
                <span>{ev.date}</span>
                <span className="text-white/70 hidden sm:inline">{ev.tag}</span>
              </div>
              {/* bottom title */}
              <div className="absolute bottom-6 left-6 right-6 z-10">
                <div className="display text-white text-2xl md:text-3xl leading-tight mb-1">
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
          ☆ FULL ARCHIVE ON <span className="text-white">INSTAGRAM</span> <ArrowUpRight size={14} />
        </a>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { Play, Pause, ArrowUpRight } from 'lucide-react';
import { mixes, socials } from '../mock';

function ScPlayer({ url }) {
  const src = `https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&color=%23cdff1a&auto_play=true&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false`;
  return (
    <iframe
      title="SoundCloud player"
      width="100%"
      height="166"
      scrolling="no"
      frameBorder="no"
      allow="autoplay"
      src={src}
    />
  );
}

export default function Mixes() {
  const [active, setActive] = useState(mixes[0].id);
  const current = mixes.find((m) => m.id === active) || mixes[0];

  return (
    <section id="mixes" className="relative z-20 bg-[#0a0a0b] py-24 md:py-32 px-6 md:px-10 border-t border-white/5">
      <div className="max-w-[1600px] mx-auto">
        <div className="mono text-[11px] text-[#CDFF1A] tracking-[0.3em] mb-6 flex items-center gap-3">
          <span className="inline-block w-0 h-0 border-l-[6px] border-l-[#CDFF1A] border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent" />
          04 &nbsp; / &nbsp; RECORDINGS
        </div>
        <h2 className="display text-5xl md:text-7xl lg:text-8xl leading-[0.88] mb-6">
          MIXES &amp;<br /><span className="ticker-outline" style={{ WebkitTextStroke: '1.5px #ffffff55', color: 'transparent' }}>SETS.</span>
        </h2>
        <p className="mono text-[14px] text-white/65 max-w-xl mb-10">
          Streaming live from<br />
          <a href={socials.soundcloud} target="_blank" rel="noreferrer" className="text-[#CDFF1A] hover:underline inline-flex items-center gap-2">
            soundcloud.com/djron_official <ArrowUpRight size={14} />
          </a>
        </p>

        <div className="flex flex-col gap-4">
          {mixes.map((m) => {
            const isActive = m.id === active;
            return (
              <div
                key={m.id}
                className={`border transition-colors ${
                  isActive ? 'border-[#CDFF1A]' : 'border-white/10 hover:border-white/30'
                }`}
              >
                <div
                  className="grid grid-cols-[50px_1fr_auto] md:grid-cols-[80px_1fr_120px_72px] gap-4 md:gap-6 items-center px-5 md:px-8 py-5 cursor-pointer"
                  onClick={() => setActive(m.id)}
                >
                  <div className={`mono text-[13px] tracking-[0.2em] ${isActive ? 'text-[#CDFF1A]' : 'text-white/45'}`}>
                    #{m.id}
                  </div>
                  <div>
                    <div className={`display text-lg md:text-2xl leading-tight ${isActive ? 'text-[#CDFF1A]' : 'text-white'}`}>
                      {m.title}
                    </div>
                    <div className="mono text-[10px] md:text-[11px] text-white/45 tracking-[0.22em] mt-1">
                      {m.tags}
                    </div>
                  </div>
                  <div className="hidden md:block mono text-[11px] text-white/40 tracking-[0.2em] text-right">
                    {m.duration}
                  </div>
                  <div
                    className={`w-12 h-12 md:w-[72px] md:h-[44px] flex items-center justify-center border ${
                      isActive ? 'bg-[#CDFF1A] border-[#CDFF1A] text-[#0a0a0b]' : 'border-white/30 text-white'
                    } transition-colors`}
                  >
                    {isActive ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
                  </div>
                </div>
                {isActive && (
                  <div className="px-5 md:px-8 pb-6">
                    <ScPlayer url={current.scUrl} />
                    <div className="flex items-center justify-between mt-3">
                      <span className="mono text-[10px] tracking-[0.28em] text-white/45">
                        HOSTED ON SOUNDCLOUD
                      </span>
                      <a
                        href={current.scUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mono text-[11px] tracking-[0.25em] text-white/70 hover:text-[#CDFF1A] inline-flex items-center gap-2"
                      >
                        OPEN IN SOUNDCLOUD <ArrowUpRight size={12} />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

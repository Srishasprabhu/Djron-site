import React from 'react';
import { testimonials } from '../mock';

export default function Words() {
  return (
    <section id="words" className="relative z-20 bg-[#0a0a0b] py-24 md:py-32 px-6 md:px-10 border-t border-white/5">
      <div className="max-w-[1600px] mx-auto">
        <div className="mono text-[11px] text-[#CDFF1A] tracking-[0.3em] mb-10 flex items-center gap-3">
          <span className="inline-block w-0 h-0 border-l-[6px] border-l-[#CDFF1A] border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent" />
          05 &nbsp; / &nbsp; WORD ON THE STREET
        </div>

        <div className="border-t border-white/10">
          {testimonials.map((t, i) => (
            <div key={i} className="py-10 md:py-14 border-b border-white/10">
              <div className="display text-white text-2xl md:text-4xl leading-[1.25] max-w-4xl">
                <span className="text-[#CDFF1A]">“</span>
                {t.quote}
                <span className="text-[#CDFF1A]">”</span>
              </div>
              <div className="mono text-[11px] text-white/45 tracking-[0.25em] mt-6">
                — {t.who}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

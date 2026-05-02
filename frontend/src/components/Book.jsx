import React from 'react';
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import { bookMeta, socials } from '../mock';

export default function Book() {
  return (
    <section id="book" className="relative z-20 bg-[#0a0a0b] py-24 md:py-32 px-6 md:px-10 border-t border-white/5">
      <div className="max-w-[1600px] mx-auto">
        <div className="mono text-[11px] text-[#CDFF1A] tracking-[0.3em] mb-6 flex items-center gap-3">
          <span className="inline-block w-0 h-0 border-l-[6px] border-l-[#CDFF1A] border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent" />
          06 &nbsp; / &nbsp; BOOK
        </div>

        <h2 className="display text-5xl md:text-7xl lg:text-8xl leading-[0.88] mb-10">
          HIRE <span className="text-[#CDFF1A]">/</span>RON<br />
          <span className="text-white/25">FOR YOUR<br />NIGHT.</span>
        </h2>

        <p className="mono text-[14px] md:text-[15px] text-white/75 leading-[1.9] max-w-2xl mb-10">
          Clubs, college fests, private events, brand activations. Available across South India, Goa and select international dates. Send a brief with date, venue, capacity and budget — typical reply within 24 hours.
        </p>

        <div className="flex flex-col gap-3 max-w-3xl">
          <a
            href={`mailto:${socials.email}`}
            className="btn-lime justify-between text-[13px] md:text-[14px]"
          >
            <span className="tracking-[0.22em]">{socials.email.toUpperCase()}</span>
            <ArrowRight size={18} />
          </a>
          <a
            href={`tel:${socials.phone}`}
            className="btn-ghost justify-between text-[13px] md:text-[14px] group"
          >
            <span className="flex items-center gap-3 tracking-[0.22em]">
              <Phone size={14} className="text-[#CDFF1A]" />
              CALL / WHATSAPP &nbsp;·&nbsp; {socials.phoneDisplay}
            </span>
            <ArrowRight size={18} />
          </a>
          <a
            href={socials.instagram}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost justify-between text-[13px] md:text-[14px]"
          >
            <span className="tracking-[0.22em]">DM ON INSTAGRAM</span>
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 border-t border-white/10 max-w-4xl">
          {bookMeta.map((m, i) => (
            <div
              key={m.label}
              className={`py-8 px-5 ${i < 3 ? 'md:border-r border-white/10' : ''} ${i < 2 ? 'border-b md:border-b-0' : ''} border-white/10`}
            >
              <div className="mono text-[10px] text-white/40 tracking-[0.28em] mb-2">{m.label}</div>
              <div className="display text-white text-xl md:text-2xl leading-tight">{m.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

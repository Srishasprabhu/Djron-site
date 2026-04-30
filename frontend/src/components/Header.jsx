import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { socials } from '../mock';

const links = [
  { label: 'ABOUT', href: '#about' },
  { label: 'ARCHIVE', href: '#archive' },
  { label: 'MIXES', href: '#mixes' },
  { label: 'WORDS', href: '#words' },
  { label: 'BOOK', href: '#book' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled || open ? 'bg-[#0a0a0b]/90 backdrop-blur-md border-b border-white/5' : ''
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
          <a href="#top" className="flex flex-col leading-none">
            <span className="display text-white text-2xl md:text-3xl">
              DJ<span className="text-[#CDFF1A]">/</span>RON
            </span>
            <span className="mono text-[10px] md:text-[11px] text-white/55 mt-1 tracking-[0.22em] hidden md:inline">
              DJ &nbsp;·&nbsp; SOUND ENGINEER &nbsp;·&nbsp; PRODUCER
            </span>
          </a>

          <button
            onClick={() => setOpen((o) => !o)}
            className="mono text-[13px] tracking-[0.28em] text-white border border-white/25 hover:border-[#CDFF1A] hover:text-[#CDFF1A] px-5 py-3 transition-colors"
            aria-label="Toggle menu"
          >
            {open ? 'CLOSE' : 'MENU'}
          </button>
        </div>
      </header>

      {/* Menu overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#0a0a0b] transition-opacity duration-500 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="relative h-full w-full flex flex-col justify-center px-8 md:px-20 pt-24">
          <div className="mono text-[11px] text-[#CDFF1A] tracking-[0.3em] mb-8">— NAVIGATE</div>
          <nav className="flex flex-col gap-3 md:gap-5">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="group flex items-baseline gap-6 text-white hover:text-[#CDFF1A] transition-colors"
              >
                <span className="mono text-[11px] text-white/40 group-hover:text-[#CDFF1A] w-10">
                  0{i + 1}
                </span>
                <span className="display text-4xl md:text-7xl lg:text-8xl leading-none">
                  {l.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-white/10 pt-8">
            <a href={`mailto:${socials.email}`} className="mono text-[12px] tracking-[0.2em] text-white/70 hover:text-[#CDFF1A]">
              <div className="text-[10px] text-white/40 mb-1">EMAIL</div>
              {socials.email.toUpperCase()}
            </a>
            <a href={socials.instagram} target="_blank" rel="noreferrer" className="mono text-[12px] tracking-[0.2em] text-white/70 hover:text-[#CDFF1A]">
              <div className="text-[10px] text-white/40 mb-1">INSTAGRAM</div>
              @DJRON_OFFICIAL ↗
            </a>
            <a href={socials.soundcloud} target="_blank" rel="noreferrer" className="mono text-[12px] tracking-[0.2em] text-white/70 hover:text-[#CDFF1A]">
              <div className="text-[10px] text-white/40 mb-1">SOUNDCLOUD</div>
              /DJRON_OFFICIAL ↗
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

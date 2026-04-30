import React, { useState, useEffect } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-[#0a0a0b]/85 backdrop-blur-md border-b border-white/5' : ''
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
        <a href="#top" className="flex flex-col leading-none">
          <span className="display text-white text-2xl md:text-3xl tracking-tight">
            DJ<span className="text-[#CDFF1A]">/</span>RON
          </span>
          <span className="mono text-[10px] md:text-[11px] text-white/55 mt-1 tracking-[0.22em]">
            DJ &nbsp;·&nbsp; SOUND ENGINEER &nbsp;·&nbsp; PRODUCER
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          <a href="#about" className="nav-link">ABOUT</a>
          <a href="#archive" className="nav-link">ARCHIVE</a>
          <a href="#mixes" className="nav-link">MIXES</a>
          <a href="#book" className="nav-link">BOOK</a>
        </nav>

        <a
          href="#book"
          className="btn-lime text-[12px] py-3 px-5"
        >
          <span className="w-2 h-2 rounded-full bg-[#0a0a0b]" />
          BOOK
        </a>
      </div>
    </header>
  );
}

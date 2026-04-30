import React from 'react';
import { socials } from '../mock';

export default function Footer() {
  return (
    <footer className="relative z-20 bg-[#0a0a0b] border-t border-white/10 py-10 px-6 md:px-10">
      <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col">
          <span className="display text-white text-xl">DJ<span className="text-[#CDFF1A]">/</span>RON</span>
          <span className="mono text-[10px] text-white/45 tracking-[0.25em] mt-1">
            © {new Date().getFullYear()} ROHAN SANIL · BUILT FOR THE FLOOR
          </span>
        </div>
        <div className="flex flex-wrap gap-4 md:gap-6 mono text-[10px] tracking-[0.25em] text-white/55">
          <a href={socials.instagram} target="_blank" rel="noreferrer" className="hover:text-[#CDFF1A]">INSTAGRAM ↗</a>
          <a href={socials.soundcloud} target="_blank" rel="noreferrer" className="hover:text-[#CDFF1A]">SOUNDCLOUD ↗</a>
          <a href={`mailto:${socials.email}`} className="hover:text-[#CDFF1A]">EMAIL</a>
        </div>
        <div className="mono text-[10px] text-white/35 tracking-[0.25em]">
          COASTAL KARNATAKA · INDIA
        </div>
      </div>
    </footer>
  );
}

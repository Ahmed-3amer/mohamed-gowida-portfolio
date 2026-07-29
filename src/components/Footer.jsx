import React from 'react';
import { Video, Heart, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#05070a] border-t border-white/10 py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#FF6B00] text-white flex items-center justify-center font-bold">
              <Video className="w-4 h-4" />
            </div>
            <div>
              <span className="font-display font-bold text-white text-base">Mohamed Gowida</span>
              <span className="text-xs text-slate-500 block font-mono">Video Editor & Motion Graphics Artist</span>
            </div>
          </div>

          {/* Copyright */}
          <p className="text-xs text-slate-400 font-mono text-center md:text-left">
            © {new Date().getFullYear()} Mohamed Gowida. All rights reserved. Crafting High-Impact Motion Graphics.
          </p>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-[#10141d] border border-white/10 text-slate-300 hover:text-white hover:border-[#FF6B00] hover:bg-[#FF6B00]/20 transition-all group"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>

        </div>
      </div>
    </footer>
  );
}

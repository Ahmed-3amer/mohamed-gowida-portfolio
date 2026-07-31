import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Menu, X, Video, Sparkles, Mail, FileText } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Workshops & Courses', href: '#workshops' },
    { name: 'Projects', href: '#projects' },
  ];

  const allSections = ['home', 'about', 'experience', 'skills', 'workshops', 'projects', 'contact'];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Section highlight detector
      const scrollPosition = window.scrollY + 200;

      for (let i = allSections.length - 1; i >= 0; i--) {
        const section = document.getElementById(allSections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(allSections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#080a0f]/85 backdrop-blur-xl border-b border-white/10 py-3.5 shadow-2xl shadow-black/50'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Animated Kinetic Logo */}
          <a href="#home" className="group flex items-center gap-3">
            <motion.div
              whileHover={{ rotate: 180, scale: 1.1 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#FF6B00] via-[#FF8C38] to-[#00F0FF] p-[1.5px] shadow-lg shadow-[#FF6B00]/20 flex items-center justify-center"
            >
              <div className="w-full h-full bg-[#080a0f] rounded-[10px] flex items-center justify-center text-[#FF6B00]">
                <Video className="w-5 h-5 group-hover:text-[#00F0FF] transition-colors" />
              </div>
            </motion.div>

            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 font-display text-xl sm:text-2xl font-extrabold tracking-tight">
                <span className="text-white">Mohamed</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] via-[#FF8C38] to-[#FF6B00] group-hover:from-[#00F0FF] group-hover:to-[#FF6B00] transition-all duration-300">
                  Gowida
                </span>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-mono font-medium -mt-1 group-hover:text-slate-200 transition-colors">
                Video Editing & Motion
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#10141d]/80 border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-4 py-2 text-xs lg:text-sm font-medium transition-all duration-300 rounded-full ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBg"
                      className="absolute inset-0 bg-gradient-to-r from-[#FF6B00]/20 to-[#00F0FF]/10 rounded-full border border-[#FF6B00]/40 -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              className="relative group overflow-hidden rounded-full p-[1px] font-semibold text-xs lg:text-sm"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#FF6B00] via-[#00F0FF] to-[#FF6B00] animate-gradient-x" />
              <div className="relative px-5 py-2.5 rounded-full bg-[#080a0f] group-hover:bg-transparent transition-all duration-300 flex items-center gap-2 text-white">
                <span>Contact</span>
              </div>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl bg-[#10141d] border border-white/10 text-slate-300 hover:text-white hover:border-[#FF6B00]/50 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#080a0f]/95 backdrop-blur-2xl border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-6 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-[#FF6B00]/10 hover:border hover:border-[#FF6B00]/30 transition-all text-base font-medium"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-white/10">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FF8C38] text-white font-semibold shadow-lg shadow-[#FF6B00]/25"
                >
                  <Mail className="w-5 h-5" />
                  <span>Get In Touch</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Volume2, VolumeX, Maximize2, Sparkles, Film, ArrowDownRight, Award, Layers, Zap, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRef = useRef(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      } else if (videoRef.current.webkitRequestFullscreen) {
        videoRef.current.webkitRequestFullscreen();
      }
    }
  };

  return (
    <section id="home" className="relative min-h-screen pt-24 lg:pt-28 pb-16 overflow-hidden flex items-center">
      {/* Dynamic Background Ambient Light Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] ambient-glow-amber opacity-30 blur-[120px] pointer-events-none animate-ambient-pulse" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] ambient-glow-cyan opacity-20 blur-[100px] pointer-events-none" />
      <div className="absolute top-20 left-10 w-[350px] h-[350px] ambient-glow-violet opacity-20 blur-[90px] pointer-events-none" />

      {/* Grid Overlay Line Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Intro Text & Kinetic Typography */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#10141d] border border-[#FF6B00]/30 text-slate-300 text-xs sm:text-sm font-medium shadow-inner shadow-[#FF6B00]/10"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B00] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF6B00]"></span>
              </span>
              <span className="text-slate-200">Available for Freelance & Agency Projects</span>
              <span className="text-slate-500">•</span>
              <span className="text-[#FF6B00] font-semibold">Khobar, KSA & Remote</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]"
            >
              Crafting High-Impact <br />
              <span className="text-gradient-amber">
                Motion Graphics
              </span>{' '}
              & Video Editing.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed"
            >
              Hi, I'm <strong className="text-white font-semibold">Mohamed Gowida</strong> — specialized in <strong className="text-white font-semibold">Video Editing & Motion</strong> for commercial marketing campaigns, promo edits, 2D/3D animation, and color grading.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <a
                href="#projects"
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FF8C38] text-white font-semibold text-sm shadow-xl shadow-[#FF6B00]/30 hover:shadow-[#FF6B00]/50 hover:scale-105 transition-all duration-300 flex items-center gap-2"
              >
                <Film className="w-4 h-4" />
                <span>Explore Featured Works</span>
              </a>

              <a
                href="#contact"
                className="px-7 py-3.5 rounded-full bg-[#10141d] border border-white/15 text-slate-200 hover:text-white hover:border-[#FF6B00]/50 font-semibold text-sm transition-all duration-300 flex items-center gap-2 group"
              >
                <span>Let's Discuss a Project</span>
                <ArrowDownRight className="w-4 h-4 text-[#FF6B00] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
              </a>
            </motion.div>

            {/* Highlight Metric Badges */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-lg mx-auto lg:mx-0"
            >
              <div className="space-y-1">
                <div className="font-display text-2xl sm:text-3xl font-bold text-white flex items-center gap-1">
                  <span>5+</span>
                  <span className="text-[#FF6B00] text-lg font-normal">Yrs</span>
                </div>
                <div className="text-xs text-slate-400 font-medium">Editing & Motion</div>
              </div>

              <div className="space-y-1">
                <div className="font-display text-2xl sm:text-3xl font-bold text-white flex items-center gap-1">
                  <span>100%</span>
                </div>
                <div className="text-xs text-slate-400 font-medium">Custom Storyboards</div>
              </div>

              <div className="space-y-1">
                <div className="font-display text-2xl sm:text-3xl font-bold text-white flex items-center gap-1">
                  <span>Top</span>
                  <span className="text-[#00F0FF] text-base font-normal">Agencies</span>
                </div>
                <div className="text-xs text-slate-400 font-medium">KSA & Egypt</div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Showreel Video Showcase Player with Ambient Backlight Glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 relative lg:pt-10"
          >
            {/* Ambient Dynamic Backlight behind video */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[#FF6B00]/40 via-[#00F0FF]/30 to-[#FF6B00]/30 rounded-3xl blur-2xl opacity-60 animate-pulse pointer-events-none" />

            {/* Video Container Frame */}
            <div className="relative rounded-2xl overflow-hidden bg-[#080a0f] border border-white/20 shadow-2xl shadow-black/80 group">
              
              {/* Header Bar overlay */}
              <div className="absolute top-0 left-0 right-0 z-20 px-5 py-4 bg-gradient-to-b from-black/80 via-black/40 to-transparent flex items-center justify-between pointer-events-auto">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80 animate-ping" />
                  <span className="text-xs font-mono tracking-wider font-semibold text-white uppercase bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10">
                    Official Showreel 4K
                  </span>
                </div>

                {/* Audio Waveform Indicator */}
                <div className="flex items-center gap-3">
                  {!isMuted && (
                    <div className="flex items-center gap-1 h-3.5">
                      <span className="w-0.5 h-full bg-[#FF6B00] animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-0.5 h-full bg-[#FF6B00] animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-0.5 h-full bg-[#FF6B00] animate-bounce" style={{ animationDelay: '300ms' }} />
                      <span className="w-0.5 h-full bg-[#FF6B00] animate-bounce" style={{ animationDelay: '450ms' }} />
                    </div>
                  )}

                  <button
                    onClick={toggleMute}
                    className="p-2 rounded-lg bg-black/60 border border-white/15 text-white hover:bg-[#FF6B00] transition-colors"
                    title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4 text-slate-300" /> : <Volume2 className="w-4 h-4 text-[#00F0FF]" />}
                  </button>
                </div>
              </div>

              {/* Main HTML5 Video Element */}
              <div className="relative aspect-video w-full bg-black cursor-pointer" onClick={togglePlay}>
                <video
                  ref={videoRef}
                  src="https://res.cloudinary.com/dwreo5bi/video/upload/q_auto,f_auto,w_1280/v1785521473/hero-video_hskrwz.mp4"
                  poster="https://res.cloudinary.com/dwreo5bi/video/upload/so_1.0,q_auto,f_auto,w_800/v1785521473/hero-video_hskrwz.jpg"
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                />

                {/* Big Center Play/Pause Overlay Button when paused */}
                {!isPlaying && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-10">
                    <div className="w-20 h-20 rounded-full bg-[#FF6B00] text-white flex items-center justify-center shadow-2xl shadow-[#FF6B00]/60 hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 fill-current ml-1" />
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Video Controls Overlay */}
              <div className="px-5 py-3.5 bg-[#10141d]/90 backdrop-blur-md border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-white text-xs font-semibold transition-colors"
                  >
                    {isPlaying ? (
                      <>
                        <span className="w-2 h-2 rounded-xs bg-[#FF6B00]" />
                        <span>Pause Reel</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-[#FF6B00] fill-current" />
                        <span>Play Reel</span>
                      </>
                    )}
                  </button>

                  <span className="text-xs text-slate-400 font-mono hidden sm:inline-block">
                    Edited & Directed by Mohamed Gowida
                  </span>
                </div>

                <button
                  onClick={handleFullscreen}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-slate-300 hover:text-white text-xs font-medium transition-colors"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#00F0FF]" />
                  <span className="hidden sm:inline">Fullscreen</span>
                </button>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

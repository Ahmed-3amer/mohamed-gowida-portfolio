import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Film, Play, Sparkles, Sliders, ExternalLink, Info, Check } from 'lucide-react';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sliderPos, setSliderPos] = useState(50);

  const categories = ['All', 'Commercial Ads', 'Social Media Reels', 'Motion Graphics', 'Promo & Montage'];

  const placeholderProjects = [
    {
      id: 1,
      title: 'Deep Reach Marketing Campaign',
      category: 'Commercial Ads',
      role: 'Lead Video Editor & Motion Artist',
      agency: 'Deep Reach Agency (KSA)',
      tools: ['Premiere Pro', 'After Effects'],
      description: 'High-converting promo edit and kinetic typography animation tailored for digital advertising in Saudi Arabia.',
      gradient: 'from-amber-600/30 to-orange-900/40',
      tag: 'KSA Commercial',
    },
    {
      id: 2,
      title: 'DAAD Agency Creative Motion Spot',
      category: 'Motion Graphics',
      role: 'Motion Graphics Artist',
      agency: 'DAAD Agency (Egypt & KSA)',
      tools: ['After Effects', 'Illustrator'],
      description: '2D motion graphic storyboards and character animation for cross-border marketing campaigns.',
      gradient: 'from-cyan-600/30 to-blue-900/40',
      tag: 'Agency Campaign',
    },
    {
      id: 3,
      title: 'Kinetic Logo Animation & Brand Identity',
      category: 'Motion Graphics',
      role: 'Animator & Designer',
      agency: 'Freelance Client',
      tools: ['After Effects', 'Photoshop'],
      description: 'Fluid vector logo reveal with custom sound design and particle motion FX.',
      gradient: 'from-purple-600/30 to-indigo-900/40',
      tag: 'Brand Reveal',
    },
    {
      id: 4,
      title: 'High-Energy Social Media Reels & Shorts',
      category: 'Social Media Reels',
      role: 'Video Editor & Colorist',
      agency: 'Digital Brands',
      tools: ['Premiere Pro', 'Audition'],
      description: 'Fast-paced montage editing, captions sync, sound effects, and color grading optimized for Instagram & TikTok.',
      gradient: 'from-emerald-600/30 to-teal-900/40',
      tag: 'Viral Reels',
    },
    {
      id: 5,
      title: 'Corporate Promotional Event Cut',
      category: 'Promo & Montage',
      role: 'Senior Video Editor',
      agency: 'Commercial Client',
      tools: ['Premiere Pro', 'Final Cut Pro'],
      description: 'Cinematic event montage with smooth speed ramps, multi-cam switching, and audio sync.',
      gradient: 'from-rose-600/30 to-pink-900/40',
      tag: 'Promo Edit',
    },
    {
      id: 6,
      title: 'ITI Motion Graphics Capstone Project',
      category: 'Motion Graphics',
      role: 'Concept & Animator',
      agency: 'ITI Scholarship',
      tools: ['After Effects', 'Illustrator'],
      description: 'Mentored intensive motion graphics solution incorporating storyboards and character animation.',
      gradient: 'from-[#FF6B00]/30 to-[#00F0FF]/30',
      tag: 'ITI Showcase',
    },
  ];

  const filteredProjects = activeCategory === 'All'
    ? placeholderProjects
    : placeholderProjects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative bg-[#080a0f] overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] ambient-glow-amber opacity-15 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10141d] border border-white/10 text-[#FF6B00] text-xs font-mono tracking-wider uppercase">
            <Film className="w-3.5 h-3.5" />
            <span>Featured Portfolio & Works</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            SELECTED PROJECTS & <br />
            <span className="text-gradient-amber">COMMERCIAL CAMPAIGNS</span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            A curated glimpse into past marketing videos, 2D motion graphics, and commercial edits.
          </p>
        </div>



        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-[#FF6B00] to-[#FF8C38] text-white font-semibold shadow-lg shadow-[#FF6B00]/30'
                  : 'bg-[#10141d] border border-white/10 text-slate-400 hover:text-white hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          <AnimatePresence mode="wait">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col justify-between group border border-white/10"
              >
                <div>
                  {/* Thumbnail Placeholder Frame */}
                  <div className={`relative aspect-video w-full bg-gradient-to-br ${project.gradient} p-6 flex flex-col justify-between overflow-hidden`}>
                    <div className="flex items-center justify-between z-10">
                      <span className="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-[10px] font-mono text-[#00F0FF] border border-white/10 uppercase tracking-wider">
                        {project.tag}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white/70 group-hover:text-[#FF6B00] transition-colors">
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </span>
                    </div>

                    <div className="z-10 mt-6">
                      <p className="text-xs font-mono text-slate-300">{project.agency}</p>
                      <h3 className="font-display text-lg font-bold text-white group-hover:text-[#FF6B00] transition-colors leading-tight">
                        {project.title}
                      </h3>
                    </div>

                    {/* Decorative Play Pattern overlay */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="px-4 py-2 rounded-full bg-[#FF6B00] text-white text-xs font-semibold shadow-xl">
                        Preview Demo
                      </div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 space-y-3">
                    <p className="text-xs text-[#FF6B00] font-mono font-medium">{project.role}</p>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Footer Tools */}
                <div className="px-6 py-4 border-t border-white/5 bg-black/20 flex flex-wrap gap-1.5">
                  {project.tools.map((t, idx) => (
                    <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5">
                      {t}
                    </span>
                  ))}
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Interactive Showcase: Before / After Color Grading Demo */}
        <div className="glass-card rounded-3xl p-8 border border-white/10 max-w-4xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#00F0FF] mb-1">
                <Sliders className="w-4 h-4" />
                <span>Interactive Demonstration</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                Color Grading & Post-Production Magic
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Drag the slider below to compare RAW flat log footage vs Mohamed Gowida's cinematic color grade.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#FF6B00]/20 border border-[#FF6B00]/40 text-[#FF6B00] text-xs font-mono font-semibold">
              Interactive Slider
            </span>
          </div>

          {/* Interactive Image/Color Comparison Canvas */}
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/20 select-none shadow-2xl">
            {/* Graded Image Side (After) */}
            <div className="absolute inset-0 bg-gradient-to-r from-amber-600 via-orange-500 to-indigo-900 flex items-center justify-center">
              <div className="text-center p-6 bg-black/40 backdrop-blur-md rounded-2xl border border-white/10 text-white">
                <span className="text-xs font-mono text-[#00F0FF] uppercase tracking-widest block mb-1">AFTER COLOR GRADE</span>
                <h4 className="font-display text-xl sm:text-2xl font-bold text-amber-300">Rich Cinematic Contrast & LUT</h4>
              </div>
            </div>

            {/* RAW Image Side (Before - Clipped) */}
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-slate-700 via-slate-600 to-slate-800 flex items-center justify-center overflow-hidden"
              style={{ width: `${sliderPos}%` }}
            >
              <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-slate-900/60 filter grayscale contrast-75 brightness-90">
                <div className="text-center p-6 bg-black/50 rounded-2xl border border-white/10 text-slate-300">
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-1">BEFORE (RAW LOG)</span>
                  <h4 className="font-display text-xl sm:text-2xl font-bold text-slate-400">Flat Neutral Sensor Input</h4>
                </div>
              </div>
            </div>

            {/* Slider Handle */}
            <div
              className="absolute inset-y-0 w-1 bg-white cursor-ew-resize z-20 flex items-center justify-center"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="w-8 h-8 rounded-full bg-[#FF6B00] text-white flex items-center justify-center shadow-lg -ml-3.5 border-2 border-white">
                <Sliders className="w-4 h-4 rotate-90" />
              </div>
            </div>

            {/* Hidden Input Range */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-30"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

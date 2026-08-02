import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Film,
  Play,
  Sparkles,
  Sliders,
  ExternalLink,
  Volume2,
  VolumeX,
  Maximize2,
  FolderOpen,
  Cpu,
  Wand2,
  Mic,
  Smartphone,
  Camera,
  ArrowUpRight,
  Folder,
  Layers,
  Globe,
  Award
} from 'lucide-react';

const GENERAL_DRIVE_LINK = "https://drive.google.com/drive/folders/1LGCMYJNyxstaGJ4yKGyIzEp2BgUJxcf0";

const featuredProjects = [
  {
    id: 1,
    title: 'IDEMA',
    tag: 'Commercial Ads',
    role: 'Lead Video Editor & Motion Artist',
    tools: ['Premiere Pro', 'After Effects'],
    description: 'High-converting commercial promo edit blending dynamic pacing, sound design, color grading, and motion graphics.',
    videoUrl: 'https://res.cloudinary.com/dwreo5bi/video/upload/q_auto,f_auto,w_1280/v1785526790/project-video_gvmyol.mp4',
    posterUrl: 'https://res.cloudinary.com/dwreo5bi/video/upload/so_1.0,q_auto,f_auto,w_800/v1785526790/project-video_gvmyol.jpg',
    accentColor: '#FF6B00',
    borderColor: 'border-[#FF6B00]/40',
  },
  {
    id: 2,
    title: 'Shaheen',
    tag: 'Promo & Montage',
    role: 'Video Editor & Colorist',
    tools: ['Premiere Pro', 'DaVinci Resolve'],
    description: 'Cinematic commercial montage featuring smooth speed ramps, audio sync, and rich contrast color grading.',
    videoUrl: 'https://res.cloudinary.com/dwreo5bi/video/upload/q_auto,f_auto,w_1280/v1785588977/Shaheen_wszokg.mp4',
    posterUrl: 'https://res.cloudinary.com/dwreo5bi/video/upload/so_1.0,q_auto,f_auto,w_800/v1785588977/Shaheen_wszokg.jpg',
    accentColor: '#00F0FF',
    borderColor: 'border-[#00F0FF]/40',
  },
  {
    id: 3,
    title: 'Hosn New Branch',
    tag: 'Branch Launch & Event',
    role: 'Motion Artist & Editor',
    tools: ['After Effects', 'Premiere Pro'],
    description: 'Grand opening promo showcase cut with kinetic typography animations and corporate brand identity.',
    videoUrl: 'https://res.cloudinary.com/dwreo5bi/video/upload/q_auto,f_auto,w_1280/v1785588918/Hosn_New_Branch_mwbw8n.mp4',
    posterUrl: 'https://res.cloudinary.com/dwreo5bi/video/upload/so_1.0,q_auto,f_auto,w_800/v1785588918/Hosn_New_Branch_mwbw8n.jpg',
    accentColor: '#C084FC',
    borderColor: 'border-purple-500/40',
  },
  {
    id: 4,
    title: 'Awan',
    tag: 'Commercial Campaign',
    role: 'Video Editor & Animator',
    tools: ['After Effects', 'Audition'],
    description: 'High-impact commercial marketing edit with custom 2D visual effects, logo reveals, and motion storyboards.',
    videoUrl: 'https://res.cloudinary.com/dwreo5bi/video/upload/q_auto,f_auto,w_1280/v1785588794/Awan_qrcqeg.mp4',
    posterUrl: 'https://res.cloudinary.com/dwreo5bi/video/upload/so_1.0,q_auto,f_auto,w_800/v1785588794/Awan_qrcqeg.jpg',
    accentColor: '#F59E0B',
    borderColor: 'border-amber-500/40',
  },
];

const driveCategories = [
  {
    id: 'ai',
    name: 'AI Videos & FX',
    badge: 'AI Generative Edits',
    icon: Cpu,
    url: 'https://drive.google.com/drive/folders/1gZpd8DMwCU0wEMD64bZNE4wyTqYofAhc',
    description: 'Cutting-edge AI-assisted video editing, neural animation, and synthetic visual effects.',
    gradient: 'from-cyan-500/20 via-blue-600/15 to-indigo-950/40',
    borderColor: 'border-cyan-500/30 hover:border-cyan-400/70',
    accentColor: '#00F0FF',
  },
  {
    id: 'motion',
    name: 'Motion Graphics',
    badge: '2D / 3D Animation',
    icon: Wand2,
    url: 'https://drive.google.com/drive/folders/1rwo6LQkIsKbiQ5-0RdNnl3ctb-lWrIxB',
    description: 'Kinetic typography, animated logo reveals, promo storyboards, and vector graphics in After Effects.',
    gradient: 'from-purple-500/20 via-pink-600/15 to-violet-950/40',
    borderColor: 'border-purple-500/30 hover:border-purple-400/70',
    accentColor: '#C084FC',
  },
  {
    id: 'podcast',
    name: 'Podcast & Audio',
    badge: 'Multi-Cam Editing',
    icon: Mic,
    url: 'https://drive.google.com/drive/folders/1UuI6giXShPefsOCcBBSI7ylck2n4Mc3E',
    description: 'Multi-camera podcast switching, audio noise reduction, intro/outro animations, and synchronized captions.',
    gradient: 'from-amber-500/20 via-orange-600/15 to-yellow-950/40',
    borderColor: 'border-amber-500/30 hover:border-amber-400/70',
    accentColor: '#F59E0B',
  },
  {
    id: 'reels',
    name: 'Reels & Shorts',
    badge: 'Viral Social Media',
    icon: Smartphone,
    url: 'https://drive.google.com/drive/folders/1hJD8mfUmOUJuU11Ed-idzVJDbAcOuDGK',
    description: 'High-retention vertical edits optimized for Instagram Reels, TikTok, and YouTube Shorts with dynamic hooks.',
    gradient: 'from-rose-500/20 via-red-600/15 to-pink-950/40',
    borderColor: 'border-rose-500/30 hover:border-rose-400/70',
    accentColor: '#F43F5E',
  },
  {
    id: 'video-editing',
    name: 'Video Editing',
    badge: 'Commercial Ads',
    icon: Film,
    url: 'https://drive.google.com/drive/folders/1fsTWZxTFyzPWZdWdE0Zd6Hi5NgUaGa6X',
    description: 'High-converting commercial promos, brand campaigns, sound design, speed ramps, and color grading.',
    gradient: 'from-[#FF6B00]/20 via-orange-600/15 to-amber-950/40',
    borderColor: 'border-[#FF6B00]/40 hover:border-[#FF6B00]/80',
    accentColor: '#FF6B00',
  },
  {
    id: 'wedding',
    name: 'Weddings & Events',
    badge: 'Egypt & KSA Folders',
    icon: Camera,
    url: 'https://drive.google.com/drive/folders/14_h3wfbXieEfxNG7prwxMeDC1i9HoM6M',
    egyptUrl: 'https://drive.google.com/drive/folders/1li1abMMNPaeSd5L7BtzhPOLgrbTZBg0p',
    saudiaUrl: 'https://drive.google.com/drive/folders/1QwwhphONkzlpf8UxQSwUlf43XGb_1Ay5',
    description: 'Cinematic wedding highlights, teaser cuts, and event recaps across Egypt and Saudi Arabia.',
    gradient: 'from-emerald-500/20 via-teal-600/15 to-green-950/40',
    borderColor: 'border-emerald-500/30 hover:border-emerald-400/70',
    accentColor: '#10B981',
  },
];

function FeaturedVideoCard({ project }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`relative rounded-3xl overflow-hidden bg-[#080a0f] border ${project.borderColor} shadow-2xl shadow-black/80 group flex flex-col justify-between hover:-translate-y-1 transition-all duration-300`}
    >
      {/* Top Bar Overlay */}
      <div className="absolute top-0 left-0 right-0 z-20 px-5 py-3.5 bg-gradient-to-b from-black/90 via-black/50 to-transparent flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: project.accentColor }}></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5" style={{ backgroundColor: project.accentColor }}></span>
          </span>
          <span className="text-[11px] font-mono tracking-wider font-semibold text-white uppercase bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10">
            {project.tag}
          </span>
        </div>

        {/* Audio Waveform & Mute Button */}
        <div className="flex items-center gap-2">
          {!isMuted && (
            <div className="flex items-center gap-1 h-3">
              <span className="w-0.5 h-full animate-bounce" style={{ backgroundColor: project.accentColor, animationDelay: '0ms' }} />
              <span className="w-0.5 h-full animate-bounce" style={{ backgroundColor: project.accentColor, animationDelay: '150ms' }} />
              <span className="w-0.5 h-full animate-bounce" style={{ backgroundColor: project.accentColor, animationDelay: '300ms' }} />
            </div>
          )}

          <button
            onClick={toggleMute}
            className="p-1.5 rounded-lg bg-black/60 border border-white/15 text-white hover:bg-[#FF6B00] transition-colors"
            title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5 text-slate-300" /> : <Volume2 className="w-3.5 h-3.5 text-[#00F0FF]" />}
          </button>
        </div>
      </div>

      {/* Main Video Element */}
      <div>
        <div className="relative aspect-video w-full bg-black cursor-pointer overflow-hidden" onClick={togglePlay}>
          <video
            ref={videoRef}
            src={project.videoUrl}
            poster={project.posterUrl}
            playsInline
            preload="none"
            loop
            muted={isMuted}
            className="w-full h-full object-cover"
          />

          {!isPlaying && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-10 transition-opacity">
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FF8C38] text-white flex items-center justify-center shadow-xl shadow-[#FF6B00]/50 group-hover:scale-110 transition-transform">
                  <Play className="w-7 h-7 fill-current ml-1" />
                </div>
                <span className="text-[10px] font-mono tracking-widest text-slate-200 uppercase bg-black/70 px-2.5 py-0.5 rounded-full border border-white/10">
                  Play {project.title} Showcase
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Card Info Content */}
        <div className="p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#FF6B00] transition-colors">
              {project.title}
            </h3>
            <span className="text-xs font-mono text-[#FF6B00] font-medium">{project.role}</span>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
            {project.description}
          </p>
        </div>
      </div>

      {/* Card Footer Tools & Control Actions */}
      <div className="px-6 py-4 bg-[#10141d]/90 backdrop-blur-md border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {project.tools.map((tool, idx) => (
            <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10">
              {tool}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={togglePlay}
            className="px-3.5 py-1.5 rounded-xl bg-[#FF6B00] hover:bg-[#FF8C38] text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-md shadow-[#FF6B00]/20"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            onClick={handleFullscreen}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-slate-300 hover:text-white transition-colors"
            title="Fullscreen"
          >
            <Maximize2 className="w-3.5 h-3.5 text-[#00F0FF]" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState('all');
  const [sliderPos, setSliderPos] = useState(50);

  const filteredCategories = activeTab === 'all'
    ? driveCategories
    : driveCategories.filter((cat) => cat.id === activeTab);

  return (
    <section id="projects" className="py-24 relative bg-[#080a0f] overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] ambient-glow-amber opacity-15 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-[500px] h-[500px] ambient-glow-cyan opacity-15 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-20">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#10141d] border border-white/10 text-[#FF6B00] text-xs font-mono tracking-wider uppercase shadow-inner">
            <Film className="w-4 h-4" />
            <span>Featured Portfolio & Work Directory</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            SELECTED PROJECTS & <br />
            <span className="text-gradient-amber">PROJECT VAULT DIRECTORY</span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Explore 4 of our featured commercial video edits below, or browse organized Google Drive folders containing 50+ video projects, 2D motion graphics, and promotional cuts.
          </p>
        </div>

        {/* 🎬 1. FEATURED 4 PROJECTS VIDEO GRID (2x2) */}
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2 text-xs font-mono text-[#00F0FF]">
              <Sparkles className="w-4 h-4" />
              <span>Featured Video Showcases (4 Projects)</span>
            </div>
            <span className="text-xs font-mono text-slate-400">Interactive Players</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <FeaturedVideoCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* 📂 2. GOOGLE DRIVE CATEGORIES VAULT DIRECTORY */}
        <div className="space-y-10 pt-6">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#00F0FF] mb-1">
                <FolderOpen className="w-4 h-4" />
                <span>Categorized Work Directories</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Explore Work Categories on Google Drive
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Click any category folder below to open its dedicated Google Drive directory directly.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2 bg-[#10141d] p-1.5 rounded-2xl border border-white/10">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-300 ${
                  activeTab === 'all'
                    ? 'bg-[#FF6B00] text-white font-semibold shadow-md shadow-[#FF6B00]/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                All Folders ({driveCategories.length})
              </button>

              {driveCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-300 ${
                    activeTab === cat.id
                      ? 'bg-[#FF6B00] text-white font-semibold shadow-md shadow-[#FF6B00]/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Category Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="wait">
              {filteredCategories.map((cat) => {
                const IconComponent = cat.icon;
                return (
                  <motion.div
                    key={cat.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className={`rounded-2xl bg-gradient-to-br ${cat.gradient} border ${cat.borderColor} p-6 flex flex-col justify-between group hover:-translate-y-1 transition-all duration-300 shadow-xl backdrop-blur-md relative overflow-hidden`}
                  >
                    {/* Top Badge & Icon */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                          <IconComponent className="w-6 h-6" style={{ color: cat.accentColor }} />
                        </div>

                        <span className="px-2.5 py-1 rounded-md bg-black/60 border border-white/10 text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-300">
                          {cat.badge}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-display text-xl font-bold text-white group-hover:text-[#FF6B00] transition-colors flex items-center gap-2">
                          <span>{cat.name}</span>
                          <Folder className="w-4 h-4 text-slate-400 group-hover:text-[#FF6B00] transition-colors" />
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed mt-2 font-normal">
                          {cat.description}
                        </p>
                      </div>
                    </div>

                    {/* Action Link Buttons */}
                    <div className="pt-6 mt-6 border-t border-white/10 space-y-2">
                      {cat.id === 'wedding' ? (
                        <div className="space-y-2">
                          <a
                            href={cat.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full py-2.5 px-4 rounded-xl bg-black/50 hover:bg-[#FF6B00] border border-white/15 text-white text-xs font-semibold flex items-center justify-between group/btn transition-all duration-300"
                          >
                            <span>Browse Weddings Vault</span>
                            <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                          </a>

                          <div className="grid grid-cols-2 gap-2 pt-1">
                            <a
                              href={cat.egyptUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="py-2 px-3 rounded-lg bg-white/5 hover:bg-emerald-500/30 border border-white/10 text-emerald-300 text-[11px] font-medium flex items-center justify-center gap-1.5 transition-colors"
                            >
                              <span>🇪🇬 Egypt Weddings</span>
                            </a>
                            <a
                              href={cat.saudiaUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="py-2 px-3 rounded-lg bg-white/5 hover:bg-emerald-500/30 border border-white/10 text-emerald-300 text-[11px] font-medium flex items-center justify-center gap-1.5 transition-colors"
                            >
                              <span>🇸🇦 KSA Weddings</span>
                            </a>
                          </div>
                        </div>
                      ) : (
                        <a
                          href={cat.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-2.5 px-4 rounded-xl bg-black/50 hover:bg-[#FF6B00] border border-white/15 text-white text-xs font-semibold flex items-center justify-between group/btn transition-all duration-300"
                        >
                          <span>Open {cat.name} Folder</span>
                          <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                        </a>
                      )}
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>

        {/* 🌟 3. MASTER GOOGLE DRIVE VAULT BANNER */}
        <div className="relative rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-[#10141d] via-[#161c2a] to-[#10141d] border border-[#FF6B00]/40 shadow-2xl shadow-[#FF6B00]/10 overflow-hidden">
          {/* Ambient Glow behind banner */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-[#FF6B00]/20 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF6B00]/15 border border-[#FF6B00]/40 text-[#FF6B00] text-xs font-mono font-semibold">
                <Globe className="w-4 h-4" />
                <span>OFFICIAL GOOGLE DRIVE ARCHIVE</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
                Want to Explore Mohamed Gowida's Entire Portfolio?
              </h3>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Access the primary Google Drive directory containing 50+ video projects, 2D/3D motion graphics, commercial campaign cuts, and original render files organized across all folders.
              </p>
            </div>

            <a
              href={GENERAL_DRIVE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FF8C38] text-white font-bold text-sm shadow-xl shadow-[#FF6B00]/30 hover:shadow-[#FF6B00]/50 hover:scale-105 transition-all duration-300 flex items-center gap-3 shrink-0"
            >
              <FolderOpen className="w-5 h-5" />
              <span>Open Master Drive Vault ↗</span>
            </a>
          </div>
        </div>

        {/* 🎛️ 4. INTERACTIVE COLOR GRADING DEMO */}
        <div className="glass-card rounded-3xl p-8 border border-white/10 max-w-4xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#00F0FF] mb-1">
                <Sliders className="w-4 h-4" />
                <span>Post-Production Mastery</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                Color Grading & LUT Comparison
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Drag the interactive slider below to compare RAW flat sensor footage vs Mohamed Gowida's cinematic color grade.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#FF6B00]/20 border border-[#FF6B00]/40 text-[#FF6B00] text-xs font-mono font-semibold">
              Interactive Comparison
            </span>
          </div>

          {/* Interactive Image/Color Comparison Canvas */}
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/20 select-none shadow-2xl">
            {/* Graded Image Side (After) */}
            <div className="absolute inset-0 bg-gradient-to-r from-amber-600 via-orange-500 to-indigo-900 flex items-center justify-center">
              <div className="text-center p-6 bg-black/40 backdrop-blur-md rounded-2xl border border-white/10 text-white">
                <span className="text-xs font-mono text-[#00F0FF] uppercase tracking-widest block mb-1">AFTER COLOR GRADE</span>
                <h4 className="font-display text-xl sm:text-2xl font-bold text-amber-300">Cinematic Rich Contrast & Skin Tones</h4>
              </div>
            </div>

            {/* RAW Image Side (Before - Clipped) */}
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-slate-700 via-slate-600 to-slate-800 flex items-center justify-center overflow-hidden"
              style={{ width: `${sliderPos}%` }}
            >
              <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-slate-900/60 filter grayscale contrast-75 brightness-90">
                <div className="text-center p-6 bg-black/50 rounded-2xl border border-white/10 text-slate-300">
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-1">BEFORE (RAW FLAT LOG)</span>
                  <h4 className="font-display text-xl sm:text-2xl font-bold text-slate-400">Flat Sensor Color Profile</h4>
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

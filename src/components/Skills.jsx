import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Film, Layers, Sparkles, Wand2, Scissors, Music, Users, MessageSquare, Lightbulb, Zap, ShieldCheck, Bot } from 'lucide-react';

export default function Skills() {
  const softwareTools = [
    {
      name: 'Adobe Premiere Pro',
      category: 'Video Editing & Timeline Sync',
      level: 'Advanced / Expert',
      icon: Film,
      color: 'from-purple-600 to-indigo-600',
      textColor: 'text-purple-400',
      borderColor: 'border-purple-500/30',
      glow: 'shadow-purple-500/20',
      description: 'Timeline management, multi-cam editing, transitions, sound effects, and promo cuts.',
    },
    {
      name: 'Adobe After Effects',
      category: 'Motion Graphics & Visual Effects',
      level: 'Advanced / Expert',
      icon: Wand2,
      color: 'from-blue-600 to-cyan-600',
      textColor: 'text-cyan-400',
      borderColor: 'border-cyan-500/30',
      glow: 'shadow-cyan-500/20',
      description: '2D/3D motion graphics, logo animation, keyframing, tracking, and visual compositing.',
    },
    {
      name: 'Adobe Photoshop',
      category: 'Asset Design & Thumbnail FX',
      level: 'Proficient',
      icon: Layers,
      color: 'from-sky-600 to-blue-700',
      textColor: 'text-sky-400',
      borderColor: 'border-sky-500/30',
      glow: 'shadow-sky-500/20',
      description: 'Image retouching, poster design, graphic assets preparation, and matte painting.',
    },
    {
      name: 'Adobe Illustrator',
      category: 'Vector Graphics & Storyboards',
      level: 'Proficient',
      icon: Sparkles,
      color: 'from-amber-600 to-orange-600',
      textColor: 'text-amber-400',
      borderColor: 'border-amber-500/30',
      glow: 'shadow-amber-500/20',
      description: 'Vector graphics creation, character design, style frames, and storyboard illustrations.',
    },
    {
      name: 'Adobe Audition',
      category: 'Audio Sync & Noise Cleanup',
      level: 'Proficient',
      icon: Music,
      color: 'from-emerald-600 to-teal-600',
      textColor: 'text-emerald-400',
      borderColor: 'border-emerald-500/30',
      glow: 'shadow-emerald-500/20',
      description: 'Audio enhancement, background noise reduction, voice-over sync, and sound mixing.',
    },
    {
      name: 'AI Video Creator & Specialist',
      category: 'Generative AI & Video Workflows',
      level: 'Advanced / Specialist',
      icon: Bot,
      color: 'from-amber-500 via-orange-500 to-rose-600',
      textColor: 'text-amber-400',
      borderColor: 'border-amber-500/30',
      glow: 'shadow-amber-500/20',
      description: 'Generating AI commercial videos, neural visual effects, AI voice-over integration, and generative storytelling.',
    },
  ];

  const creativeDisciplines = [
    '2D & 3D Motion Graphics',
    'Commercial Video Editing',
    'Logo Animation & Reveals',
    'Storyboarding & Styleframes',
    'Voice-Over Integration',
    'Montage & Promo Cuts',
    'Character Design & Animate',
    'Audio Sync & Sound FX',
  ];

  const personalSkills = [
    { name: 'Team Worker', icon: Users, desc: 'Seamless collaboration with marketing directors & agencies' },
    { name: 'Communication Skills', icon: MessageSquare, desc: 'Clear idea pitch & creative vision alignment' },
    { name: 'Problem Solver', icon: Lightbulb, desc: 'Technical troubleshooting & creative workflow fixes' },
    { name: 'Adaptive to Tech', icon: Zap, desc: 'Fast adoption of modern AI editing tools & plugins' },
    { name: 'Leadership Qualities', icon: ShieldCheck, desc: 'Mentoring junior editors & leading project timelines' },
    { name: 'Presentation Skills', icon: Sparkles, desc: 'Structuring storyboards & client concept decks' },
  ];

  return (
    <section id="skills" className="py-24 relative bg-[#080a0f] overflow-hidden">
      {/* Background Ambient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] ambient-glow-cyan opacity-15 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10141d] border border-white/10 text-[#00F0FF] text-xs font-mono tracking-wider uppercase">
            <Cpu className="w-3.5 h-3.5" />
            <span>Skills & Creative Toolkit</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Industry Standard Software, <br />
            <span className="text-gradient-cyan">Uncompromised Quality.</span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Equipped with deep hands-on expertise across Adobe Creative Cloud and specialized video production software.
          </p>
        </div>

        {/* Software Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {softwareTools.map((tool, idx) => {
            const ToolIcon = tool.icon;
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`glass-card glass-card-hover rounded-2xl p-6 relative overflow-hidden border ${tool.borderColor} shadow-lg ${tool.glow} group`}
              >
                {/* Top Banner gradient indicator */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${tool.color}`} />

                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className={`p-3 rounded-xl bg-white/5 border ${tool.borderColor} ${tool.textColor}`}>
                    <ToolIcon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                    {tool.level}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white group-hover:text-[#FF6B00] transition-colors">
                  {tool.name}
                </h3>
                <p className={`text-xs font-mono font-semibold ${tool.textColor} mt-0.5 mb-3`}>
                  {tool.category}
                </p>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-3">
                  {tool.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Core Creative Disciplines Tags */}
        <div className="mb-16 bg-[#10141d]/80 rounded-2xl p-8 border border-white/10">
          <h3 className="font-display text-lg font-bold text-white mb-4 text-center">
            Creative Disciplines & Production Capabilities
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {creativeDisciplines.map((disc, idx) => (
              <span
                key={idx}
                className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#FF6B00]/40 hover:bg-[#FF6B00]/10 text-slate-200 hover:text-white text-xs sm:text-sm font-medium transition-all duration-300 cursor-default"
              >
                ✦ {disc}
              </span>
            ))}
          </div>
        </div>

        {/* Personal & Leadership Skills */}
        <div className="space-y-6">
          <h3 className="font-display text-2xl font-bold text-white text-center">
            Personal Strengths & Professional Qualities
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {personalSkills.map((ps, idx) => {
              const IconComp = ps.icon;
              return (
                <motion.div
                  key={ps.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="p-5 rounded-2xl bg-[#10141d] border border-white/10 flex items-start gap-4 hover:border-[#00F0FF]/40 transition-colors"
                >
                  <div className="p-2.5 rounded-xl bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/20 shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-base font-bold text-white">{ps.name}</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{ps.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

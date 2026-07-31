import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, Building2, Sparkles } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Video Editor, Motion Graphic Designer And AI Creator',
      company: 'Deep Reach',
      location: 'Saudi Arabia',
      period: '2024 – Present',
      badge: 'Current Role',
      badgeColor: 'bg-[#FF6B00]/20 text-[#FF6B00] border-[#FF6B00]/40',
      bullets: [
        'Creating & editing commercial videos, promo edits, and high-impact marketing animations.',
        'Designing engaging 2D/3D motion graphics tailored for digital platforms and commercial campaigns.',
        'Leveraging cutting-edge AI creative tools and workflows to generate unique visual storytelling assets.',
      ],
    },
    {
      role: 'Motion Graphics Designer And Video Editor',
      company: 'Remote And Freelance',
      location: 'Global / Remote',
      period: '2023 – 2024',
      badge: 'Freelance & Remote',
      badgeColor: 'bg-[#00F0FF]/20 text-[#00F0FF] border-[#00F0FF]/40',
      bullets: [
        'Crafting creative motion graphics videos, logo reveals, voice-over sync, and promo montage edits.',
        'Collaborating directly with international clients to deliver tailored visual branding and video solutions.',
      ],
    },
    {
      role: 'Motion Graphics Designer',
      company: 'DAAD',
      location: 'Egypt & KSA',
      period: '2020 – 2023',
      badge: 'Agency Experience',
      badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
      bullets: [
        'Producing creative 2D motion graphic videos & commercial video editing for marketing campaigns.',
        'Designing animated brand assets, storyboards, and promotional content across media platforms.',
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 relative bg-[#080a0f] overflow-hidden">
      {/* Ambient background lighting */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] ambient-glow-amber opacity-15 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10141d] border border-white/10 text-[#FF6B00] text-xs font-mono tracking-wider uppercase">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Milestones</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            PROFESSIONAL EXPERIENCE
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Focused career trajectory delivering high-impact video editing, 2D/3D motion graphics, and AI creative solutions across top agencies and freelance projects.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="relative max-w-4xl mx-auto pl-6 sm:pl-8 border-l border-white/10 space-y-10">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative group"
            >
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#080a0f] border-2 border-[#FF6B00] group-hover:bg-[#FF6B00] group-hover:scale-125 transition-all shadow-md shadow-[#FF6B00]/40" />

              <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 space-y-4 border border-white/10">
                
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className={`px-3 py-1 rounded-full border text-xs font-mono font-semibold ${exp.badgeColor}`}>
                    {exp.badge}
                  </span>
                  <div className="flex items-center gap-2 text-slate-400 text-xs sm:text-sm font-mono">
                    <Calendar className="w-4 h-4 text-[#FF6B00]" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Role & Company */}
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#FF6B00] transition-colors">
                    {exp.role}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 text-slate-300 text-xs sm:text-sm font-medium mt-1">
                    <Building2 className="w-4 h-4 text-[#00F0FF]" />
                    <span className="text-[#00F0FF] font-semibold">{exp.company}</span>
                    <span className="text-slate-500">•</span>
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-400">{exp.location}</span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-2.5 pt-4 border-t border-white/10">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

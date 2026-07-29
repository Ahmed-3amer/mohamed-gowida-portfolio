import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, Building2, Sparkles, ChevronRight } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Video Editor and Motion Graphic Artist',
      company: 'Deep Reach Marketing Agency',
      location: 'Khobar, Saudi Arabia',
      period: 'Apr 2025 – Present',
      badge: 'Current Role',
      badgeColor: 'bg-[#FF6B00]/20 text-[#FF6B00] border-[#FF6B00]/40',
      bullets: [
        'Creating and editing videos and animations for marketing campaigns.',
        'Designing engaging motion graphics tailored for digital platforms.',
        'Editing promotional content to enhance storytelling and audience impact.',
      ],
    },
    {
      role: 'Video Editor and Motion Graphic Artist',
      company: 'DAAD Agency',
      location: 'Egypt',
      period: 'Sep 2023 – Present',
      badge: 'Active Role',
      badgeColor: 'bg-[#00F0FF]/20 text-[#00F0FF] border-[#00F0FF]/40',
      bullets: [
        'Making creative motion graphic videos & video editing for marketing campaigns in Egypt and Saudi Arabia.',
      ],
    },
    {
      role: 'Motion Graphic Designer Freelancer',
      company: 'Online / Remote',
      location: 'Global / Remote',
      period: 'Jul 2023 – Present',
      badge: 'Freelance',
      badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
      bullets: [
        'Making creative ideas for customers like motion graphics videos, logo animation, voice-over, video editing, montage videos, and illustrations.',
      ],
    },
    {
      role: 'Maintenance Engineer',
      company: 'National Cash Register Company (NCR)',
      location: 'Cairo, Egypt',
      period: 'Jul 2020 – Mar 2023',
      badge: 'Engineering',
      badgeColor: 'bg-purple-500/20 text-purple-400 border-purple-500/40',
      bullets: [
        'Responsible for the timely and proper installation, maintenance, and repair of ATMs and related financial machines and products.',
      ],
    },
    {
      role: 'Motion Graphics Designer',
      company: 'Media Platforms & Marketing',
      location: 'Egypt',
      period: 'Aug 2019 – May 2020',
      badge: 'Motion',
      badgeColor: 'bg-amber-500/20 text-amber-400 border-amber-500/40',
      bullets: [
        'Design and animate 2D motion graphics for various media platforms and marketing purposes.',
      ],
    },
    {
      role: 'Application Developer',
      company: 'Advanced Information Technology (AIT) Company',
      location: 'Mansoura, Egypt',
      period: 'Jan 2017 – Dec 2018',
      badge: 'Tech & Dev',
      badgeColor: 'bg-blue-500/20 text-blue-400 border-blue-500/40',
      bullets: [
        'Technical support, monitoring, and troubleshooting for computer systems design and testing desktop applications.',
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
            Proven track record of delivering promotional video edits, marketing campaign animations, and visual storytelling across marketing agencies in Saudi Arabia and Egypt.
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
              transition={{ duration: 0.5, delay: idx * 0.1 }}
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

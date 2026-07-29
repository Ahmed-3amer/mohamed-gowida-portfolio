import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, MapPin, Award, CheckCircle, Video, Sparkles } from 'lucide-react';

export default function Workshops() {
  const workshopsList = [
    {
      title: 'Video Editing Workshop',
      provider: 'AlSaid Films',
      date: 'Feb 2024',
      location: 'Mansoura, Egypt',
      tools: ['Adobe Premiere Pro', 'Final Cut Pro'],
      accentColor: 'border-[#FF6B00]/40 text-[#FF6B00]',
      bgGlow: 'from-[#FF6B00]/10 to-transparent',
      bullets: [
        'Advanced timeline management and multi-track pacing.',
        'Precision video transitions, visual effects, and color sync.',
        'Audio synchronization and storytelling through cinematic montage.',
        'Hands-on practical exercises for commercial and promotional editing.',
      ],
    },
    {
      title: 'Motion Graphics Workshop',
      provider: 'Khater Academy',
      date: 'Sep 2019',
      location: 'Mansoura, Egypt',
      tools: ['Adobe After Effects', 'Adobe Illustrator'],
      accentColor: 'border-[#00F0FF]/40 text-[#00F0FF]',
      bgGlow: 'from-[#00F0FF]/10 to-transparent',
      bullets: [
        'Hands-on applications in 2D motion graphics design.',
        'Vector asset preparation and keyframe animation principles.',
        'Integrating Illustrator graphics smoothly into After Effects timelines.',
      ],
    },
    {
      title: 'Motion Graphic Course',
      provider: 'Future Training Center',
      date: 'Jul 2018',
      location: 'Mansoura, Egypt',
      tools: ['Adobe After Effects', 'Adobe Illustrator'],
      accentColor: 'border-purple-500/40 text-purple-400',
      bgGlow: 'from-purple-500/10 to-transparent',
      bullets: [
        'Foundational applications on Adobe After Effects and Illustrator.',
        'Basic shape animation, text reveals, and composition rendering.',
      ],
    },
  ];

  return (
    <section id="workshops" className="py-24 relative bg-[#080a0f] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] ambient-glow-violet opacity-15 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10141d] border border-white/10 text-purple-400 text-xs font-mono tracking-wider uppercase">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Continuous Learning</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            WORKSHOPS & COURSES
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Specialized training programs, intensive workshops, and hands-on masterclasses completed to stay at the cutting edge of editing & motion design.
          </p>
        </div>

        {/* Workshops Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {workshopsList.map((item, idx) => (
            <motion.div
              key={item.title + item.date}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className={`glass-card glass-card-hover rounded-2xl p-6 relative flex flex-col justify-between border ${item.accentColor}`}
            >
              <div className="space-y-4">
                
                {/* Header Badge */}
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="flex items-center gap-1 text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-[#FF6B00]" />
                    {item.date}
                  </span>
                  <span className="flex items-center gap-1 text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-[#00F0FF]" />
                    {item.location}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-[#FF6B00] transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-slate-300 text-sm font-medium mt-1">
                    <Award className="w-4 h-4 text-[#FF6B00]" />
                    <span>{item.provider}</span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-2.5 pt-4 border-t border-white/10">
                  {item.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools Tags */}
              <div className="pt-6 mt-6 border-t border-white/10 flex flex-wrap gap-2">
                {item.tools.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-mono font-medium text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

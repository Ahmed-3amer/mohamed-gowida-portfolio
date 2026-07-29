import React from 'react';
import { motion } from 'framer-motion';
import { User, GraduationCap, MapPin, Award, Sparkles, Film, CheckCircle2, HeartHandshake } from 'lucide-react';

export default function About() {
  const educationList = [
    {
      institution: 'Information Technology Institute (ITI)',
      program: 'Intensive Code Camp Scholarship',
      track: 'Track: Motion Graphic',
      period: 'Mar 2023 – Aug 2023',
      description:
        "In ITI's Motion Graphics track, I collaborated with industry professionals, gaining hands-on experience. I honed skills in animation, storyboarding, character design, and Adobe After Effects through mentored projects.",
    },
    {
      institution: 'Mansoura University',
      program: 'Bachelor of Science (BSc)',
      track: 'Major: Information System (IS)',
      period: 'Sep 2015 – Jul 2019',
      grade: 'Graduation Project Grade: Excellent',
      description:
        'Foundational degree in Information Systems, strengthening analytical problem-solving, digital media logic, and technical workflow efficiency.',
    },
  ];

  return (
    <section id="about" className="py-24 relative bg-[#080a0f] overflow-hidden">
      {/* Background Ambient Orbs */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] ambient-glow-amber opacity-20 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[450px] h-[450px] ambient-glow-cyan opacity-15 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10141d] border border-white/10 text-[#FF6B00] text-xs font-mono tracking-wider uppercase">
            <User className="w-3.5 h-3.5" />
            <span>About Mohamed Gowida</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            THE ARTIST BEHIND <br />
            <span className="text-gradient-amber">THE MOTION & CUTS</span>
          </h2>
        </div>

        {/* Top Grid: Profile Picture & Bio Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Left Column: Client Profile Photo in Glassmorphic Frame (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            {/* Ambient backlight glow */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#FF6B00]/40 via-[#00F0FF]/30 to-[#FF6B00]/20 rounded-3xl blur-2xl opacity-70 animate-pulse pointer-events-none" />

            {/* Photo Container */}
            <div className="relative rounded-3xl overflow-hidden bg-[#10141d] border border-white/20 p-3 shadow-2xl group">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#080a0f]">
                <img
                  src="/profile.png"
                  alt="Mohamed Gowida - Video Editor & Motion Graphics Artist"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-105 contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080a0f] via-transparent to-transparent opacity-80" />
                
                {/* Floating Badge on Photo */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#10141d]/85 backdrop-blur-md border border-white/15 text-white flex items-center justify-between">
                  <div>
                    <h4 className="font-display text-sm font-bold text-white">Mohamed Gowida</h4>
                    <p className="text-[11px] text-[#FF6B00] font-mono font-medium">Video Editor & Motion Artist</p>
                  </div>
                  <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio Narrative & Creative Philosophy (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-4">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Passionate Video Editor & Motion Graphic Designer
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Ambitious and dedicated video editor & motion graphic designer with a strong passion for creating visually striking designs. Seeking a dynamic position to apply creative skills in a professional setting, eager to contribute fresh ideas while utilizing deep knowledge of design principles and industry-standard software.
              </p>

              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Committed to delivering high-quality designs and videos that effectively communicate clients' messages, elevate brand storytelling, and contribute to organizational growth across Saudi Arabia, Egypt, and international markets.
              </p>
            </div>

            {/* Bullet Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#10141d] border border-white/10 flex items-center gap-3">
                <Film className="w-5 h-5 text-[#FF6B00]" />
                <span className="text-xs sm:text-sm font-medium text-slate-200">Commercial & Promo Edits</span>
              </div>

              <div className="p-4 rounded-xl bg-[#10141d] border border-white/10 flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-[#00F0FF]" />
                <span className="text-xs sm:text-sm font-medium text-slate-200">2D/3D Motion Animation</span>
              </div>

              <div className="p-4 rounded-xl bg-[#10141d] border border-white/10 flex items-center gap-3">
                <MapPin className="w-5 h-5 text-emerald-400" />
                <span className="text-xs sm:text-sm font-medium text-slate-200">Khobar, KSA & Egypt</span>
              </div>

              <div className="p-4 rounded-xl bg-[#10141d] border border-white/10 flex items-center gap-3">
                <HeartHandshake className="w-5 h-5 text-purple-400" />
                <span className="text-xs sm:text-sm font-medium text-slate-200">Agency & Freelance Work</span>
              </div>
            </div>

            {/* Philosophy Note */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-[#10141d] to-[#161c28] border border-[#FF6B00]/30 shadow-xl space-y-2">
              <span className="text-xs font-mono text-[#FF6B00] uppercase tracking-wider block">Creative Philosophy</span>
              <p className="text-xs sm:text-sm text-slate-300 italic leading-relaxed">
                "Combining technical software mastery with creative storytelling to transform raw footage and static concepts into engaging visual experiences."
              </p>
            </div>

          </motion.div>

        </div>

        {/* Bottom Section: Education & Credentials */}
        <div className="pt-12 border-t border-white/10 space-y-8">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#00F0FF]/10 border border-[#00F0FF]/30 text-[#00F0FF]">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-white">Education & Credentials</h3>
              <p className="text-xs sm:text-sm text-slate-400">Formal academic background and specialized intensive tracks</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {educationList.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 space-y-4 border border-white/10"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#00F0FF] bg-[#00F0FF]/10 border border-[#00F0FF]/30 px-3 py-1 rounded-md">
                    {edu.period}
                  </span>
                  {edu.grade && (
                    <span className="text-xs font-mono text-emerald-400 font-semibold flex items-center gap-1">
                      <Award className="w-4 h-4" />
                      {edu.grade}
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="font-display text-xl font-bold text-white">{edu.institution}</h4>
                  <p className="text-sm font-semibold text-[#FF6B00] mt-0.5">{edu.program}</p>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">{edu.track}</p>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-3 border-t border-white/10">
                  {edu.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

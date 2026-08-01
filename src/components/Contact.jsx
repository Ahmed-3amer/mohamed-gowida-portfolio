import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageSquare, ArrowUpRight, MessageCircle, PhoneCall, Globe } from 'lucide-react';

// Custom SVG Icon for LinkedIn
const LinkedInIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

export default function Contact() {
  const contactDetails = [
    {
      icon: Mail,
      label: 'Direct Email',
      value: 'mohamedhamdy.gweda@gmail.com',
      href: 'mailto:mohamedhamdy.gweda@gmail.com',
      color: 'text-[#FF6B00] bg-[#FF6B00]/10 border-[#FF6B00]/30',
      hoverBorder: 'hover:border-[#FF6B00]/50',
    },
    {
      icon: PhoneCall,
      label: 'Mobile Phone (KSA)',
      value: '(+966) 53 991 0868',
      href: 'tel:+966539910868',
      color: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
      hoverBorder: 'hover:border-amber-500/50',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp (Egypt)',
      value: '01095951141',
      href: 'https://wa.me/201095951141',
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
      hoverBorder: 'hover:border-emerald-500/50',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp (KSA)',
      value: '(+966) 53 991 0868',
      href: 'https://wa.me/966539910868',
      color: 'text-[#00F0FF] bg-[#00F0FF]/10 border-[#00F0FF]/30',
      hoverBorder: 'hover:border-[#00F0FF]/50',
    },
    {
      icon: LinkedInIcon,
      label: 'LinkedIn Profile',
      value: 'in/moahmmedhamdy97',
      href: 'https://www.linkedin.com/in/moahmmedhamdy97/',
      color: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
      hoverBorder: 'hover:border-blue-500/50',
    },
    {
      icon: MapPin,
      label: 'Current Location',
      value: 'Khobar, KSA & Egypt',
      subValue: 'Available for Remote & On-Site Projects',
      color: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
      hoverBorder: 'hover:border-purple-500/50',
    },
  ];

  return (
    <section id="contact" className="py-24 relative bg-[#080a0f] overflow-hidden">
      {/* Ambient background light */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] ambient-glow-amber opacity-20 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10141d] border border-white/10 text-[#FF6B00] text-xs font-mono tracking-wider uppercase">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            LET'S CREATE SOMETHING <br />
            <span className="text-gradient-amber">EXTRAORDINARY.</span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Whether you need high-impact commercial video editing, 2D/3D motion graphics, or promo cuts — I'm ready to bring your vision to life.
          </p>
        </div>

        {/* 6 Direct Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {contactDetails.map((item, idx) => {
            const IconComp = item.icon;
            const CardWrapper = item.href ? 'a' : 'div';
            
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <CardWrapper
                  {...(item.href ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className={`glass-card glass-card-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between h-full border border-white/10 ${item.hoverBorder} group relative overflow-hidden`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`p-3 rounded-xl border ${item.color} group-hover:scale-110 transition-transform`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                      {item.href && (
                        <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      )}
                    </div>

                    <div>
                      <span className="text-xs font-mono text-slate-400 block mb-1">{item.label}</span>
                      <strong className="text-sm sm:text-base font-bold text-white group-hover:text-[#FF6B00] transition-colors block break-words">
                        {item.value}
                      </strong>
                      {item.subValue && (
                        <span className="text-xs text-slate-400 mt-1 block font-normal">{item.subValue}</span>
                      )}
                    </div>
                  </div>
                </CardWrapper>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

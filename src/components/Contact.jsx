import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageSquare, ArrowUpRight } from 'lucide-react';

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
      icon: Phone,
      label: 'Phone & WhatsApp',
      value: '(+966) 53 991 0868',
      href: 'https://wa.me/966539910868',
      color: 'text-[#00F0FF] bg-[#00F0FF]/10 border-[#00F0FF]/30',
      hoverBorder: 'hover:border-[#00F0FF]/50',
    },
    {
      icon: MapPin,
      label: 'Current Location',
      value: 'Khobar, Saudi Arabia & Egypt',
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

        {/* 3 Centered Direct Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {contactDetails.map((item, idx) => {
            const IconComp = item.icon;
            const CardWrapper = item.href ? 'a' : 'div';
            
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <CardWrapper
                  {...(item.href ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className={`glass-card glass-card-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full border border-white/10 ${item.hoverBorder} group relative overflow-hidden`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`p-3.5 rounded-xl border ${item.color} group-hover:scale-110 transition-transform`}>
                        <IconComp className="w-6 h-6" />
                      </div>
                      {item.href && (
                        <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      )}
                    </div>

                    <div>
                      <span className="text-xs font-mono text-slate-400 block mb-1">{item.label}</span>
                      <strong className="text-base sm:text-lg font-bold text-white group-hover:text-[#FF6B00] transition-colors block break-words">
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

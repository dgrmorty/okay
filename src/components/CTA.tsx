"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import MagneticButton from "./MagneticButton";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";

export default function CTA() {
  return (
    <section id="contact" className="relative py-20 sm:py-28 lg:py-32 overflow-hidden bg-surface">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-[0.08]"
      >
        <source src="/assets/kiddy2.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-surface via-surface/60 to-surface" />
      <div className="absolute inset-0 bg-gradient-to-r from-cherry-900/10 via-transparent to-cherry-900/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] max-w-[600px] h-[40vw] max-h-[300px] bg-cherry-600/[0.04] rounded-full blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <AnimatedSection direction="left">
            <p className="text-[12px] sm:text-[13px] font-medium text-cherry-400/80 tracking-[0.2em] uppercase mb-5 sm:mb-6">
              Начните сейчас
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[3.5rem] font-bold tracking-[-0.035em] leading-[1.1] mb-5 sm:mb-6">
              <span className="gradient-text-white">Первое занятие — </span>
              <span className="gradient-text-cherry">бесплатно</span>
            </h2>
            <p className="text-[15px] sm:text-[17px] text-white/25 mb-8 sm:mb-10 max-w-md leading-relaxed">
              Запишите ребёнка на пробное занятие. Познакомимся, создадим первый проект
              и подберём программу.
            </p>
            <MagneticButton>
              <a
                href="tel:+375291234567"
                className="group inline-flex items-center gap-2.5 px-7 sm:px-9 py-3.5 sm:py-4 rounded-full bg-cherry-600 text-white font-semibold text-[15px] sm:text-[17px] hover:bg-cherry-500 transition-all animate-pulse-glow active:scale-[0.97]"
              >
                Записаться
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
              </a>
            </MagneticButton>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <div className="space-y-3">
              {[
                { icon: Phone, label: "Телефон", value: "+375 (29) 123-45-67", href: "tel:+375291234567" },
                { icon: Mail, label: "Email", value: "info@kiddy.by", href: "mailto:info@kiddy.by" },
                { icon: MapPin, label: "Адрес", value: "г. Минск", href: "#" },
              ].map((item, i) => (
                <motion.a
                  key={i}
                  href={item.href}
                  whileHover={{ x: 3 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-center gap-4 sm:gap-5 p-4 sm:p-5 rounded-xl border border-white/[0.04] hover:border-white/[0.08] transition-all duration-500 active:scale-[0.99]"
                >
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-cherry-600/[0.06] flex items-center justify-center shrink-0 group-hover:bg-cherry-600/[0.1] transition-colors">
                    <item.icon size={16} strokeWidth={1.5} className="text-cherry-400/60" />
                  </div>
                  <div>
                    <p className="text-[10px] sm:text-[11px] text-white/15 uppercase tracking-wider mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-white/60 text-[14px] sm:text-[15px] font-medium">{item.value}</p>
                  </div>
                </motion.a>
              ))}

              <div className="flex flex-wrap gap-2 pt-3 sm:pt-4">
                {["Instagram", "Telegram", "YouTube"].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="px-3.5 py-2 rounded-lg border border-white/[0.04] text-white/20 text-[12px] sm:text-[13px] font-medium hover:border-white/[0.08] hover:text-white/40 transition-all active:scale-95"
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

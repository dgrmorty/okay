"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-surface grain">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-[0.12]"
      >
        <source src="/assets/kiddy.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-surface/80 via-surface/40 to-surface" />
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-surface/60" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[900px] h-[50vw] max-h-[500px] bg-cherry-600/[0.03] rounded-full blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-6 pt-28 sm:pt-32 pb-20 sm:pb-28 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/[0.06] text-white/40 text-[12px] sm:text-[13px] tracking-wide mb-8 sm:mb-12"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cherry-500" />
          IT-школа для детей · Минск
        </motion.div>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2rem,8vw,6rem)] font-bold tracking-[-0.045em] leading-[1] mb-6 sm:mb-8"
          >
            <span className="gradient-text-white block">Место, где дети</span>
            <span className="gradient-text-cherry">создают будущее</span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="text-[15px] sm:text-lg text-white/30 max-w-xl mx-auto leading-relaxed mb-10 sm:mb-14 px-2"
        >
          Программирование, 3D, искусственный интеллект и геймдев.
          Реальные проекты с первого занятия.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
        >
          <MagneticButton>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 px-7 sm:px-9 py-3.5 sm:py-4 rounded-full bg-cherry-600 text-white font-semibold text-[15px] sm:text-[17px] transition-all hover:bg-cherry-500 active:scale-[0.97] animate-pulse-glow"
            >
              Записаться бесплатно
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </a>
          </MagneticButton>
          <a
            href="#courses"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-white/40 font-medium text-[15px] sm:text-[17px] hover:text-white/60 transition-colors"
          >
            <Play size={14} className="fill-white/40" />
            Программа обучения
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="flex items-center justify-center gap-8 sm:gap-16 mt-16 sm:mt-28"
        >
          {[
            { value: "500+", label: "учеников" },
            { value: "4", label: "уровня" },
            { value: "98%", label: "рекомендуют" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-xl sm:text-3xl font-semibold text-white/80 tracking-tight">
                {stat.value}
              </div>
              <div className="text-[11px] sm:text-[13px] text-white/20 mt-1 tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 z-10 hidden sm:block"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-white/10 flex justify-center pt-1.5"
        >
          <div className="w-0.5 h-1.5 rounded-full bg-white/20" />
        </motion.div>
      </motion.div>
    </section>
  );
}

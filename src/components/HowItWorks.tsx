"use client";

import AnimatedSection from "./AnimatedSection";
import { CalendarCheck, ListChecks, Layers, Award } from "lucide-react";

const steps = [
  {
    icon: CalendarCheck, number: "01", title: "Пробное занятие",
    description: "Бесплатно. Знакомство, первый мини-проект, подбор уровня.",
  },
  {
    icon: ListChecks, number: "02", title: "Выбор программы",
    description: "Уровень и расписание по возрасту и интересам ребёнка.",
  },
  {
    icon: Layers, number: "03", title: "Проекты каждое занятие",
    description: "Игры, сайты, боты, 3D — осязаемый результат каждый раз.",
  },
  {
    icon: Award, number: "04", title: "Портфолио и сертификат",
    description: "К концу курса — портфолио реальных проектов и навыки.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-20 sm:py-28 lg:py-32 bg-surface grain">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 relative z-10">
        <AnimatedSection className="text-center mb-12 sm:mb-16 lg:mb-20">
          <p className="text-[12px] sm:text-[13px] font-medium text-cherry-500/80 tracking-[0.2em] uppercase mb-4 sm:mb-5">
            Процесс
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] gradient-text-white">
            Как всё устроено
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {steps.map((step, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="group h-full p-5 sm:p-7 rounded-2xl border border-white/[0.04] hover:border-white/[0.08] bg-surface-raised/50 transition-all duration-700">
                <div className="flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-6">
                  <step.icon size={18} strokeWidth={1.5} className="text-cherry-400/60" />
                  <span className="text-[11px] sm:text-[12px] font-mono text-white/15 tracking-wider">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-[14px] sm:text-[17px] font-semibold text-white/90 mb-2 sm:mb-3 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-white/25 text-[13px] sm:text-[15px] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

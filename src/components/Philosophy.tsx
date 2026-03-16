"use client";

import AnimatedSection from "./AnimatedSection";
import TiltCard from "./TiltCard";
import { Lightbulb, Target, Puzzle, Gamepad2 } from "lucide-react";

const cards = [
  {
    icon: Lightbulb,
    title: "Ребёнок = создатель",
    description:
      "Мы не даём готовые ответы. Ребёнок создаёт проекты сам — мы направляем.",
    iconColor: "text-amber-400/80",
  },
  {
    icon: Target,
    title: "Каждое занятие = результат",
    description:
      "После каждого урока — игра, сайт, 3D-модель или программа. Всегда.",
    iconColor: "text-cherry-400/80",
  },
  {
    icon: Puzzle,
    title: "Проекты вместо теории",
    description:
      "Минимум лекций. Максимум практики. Реальные проекты с первого дня.",
    iconColor: "text-violet-400/80",
  },
  {
    icon: Gamepad2,
    title: "Обучение через игры",
    description:
      "Геймификация, челленджи, соревнования. Программирование как приключение.",
    iconColor: "text-emerald-400/80",
  },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="relative py-20 sm:py-28 lg:py-32 bg-surface grain">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 relative z-10">
        <AnimatedSection className="text-center mb-12 sm:mb-16 lg:mb-20">
          <p className="text-[12px] sm:text-[13px] font-medium text-cherry-500/80 tracking-[0.2em] uppercase mb-4 sm:mb-5">
            Подход
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] gradient-text-white">
            Философия Kiddy
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {cards.map((card, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <TiltCard className="h-full" tiltAmount={5}>
                <div className="group h-full p-5 sm:p-7 rounded-2xl border border-white/[0.04] hover:border-white/[0.08] bg-surface-raised/50 transition-all duration-700">
                  <card.icon
                    size={20}
                    strokeWidth={1.5}
                    className={`${card.iconColor} mb-5 sm:mb-8`}
                  />
                  <h3 className="text-[14px] sm:text-[17px] font-semibold text-white/90 mb-2 sm:mb-3 tracking-tight">
                    {card.title}
                  </h3>
                  <p className="text-white/25 leading-relaxed text-[13px] sm:text-[15px]">
                    {card.description}
                  </p>
                </div>
              </TiltCard>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

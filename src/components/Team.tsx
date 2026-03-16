"use client";

import AnimatedSection from "./AnimatedSection";
import TiltCard from "./TiltCard";
import Image from "next/image";
import { Code2, Gamepad2, Box, Globe } from "lucide-react";

const team = [
  { name: "Алексей Петров", role: "Python · AI · Боты", experience: "8 лет", photo: "/images/team-1.jpg", icon: Code2 },
  { name: "Мария Соколова", role: "Геймдев · Scratch · Godot", experience: "6 лет", photo: "/images/team-2.jpg", icon: Gamepad2 },
  { name: "Дмитрий Волков", role: "3D · Blender · Анимация", experience: "7 лет", photo: "/images/team-3.jpg", icon: Box },
  { name: "Анна Кузнецова", role: "Web · HTML/CSS · React", experience: "5 лет", photo: "/images/team-4.jpg", icon: Globe },
];

export default function Team() {
  return (
    <section id="team" className="relative py-20 sm:py-28 lg:py-32 bg-surface grain">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 relative z-10">
        <AnimatedSection className="text-center mb-12 sm:mb-16 lg:mb-20">
          <p className="text-[12px] sm:text-[13px] font-medium text-cherry-500/80 tracking-[0.2em] uppercase mb-4 sm:mb-5">
            Команда
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] gradient-text-white">
            Преподаватели
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {team.map((member, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <TiltCard className="h-full" tiltAmount={4}>
                <div className="group h-full rounded-2xl border border-white/[0.04] hover:border-white/[0.08] bg-surface-raised/50 overflow-hidden transition-all duration-700">
                  <div className="relative h-40 sm:h-60 overflow-hidden">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-raised via-transparent to-transparent" />
                  </div>

                  <div className="p-4 sm:p-6 pt-3 sm:pt-4">
                    <h3 className="text-[13px] sm:text-[16px] font-semibold text-white/90 tracking-tight mb-1">
                      {member.name}
                    </h3>
                    <p className="text-cherry-400/60 text-[11px] sm:text-[13px] font-medium mb-0.5 sm:mb-1">
                      {member.role}
                    </p>
                    <p className="text-white/15 text-[10px] sm:text-[12px]">
                      Опыт {member.experience}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

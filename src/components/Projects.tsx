"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import AnimatedSection from "./AnimatedSection";
import { ChevronLeft, ChevronRight } from "lucide-react";

const projects = [
  { title: "Космический шутер", author: "Максим, 12 лет", tool: "Godot Engine", image: "/images/project-1.jpg" },
  { title: "3D-модель робота", author: "Алиса, 10 лет", tool: "Blender", image: "/images/project-2.jpg" },
  { title: "Приключения кота", author: "Артём, 9 лет", tool: "Scratch", image: "/images/project-3.jpg" },
  { title: "Чат-бот помощник", author: "София, 14 лет", tool: "Python · AI", image: "/images/project-4.jpg" },
  { title: "Сайт-портфолио", author: "Даниил, 15 лет", tool: "React", image: "/images/project-5.jpg" },
  { title: "Мобильное приложение", author: "Ева, 16 лет", tool: "React Native", image: "/images/project-6.jpg" },
];

export default function Projects() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const cardW = window.innerWidth < 640 ? 270 : 400;
    scrollRef.current.scrollBy({ left: dir === "left" ? -cardW : cardW, behavior: "smooth" });
  };

  return (
    <section id="projects" className="relative py-20 sm:py-28 lg:py-32 bg-surface overflow-hidden grain">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 relative z-10">
        <AnimatedSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14">
          <div>
            <p className="text-[12px] sm:text-[13px] font-medium text-cherry-500/80 tracking-[0.2em] uppercase mb-4 sm:mb-5">
              Портфолио
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] gradient-text-white">
              Проекты учеников
            </h2>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => scroll("left")}
              className="p-2.5 sm:p-3 rounded-xl border border-white/[0.06] hover:border-white/[0.1] transition-all text-white/30 hover:text-white/60 active:scale-95"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-2.5 sm:p-3 rounded-xl bg-cherry-600/80 hover:bg-cherry-600 transition-all text-white active:scale-95"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </AnimatedSection>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-3 sm:gap-4 overflow-x-auto hide-scrollbar px-5 sm:px-6 pb-2 snap-x snap-mandatory relative z-10 -webkit-overflow-scrolling-touch"
        style={{ paddingLeft: "max(1.25rem, calc((100vw - 72rem) / 2 + 1.5rem))" }}
      >
        {projects.map((project, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="group relative shrink-0 w-[260px] sm:w-[340px] rounded-2xl border border-white/[0.04] hover:border-white/[0.08] bg-surface-raised/50 overflow-hidden transition-colors duration-700 snap-start"
          >
            <div className="relative h-36 sm:h-48 overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-raised via-transparent to-transparent opacity-80" />
              <span className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg bg-black/30 backdrop-blur-md text-[10px] sm:text-[11px] font-medium text-white/60 border border-white/[0.06]">
                {project.tool}
              </span>
            </div>

            <div className="p-4 sm:p-5 pt-2.5 sm:pt-3">
              <h3 className="text-[14px] sm:text-[16px] font-semibold text-white/90 tracking-tight mb-2 sm:mb-3">
                {project.title}
              </h3>
              <span className="text-[12px] sm:text-[13px] text-white/20">{project.author}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

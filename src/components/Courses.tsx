"use client";

import { useState } from "react";
import Image from "next/image";
import AnimatedSection from "./AnimatedSection";
import TiltCard from "./TiltCard";
import CourseModal from "./CourseModal";
import { Monitor, Gamepad2, Code2, Rocket, ArrowUpRight } from "lucide-react";

export interface Course {
  id: number;
  level: number;
  grade: string;
  title: string;
  subtitle: string;
  icon: typeof Monitor;
  gradient: string;
  glowColor: string;
  modalImage: string;
  topics: string[];
  projects: string[];
  duration: string;
  description: string;
}

const courses: Course[] = [
  {
    id: 1, level: 1, grade: "3–4 класс",
    title: "Я управляю компьютером", subtitle: "Первые шаги в IT-мире",
    icon: Monitor, gradient: "from-sky-500 to-blue-600", glowColor: "rgba(56,189,248,0.08)",
    modalImage: "/images/modal-level-1.jpg",
    topics: ["Scratch — визуальное программирование", "Blender — основы 3D-моделирования", "Tilda — создание простых сайтов", "Логика и алгоритмическое мышление"],
    projects: ["Анимированная открытка", "Простая 2D-игра в Scratch", "3D-модель любимого персонажа", "Персональная веб-страница"],
    duration: "9 месяцев · 36 занятий",
    description: "Знакомство с IT через творчество: анимации, 3D-модели и первые сайты.",
  },
  {
    id: 2, level: 2, grade: "5–6 класс",
    title: "Я делаю игры", subtitle: "Создание игр и контента",
    icon: Gamepad2, gradient: "from-cherry-500 to-rose-600", glowColor: "rgba(196,30,58,0.08)",
    modalImage: "/images/modal-level-2.jpg",
    topics: ["Construct 3 — создание полноценных игр", "Python — основы текстового кода", "YouTube — съёмка и монтаж видео", "Дизайн персонажей и пиксель-арт"],
    projects: ["Платформер с несколькими уровнями", "Мини-фильм или ролик", "Набор спрайтов для своей игры", "Калькулятор на Python"],
    duration: "9 месяцев · 36 занятий",
    description: "От блоков к реальному коду. Собственные игры, видео и медиа-контент.",
  },
  {
    id: 3, level: 3, grade: "7–8 класс",
    title: "Я почти как разработчик", subtitle: "Серьёзные инструменты",
    icon: Code2, gradient: "from-violet-500 to-purple-600", glowColor: "rgba(139,92,246,0.08)",
    modalImage: "/images/modal-level-3.jpg",
    topics: ["Python — продвинутое программирование", "Godot Engine — разработка 2D/3D-игр", "Искусственный интеллект — основы AI", "Боты и автоматизация"],
    projects: ["2D/3D-игра на Godot Engine", "Telegram-бот с AI", "Парсер данных на Python", "Автоматизация рутинных задач"],
    duration: "9 месяцев · 36 занятий",
    description: "Глубокое программирование. Сложные проекты, AI и полноценные игры.",
  },
  {
    id: 4, level: 4, grade: "9–10 класс",
    title: "Я готов к профессии", subtitle: "Профессиональный уровень",
    icon: Rocket, gradient: "from-amber-500 to-orange-600", glowColor: "rgba(245,158,11,0.08)",
    modalImage: "/images/modal-level-4.jpg",
    topics: ["GitHub и VS Code — проф. инструменты", "React Native — мобильная разработка", "Стартап-лаборатория", "Портфолио для поступления"],
    projects: ["Мобильное приложение", "Стартап-проект: от идеи до MVP", "Открытый проект на GitHub", "Личный сайт-портфолио"],
    duration: "9 месяцев · 36 занятий",
    description: "Профессиональные инструменты, мобильная разработка и запуск стартапа.",
  },
];

export default function Courses() {
  const [selected, setSelected] = useState<Course | null>(null);

  return (
    <>
      <section id="courses" className="relative py-20 sm:py-28 lg:py-32 bg-surface grain">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 relative z-10">
          <AnimatedSection className="text-center mb-12 sm:mb-16 lg:mb-20">
            <p className="text-[12px] sm:text-[13px] font-medium text-cherry-500/80 tracking-[0.2em] uppercase mb-4 sm:mb-5">
              Программа
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] gradient-text-white mb-4 sm:mb-5">
              4 уровня роста
            </h2>
            <p className="text-[15px] sm:text-[17px] text-white/25 max-w-lg mx-auto leading-relaxed">
              От первых шагов до профессиональной разработки
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
            {courses.map((course, i) => (
              <AnimatedSection key={course.id} delay={i * 0.08}>
                <TiltCard className="h-full" tiltAmount={4}>
                  <button
                    onClick={() => setSelected(course)}
                    className="relative w-full h-full text-left overflow-hidden rounded-2xl border border-white/[0.04] hover:border-white/[0.08] transition-all duration-700 group"
                  >
                    {/* Background image — darkened like CTA video */}
                    <div className="absolute inset-0">
                      <Image
                        src={course.modalImage}
                        alt=""
                        fill
                        className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-surface/80 group-hover:bg-surface/70 transition-colors duration-700" />
                      <div className={`absolute inset-0 bg-gradient-to-br ${course.gradient} opacity-[0.04] group-hover:opacity-[0.08] transition-opacity duration-700`} />
                    </div>

                    <div className="relative z-10 p-6 sm:p-8 lg:p-10">
                      <div className="flex items-start justify-between mb-5 sm:mb-8">
                        <div className="flex items-center gap-3 sm:gap-4">
                          <div
                            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br ${course.gradient} flex items-center justify-center opacity-80`}
                          >
                            <course.icon size={18} className="text-white sm:hidden" />
                            <course.icon size={20} className="text-white hidden sm:block" />
                          </div>
                          <div>
                            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] text-white/20">
                              Уровень {course.level}
                            </span>
                            <span className="block text-[11px] sm:text-[12px] text-white/15 mt-0.5">
                              {course.grade}
                            </span>
                          </div>
                        </div>
                        <ArrowUpRight
                          size={16}
                          className="text-white/10 group-hover:text-cherry-400/60 transition-colors duration-500 mt-1 sm:size-[18px]"
                        />
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white/90 mb-2">
                        {course.title}
                      </h3>
                      <p className="text-white/25 text-[13px] sm:text-[15px] mb-5 sm:mb-8 leading-relaxed">
                        {course.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {course.topics.map((topic, j) => (
                          <span
                            key={j}
                            className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg text-[11px] sm:text-[12px] font-medium text-white/25 border border-white/[0.04]"
                          >
                            {topic.split("—")[0].trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>

                </TiltCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CourseModal course={selected} onClose={() => setSelected(null)} />
    </>
  );
}

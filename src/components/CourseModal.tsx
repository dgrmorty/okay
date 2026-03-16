"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Clock, GraduationCap, CheckCircle2, Folder } from "lucide-react";
import Image from "next/image";
import type { Course } from "./Courses";
import { useEffect } from "react";

interface Props {
  course: Course | null;
  onClose: () => void;
}

export default function CourseModal({ course, onClose }: Props) {
  useEffect(() => {
    if (course) {
      document.body.style.overflow = "hidden";
      const handleEsc = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleEsc);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleEsc);
      };
    }
    return () => { document.body.style.overflow = ""; };
  }, [course, onClose]);

  return (
    <AnimatePresence>
      {course && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-6"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/85 backdrop-blur-2xl" />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ type: "spring", damping: 35, stiffness: 400 }}
            className="relative w-full sm:max-w-2xl max-h-[92vh] sm:max-h-[88vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-surface-card border-t sm:border border-white/[0.06] shadow-2xl hide-scrollbar"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-40 sm:h-56 overflow-hidden rounded-t-2xl">
              <Image
                src={course.modalImage}
                alt={course.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-card via-surface-card/60 to-transparent" />
              <button
                onClick={onClose}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-md transition-colors text-white/60 hover:text-white z-10"
              >
                <X size={16} />
              </button>

              <div className="absolute bottom-4 left-5 right-5 sm:bottom-6 sm:left-8 sm:right-8 z-10">
                <div className="flex items-center gap-2.5 sm:gap-3 mb-2 sm:mb-3">
                  <div
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gradient-to-br ${course.gradient} flex items-center justify-center opacity-80`}
                  >
                    <course.icon size={14} className="text-white sm:hidden" />
                    <course.icon size={16} className="text-white hidden sm:block" />
                  </div>
                  <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.15em] text-white/40">
                    Уровень {course.level} · {course.grade}
                  </span>
                </div>
                <h3 className="text-xl sm:text-3xl font-bold text-white tracking-tight">
                  {course.title}
                </h3>
              </div>
            </div>

            <div className="p-5 sm:p-10 pt-5 sm:pt-6">
              <p className="text-white/30 leading-relaxed mb-6 sm:mb-8 text-[14px] sm:text-[15px]">
                {course.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-6 sm:mb-8 pb-6 sm:pb-8 border-b border-white/[0.04]">
                <div className="flex items-center gap-2 text-[13px] sm:text-[14px] text-white/30">
                  <Clock size={14} className="text-cherry-400/70" />
                  {course.duration}
                </div>
                <div className="flex items-center gap-2 text-[13px] sm:text-[14px] text-white/30">
                  <GraduationCap size={14} className="text-cherry-400/70" />
                  90 мин / занятие
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-10">
                <div>
                  <h4 className="text-[13px] sm:text-[14px] font-semibold text-white/60 mb-3 sm:mb-4 tracking-tight flex items-center gap-2">
                    <CheckCircle2 size={13} className="text-cherry-400/70" />
                    Что изучаем
                  </h4>
                  <div className="space-y-2">
                    {course.topics.map((topic, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.05 }}
                        className="p-3 rounded-xl border border-white/[0.04] bg-white/[0.01]"
                      >
                        <span className="text-[13px] sm:text-[14px] text-white/35">{topic}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[13px] sm:text-[14px] font-semibold text-white/60 mb-3 sm:mb-4 tracking-tight flex items-center gap-2">
                    <Folder size={13} className="text-cherry-400/70" />
                    Проекты
                  </h4>
                  <div className="space-y-2">
                    {course.projects.map((project, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 + i * 0.05 }}
                        className="flex items-start gap-2.5 p-3 rounded-xl border border-white/[0.04] bg-white/[0.01]"
                      >
                        <CheckCircle2 size={12} className="text-emerald-400/60 mt-0.5 shrink-0" />
                        <span className="text-[13px] sm:text-[14px] text-white/35">{project}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href="#contact"
                onClick={onClose}
                className="block w-full text-center px-6 py-3.5 sm:py-4 rounded-full bg-cherry-600 text-white font-semibold text-[15px] sm:text-[16px] hover:bg-cherry-500 transition-all active:scale-[0.98] glow-cherry-sm"
              >
                Записаться на пробное занятие
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

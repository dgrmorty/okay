"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { Plus } from "lucide-react";

const faqs = [
  { q: "С какого возраста можно начать?", a: "С 8 лет (3-й класс). Первый уровень специально разработан для самых юных — визуальное программирование и игровой подход." },
  { q: "Нужен ли опыт программирования?", a: "Нет. Начинаем с основ. Каждый ученик двигается в своём темпе." },
  { q: "Какое оборудование нужно?", a: "Для онлайн — компьютер и интернет. Для офлайн — всё предоставляет школа." },
  { q: "Сколько длится занятие?", a: "90 минут с перерывом. Достаточно, чтобы погрузиться и завершить мини-проект." },
  { q: "Можно ли пропускать?", a: "Да. Пропущенное можно отработать с другой группой или получить запись." },
  { q: "Как проходит пробное занятие?", a: "Бесплатно. Ребёнок создаёт первый мини-проект, а мы подбираем уровень. Без обязательств." },
  { q: "Выдаётся ли сертификат?", a: "Да. После каждого уровня — сертификат и портфолио проектов." },
  { q: "Есть ли семейные скидки?", a: "При обучении 2+ детей из одной семьи — скидка 15%. Скидки при оплате за полугодие или год." },
];

function FaqItem({ faq, index }: { faq: (typeof faqs)[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <AnimatedSection delay={index * 0.04}>
      <button
        onClick={() => setOpen(!open)}
        className={`w-full text-left px-5 sm:px-7 py-5 sm:py-6 rounded-xl transition-all duration-500 ${
          open
            ? "bg-surface-raised border border-white/[0.08]"
            : "border border-white/[0.03] hover:border-white/[0.06]"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-[14px] sm:text-[15px] font-medium text-white/70">{faq.q}</h3>
          <motion.div animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.25 }} className="shrink-0">
            <Plus size={15} strokeWidth={1.5} className={open ? "text-cherry-400/80" : "text-white/15"} />
          </motion.div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <p className="text-white/25 leading-relaxed mt-3 sm:mt-4 text-[13px] sm:text-[15px]">
                {faq.a}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </AnimatedSection>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="relative py-20 sm:py-28 lg:py-32 bg-surface grain">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="mx-auto max-w-2xl px-5 sm:px-6 relative z-10">
        <AnimatedSection className="text-center mb-10 sm:mb-14">
          <p className="text-[12px] sm:text-[13px] font-medium text-cherry-500/80 tracking-[0.2em] uppercase mb-4 sm:mb-5">
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] gradient-text-white">
            Вопросы
          </h2>
        </AnimatedSection>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <FaqItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

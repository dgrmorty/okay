"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import AnimatedSection from "./AnimatedSection";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Елена Смирнова", relation: "мама Артёма, 11 лет",
    text: "Сын раньше просто играл в игры, а теперь создаёт свои. После Kiddy он стал увереннее и помогает друзьям делать сайты. Лучшее вложение в его будущее.",
    photo: "/images/review-1.jpg",
  },
  {
    name: "Андрей Козлов", relation: "папа Софии, 9 лет",
    text: "Дочка каждый день ждёт занятий. Преподаватели — профессионалы, которые находят подход к каждому. Результаты видно уже после первого месяца.",
    photo: "/images/review-2.jpg",
  },
  {
    name: "Ольга Новикова", relation: "мама Максима, 13 лет",
    text: "Максим за полгода создал три игры и бота для Telegram. Школа учит не просто программировать — она учит думать и решать задачи.",
    photo: "/images/review-3.jpg",
  },
  {
    name: "Игорь Федоров", relation: "папа Даниила, 14 лет",
    text: "Kiddy дал сыну то, чего не дала обычная школа — мотивацию. Он уже собрал портфолио и мечтает о карьере разработчика.",
    photo: "/images/review-4.jpg",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="relative py-20 sm:py-28 lg:py-32 bg-surface grain">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 relative z-10">
        <AnimatedSection className="text-center mb-12 sm:mb-16 lg:mb-20">
          <p className="text-[12px] sm:text-[13px] font-medium text-cherry-500/80 tracking-[0.2em] uppercase mb-4 sm:mb-5">
            Отзывы
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] gradient-text-white">
            Родители доверяют
          </h2>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
          {reviews.map((review, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="group h-full p-5 sm:p-8 rounded-2xl border border-white/[0.04] hover:border-white/[0.08] bg-surface-raised/50 transition-all duration-700"
              >
                <div className="flex gap-0.5 mb-4 sm:mb-6">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={11} className="text-amber-400/80 fill-amber-400/80" />
                  ))}
                </div>

                <p className="text-white/35 leading-[1.7] mb-6 sm:mb-8 text-[13px] sm:text-[15px]">
                  {review.text}
                </p>

                <div className="flex items-center gap-3">
                  <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-white/[0.06] shrink-0">
                    <Image src={review.photo} alt={review.name} fill className="object-cover" />
                  </div>
                  <div>
                    <p className="text-[13px] sm:text-[14px] font-medium text-white/70">{review.name}</p>
                    <p className="text-[12px] sm:text-[13px] text-white/20">{review.relation}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

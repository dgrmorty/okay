"use client";

import Image from "next/image";

const footerLinks = [
  { title: "Обучение", links: [{ label: "Программа", href: "#courses" }, { label: "Методика", href: "#philosophy" }, { label: "Процесс", href: "#how-it-works" }] },
  { title: "О школе", links: [{ label: "Команда", href: "#team" }, { label: "Проекты", href: "#projects" }, { label: "Отзывы", href: "#reviews" }] },
  { title: "Информация", links: [{ label: "FAQ", href: "#faq" }, { label: "Контакты", href: "#contact" }] },
];

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-white/[0.03]">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-10 sm:py-14">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-12">
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2.5 mb-4 sm:mb-5">
              <Image src="/assets/logo.png" alt="Kiddy" width={28} height={28} className="rounded-lg opacity-80" />
              <span className="text-base sm:text-lg font-semibold text-white/60 tracking-tight">Kiddy</span>
            </a>
            <p className="text-white/15 text-[13px] sm:text-[14px] leading-relaxed max-w-xs">
              IT-школа для детей в Минске. Программирование, 3D, AI и реальные проекты.
            </p>
          </div>

          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="text-[10px] sm:text-[11px] font-semibold text-white/20 uppercase tracking-[0.15em] mb-4 sm:mb-5">
                {col.title}
              </h4>
              <ul className="space-y-2.5 sm:space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-white/15 hover:text-white/35 transition-colors text-[13px] sm:text-[14px]">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 sm:mt-14 pt-5 sm:pt-6 border-t border-white/[0.03] flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3">
          <p className="text-white/8 text-[12px] sm:text-[13px]">© {new Date().getFullYear()} Kiddy</p>
          <p className="text-white/8 text-[12px] sm:text-[13px]">Минск, Беларусь</p>
        </div>
      </div>
    </footer>
  );
}

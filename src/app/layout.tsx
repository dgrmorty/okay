import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#08080c",
};

export const metadata: Metadata = {
  title: "Kiddy — IT-школа для детей в Минске",
  description:
    "Kiddy — место, где дети создают, а не просто учатся. Программирование, 3D, AI и реальные проекты для детей от 8 лет.",
  keywords: [
    "IT-школа",
    "программирование для детей",
    "Минск",
    "Scratch",
    "Python",
    "3D моделирование",
  ],
  openGraph: {
    title: "Kiddy — IT-школа для детей в Минске",
    description: "Программирование, 3D, AI и реальные проекты для детей от 8 лет.",
    type: "website",
    locale: "ru_BY",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

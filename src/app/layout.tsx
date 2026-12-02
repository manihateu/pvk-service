import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "ПВК-Сервис — Инженерные системы",
  description:
    "Проектирование, монтаж и обслуживание систем вентиляции, отопления, водоснабжения, водоотведения и автоматизации.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${manrope.variable} h-full`}>
      <body className="min-h-full bg-[#041126] text-[#f4f7fb] antialiased">
        {children}
      </body>
    </html>
  );
}

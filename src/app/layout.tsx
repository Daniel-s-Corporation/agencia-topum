import type { Metadata } from "next";
import { Manrope, Nunito_Sans } from "next/font/google";
import { THEME_BOOT_SCRIPT } from "@/lib/theme";
import "./globals.css";

// Body copy.
const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

// Headings (hero included), labels and buttons.
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TOPUM — Estratégia, conteúdo e tecnologia para pequenos negócios",
  description:
    "Conectamos estratégia de marca, conteúdo e tecnologia para pequenos negócios comunicarem seu valor e oferecerem uma experiência coerente do primeiro contato ao pós-venda.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${nunitoSans.variable} ${manrope.variable} h-full antialiased`}
      // The boot script sets data-theme before React hydrates.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}

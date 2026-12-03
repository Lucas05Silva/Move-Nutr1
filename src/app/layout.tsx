import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

const description =
  "Saúde da Mulher em Londrina/PR: emagrecimento, hipertrofia, performance e zumba com acompanhamento multidisciplinar.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Move & Nutri — Saúde da Mulher",
  description,
  openGraph: {
    title: "Move & Nutri — Saúde da Mulher",
    description,
    type: "website",
    locale: "pt_BR",
  },
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="%230A0806"/><text x="16" y="22" text-anchor="middle" fill="%23C9A25B" font-size="15" font-family="Didot,Georgia,serif" font-style="italic">M&amp;N</text></svg>',
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0806",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body className={`${bodoni.variable} ${manrope.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}

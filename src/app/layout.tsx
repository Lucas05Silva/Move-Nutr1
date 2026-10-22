import type { Metadata, Viewport } from "next";
import { DM_Sans, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["400", "500", "600"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  display: "swap",
  weight: ["400", "500"],
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Move & Nutri — Saúde da Mulher",
  description:
    "Emagrecimento, hipertrofia e acompanhamento multidisciplinar para mulheres. Acelera 30D — programa de 30 dias de transformação.",
  openGraph: {
    title: "Move & Nutri — Saúde da Mulher",
    description:
      "Corpo, saúde e performance. Acompanhamento multidisciplinar para a sua transformação.",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "/logo.jpg", width: 150, height: 150, alt: "Move & Nutri" }],
  },
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="%23B5896C"/><text x="16" y="21" text-anchor="middle" fill="white" font-size="12" font-family="system-ui" font-weight="600">MN</text></svg>',
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F3EBE2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body className={`${sora.variable} ${dmSans.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}

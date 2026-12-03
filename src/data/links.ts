export type IconName = "whatsapp" | "flame" | "layout-grid" | "instagram";

/**
 * Photo of the three partners (hero).
 * Put the file in /public (e.g. /public/socias.jpg) and point here.
 * While it's `null`, the hero shows the "M&N" monogram on an amber background.
 */
export const PARTNERS_PHOTO: string | null = "/socias.jpg";

const WHATSAPP_NUMBER = "554384887011";

const whatsapp = (text: string) =>
  `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;

export interface LinkItem {
  id: string;
  variant: "primary" | "feature" | "default";
  icon: IconName;
  title: string;
  subtitle: string;
  href: string;
  badge?: string;
}

export const pillars = ["Emagrecimento", "Hipertrofia", "Performance", "Zumba"];

export const links: LinkItem[] = [
  {
    id: "whatsapp",
    variant: "primary",
    icon: "whatsapp",
    title: "Fale com a gente",
    subtitle: "Atendimento direto pelo WhatsApp",
    href: whatsapp(
      "Olá! Gostaria de saber mais sobre os programas da Move & Nutri. Podem me ajudar?",
    ),
  },
  {
    id: "acelera",
    variant: "feature",
    icon: "flame",
    title: "Acelera 30D",
    subtitle: "30 dias de transformação guiada",
    href: "https://docs.google.com/forms/d/e/1FAIpQLScHSHb-JK7b41Tx5RNiQ9_RDJEr1tubR9M4rk_1pOtla2B-hA/viewform",
    badge: "Inscrições abertas",
  },
  {
    id: "programas",
    variant: "default",
    icon: "layout-grid",
    title: "Nossos Programas",
    subtitle: "Emagrecimento, hipertrofia, performance e zumba",
    // TODO: swap for the programs page/catalog link when it exists
    href: whatsapp(
      "Olá! Quero conhecer os programas da Move & Nutri (emagrecimento, hipertrofia, performance e zumba).",
    ),
  },
  {
    id: "instagram",
    variant: "default",
    icon: "instagram",
    title: "Instagram",
    subtitle: "@movenutri.oficial",
    href: "https://www.instagram.com/movenutri.oficial/",
  },
];

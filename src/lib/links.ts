export type IconName = "message-circle" | "flame" | "layout-grid" | "instagram";

export interface LinkItem {
  id: string;
  variant: "primary" | "outline";
  icon: IconName;
  title: string;
  subtitle: string;
  href: string;
  highlight?: boolean;
}

export const links: LinkItem[] = [
  {
    id: "whatsapp",
    variant: "primary",
    icon: "message-circle",
    title: "Fale Conosco",
    subtitle: "Tire suas dúvidas pelo WhatsApp",
    href: "https://api.whatsapp.com/send?phone=554384887011&text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20os%20programas%20da%20Move%20%26%20Nutri.%20Podem%20me%20ajudar%3F",
  },
  {
    id: "acelera",
    variant: "outline",
    icon: "flame",
    title: "Acelera 30D",
    subtitle: "Inscreva-se no programa de 30 dias",
    href: "https://docs.google.com/forms/d/e/1FAIpQLScHSHb-JK7b41Tx5RNiQ9_RDJEr1tubR9M4rk_1pOtla2B-hA/viewform",
    highlight: true,
  },
  {
    id: "programas",
    variant: "outline",
    icon: "layout-grid",
    title: "Nossos Programas",
    subtitle: "Conheça todas as nossas soluções",
    href: "{{PROGRAMAS}}",
  },
  {
    id: "instagram",
    variant: "outline",
    icon: "instagram",
    title: "Instagram",
    subtitle: "@movenutri.oficial",
    href: "https://www.instagram.com/movenutri.oficial/",
  },
];

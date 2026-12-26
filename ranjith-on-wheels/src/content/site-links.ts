import type { Both } from "./lang";

export const links: { href: string; label: Both }[] = [
  { href: "/", label: { en: "Home", te: "హోమ్" } },
  { href: "/story", label: { en: "His whole story", te: "పూర్తి కథ" } },
  { href: "/journey", label: { en: "34 country stories", te: "34 దేశాల కథలు" } },
  { href: "/archive", label: { en: "Photographs", te: "ఫోటోలు" } },
  { href: "/record", label: { en: "The record", te: "రికార్డు" } },
  { href: "/visa", label: { en: "On one page, to print", te: "ఒక్క పేజీలో, ప్రింట్‌కు" } },
  { href: "/contact", label: { en: "Write to him", te: "అతనికి రాయండి" } },
];
export const support: { href: string; label: Both } = { href: "/support", label: { en: "Support him", te: "సాయం చేయండి" } };

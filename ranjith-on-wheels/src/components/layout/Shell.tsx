import type { Metadata, Viewport } from "next";
import { Anek_Telugu, Bodoni_Moda, Tiro_Telugu } from "next/font/google";
import type { ReactNode } from "react";
import { Rider } from "@/components/rider/Rider";
import type { Lang } from "@/content/lang";
import { site, siteUrl } from "@/content/site";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { SkipLink } from "./SkipLink";
import "@/app/globals.css";

const title = Tiro_Telugu({ variable: "--font-title", weight: "400", subsets: ["latin"] });
const cover = Bodoni_Moda({ variable: "--font-cover", weight: "500", subsets: ["latin"] });
const body = Anek_Telugu({ variable: "--font-body", subsets: ["latin"] });

export const about = {
  en: `${site.traveller}, a pharmacist from Warangal, has been riding a bicycle around the world since ${site.firstRide}. His whole story, country by country.`,
  te: "వరంగల్‌కు చెందిన ఫార్మసిస్ట్ రంజిత్ కుమార్ దాగర 2021 ఏప్రిల్ 6 నుంచి సైకిల్ మీద ప్రపంచాన్ని చుట్టేస్తున్నాడు. అతని పూర్తి కథ, ఒక్కో దేశంగా.",
};
const names = { en: site.name, te: "రంజిత్ ఆన్ వీల్స్" };

export const siteMetadata = (lang: Lang): Metadata => ({
  metadataBase: new URL(siteUrl),
  title: { default: `${names[lang]}: ${lang === "te" ? "కాలుష్యానికి పరిష్కారం" : site.message}`, template: `%s | ${names[lang]}` },
  description: about[lang],
  twitter: { card: "summary_large_image" },
});
export const viewport: Viewport = { themeColor: "#0b1a2e" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.traveller,
  alternateName: [site.name, names.te],
  description: about.en,
  url: siteUrl,
  image: `${siteUrl}/media/story/portrait.jpg`,
  nationality: "Indian",
  homeLocation: { "@type": "Place", name: "Warangal, Telangana, India" },
  award: "Kakatiya Puraskaram",
};

// Runs before anything is painted: motion is only switched on where it is welcome.
const live = `matchMedia("(prefers-reduced-motion: reduce)").matches||document.documentElement.setAttribute("data-live","")`;

export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${title.variable} ${body.variable} ${cover.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- this is the root layout's own head */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: live }} />
      </head>
      <body>
        <SkipLink lang={lang} />
        <SiteHeader lang={lang} />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter lang={lang} />
        <Rider />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}

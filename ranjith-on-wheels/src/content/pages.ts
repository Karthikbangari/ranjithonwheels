import type { Metadata } from "next";
import { alternates, type Both, type Lang } from "./lang";
import { countries } from "./journey";
import { site } from "./site";

// The opening of every inner page, and what search engines are told about it.
type Page = { path: string; title: Both; line: Both; photo: { src: string; alt: string; focus?: string }; hue: number };
export const photoCount = countries.reduce((sum, country) => sum + country.photos.length, 0);

export const pages = {
  story: {
    path: "/story",
    title: { en: "His whole story", te: "పూర్తి కథ" },
    line: { en: "From a borrowed school uniform to 36 countries. All of it happened.", te: "అప్పు తెచ్చుకున్న యూనిఫాం నుంచి 36 దేశాల వరకు. ఇదంతా నిజంగా జరిగింది." },
    photo: { src: "/media/story/portrait.jpg", alt: "Ranjith looking away, his chin on his hand and a small camera in his fingers", focus: "58% 30%" },
    hue: 150,
  },
  journey: {
    path: "/journey",
    title: { en: `${countries.length} countries`, te: `${countries.length} దేశాలు` },
    line: { en: `By his own count he has ridden ${site.latest.countryCount}. These are the ones with a story here, in the order he reached them.`, te: `అతని లెక్క ప్రకారం ${site.latest.countryCount} దేశాలు. ఇక్కడ కథ ఉన్నవి ఇవి, అతను చేరిన వరుసలోనే.` },
    photo: { src: "/media/journey/mongolia/1.jpg", alt: countries.find((country) => country.slug === "mongolia")!.photos[0].alt, focus: "50% 50%" },
    hue: 245,
  },
  archive: {
    path: "/archive",
    title: { en: `${photoCount} photographs`, te: `${photoCount} ఫోటోలు` },
    line: { en: "From his own camera and his videos. Open one to see it whole.", te: "అతని కెమెరా, వీడియోల నుంచి. పూర్తిగా చూడటానికి ఒకదాన్ని తెరవండి." },
    photo: { src: "/media/story/bamboo.jpg", alt: "Ranjith standing with his loaded bicycle and an Indian flag in a tall bamboo forest", focus: "50% 55%" },
    hue: 130,
  },
  record: {
    path: "/record",
    title: { en: "How we know", te: "మాకు ఎలా తెలుసు" },
    line: { en: "Every date has a source. Where only Ranjith can confirm something, it says so.", te: "ప్రతి తేదీకీ ఆధారం ఉంది. రంజిత్ మాత్రమే చెప్పగలిగినవి ఉంటే, ఆ సంగతీ రాశాం." },
    photo: { src: "/media/story/bicycle.jpg", alt: "His loaded bicycle parked on grass under a blue sky, an Indian flag flying from the back", focus: "50% 50%" },
    hue: 250,
  },
  support: {
    path: "/support",
    title: { en: "Carried by kindness", te: "మంచితనమే ఇంధనం" },
    line: { en: "A meal in the desert. A bed in the rain. A few hundred rupees when only 150 were left.", te: "ఎడారిలో ఒక భోజనం. వానలో ఒక పడక. ₹150 మాత్రమే మిగిలినప్పుడు కొన్ని వందల రూపాయలు." },
    photo: { src: "/media/journey/hungary/1.jpg", alt: "Ranjith laughing at a café table in Hungary with an older man beside him", focus: "48% 40%" },
    hue: 60,
  },
  visa: {
    path: "/visa",
    title: { en: "Ranjith on one page", te: "ఒక్క పేజీలో రంజిత్" },
    line: { en: "For the host, the newspaper or the officer at the border who asks: who is he, and where has he been?", te: "ఎవరితను, ఎక్కడెక్కడ తిరిగాడు? అని అడిగే ఆతిథ్యులకు, పత్రికలకు, సరిహద్దు అధికారులకు." },
    photo: { src: "/media/story/portrait.jpg", alt: "Ranjith looking away, his chin on his hand and a small camera in his fingers", focus: "58% 30%" },
    hue: 150,
  },
  contact: {
    path: "/contact",
    title: { en: "Write to him", te: "అతనికి రాయండి" },
    line: { en: "For talks, partnerships and press. He is often on the road, so allow a few days.", te: "ప్రసంగాలు, భాగస్వామ్యాలు, పత్రికల కోసం. ఎక్కువగా రోడ్డు మీదే ఉంటాడు, కొన్ని రోజులు ఆగండి." },
    photo: { src: "/media/story/dock.jpg", alt: "Ranjith sitting on a dock with his camera, looking out over the water", focus: "35% 50%" },
    hue: 240,
  },
} satisfies Record<string, Page>;

export const meta = (lang: Lang, path: string, title: string | undefined, description: string, image: string): Metadata => ({
  // Without one, the layout’s own title stands.
  ...(title ? { title } : {}),
  description,
  alternates: alternates(lang, path),
  openGraph: { type: "website", siteName: site.name, locale: lang === "te" ? "te_IN" : "en_IN", title: title ?? site.name, description, images: [{ url: image }] },
});
export const pageMeta = (lang: Lang, name: keyof typeof pages) => {
  const page: Page = pages[name];
  return meta(lang, page.path, page.title[lang], page.line[lang], page.photo.src);
};

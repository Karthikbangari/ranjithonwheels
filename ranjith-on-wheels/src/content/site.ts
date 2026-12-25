// Resolution order: an explicit NEXT_PUBLIC_SITE_URL (set this once a real
// custom domain is chosen — decision #26, still unconfirmed) beats Vercel's
// own stable production URL, which beats the current deployment's own URL
// (both auto-supplied by Vercel, no configuration needed), which beats
// localhost for local dev. Only NEXT_PUBLIC_SITE_URL and VERCEL_PROJECT_
// PRODUCTION_URL are read here, never the plain VERCEL_URL, so a preview
// deployment's metadata still points at production rather than its own
// throwaway URL.
const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelProductionUrl ? `https://${vercelProductionUrl}` : "http://localhost:3000");

export const site = {
  name: "Ranjith on Wheels",
  traveller: "Ranjith Kumar Dagara",
  message: "Solution to Pollution",
  // All five figures below are his own, from VLOG-143 and VLOG-149 (December
  // 2026). See CLAUDE.md §0 decision #28.
  distanceKm: 55000,
  countryCount: 36,
  latestCountry: "United Arab Emirates",
  latestCity: "Dubai" as string | undefined,
  nextCountry: "Oman",
  nextAnchor: [57.0, 21.5] as [number, number],
  destination: { name: "England", anchor: [-1.5, 52.5] as [number, number] },
  latestVlog: { number: 149, url: "https://www.youtube.com/watch?v=47MV-lWmNfc" },
  years: 6,
  book: "The Indian Cyclist — A Journey for Generations",
  bookCoverImage: "/media/book/cover-placeholder.jpg",
  bookCoverAlt: "Placeholder cover artwork using a journey photograph, pending the final book cover from the owner",
  // OWNER: the description and purchase link are not confirmed yet. CLAUDE.md's never-invent
  // rule (§1) means each consumer must render its section without the
  // field rather than fabricate a description, purchase link or contact
  // address — see BookFeature.tsx, book/page.tsx, SiteFooter.tsx and
  // contact/page.tsx.
  bookDescription: undefined as string | undefined,
  bookUrl: undefined as string | undefined,
  // The business address he publishes under every vlog.
  collaborationEmail: "ranjithonwheels@gmail.com" as string | undefined,
} as const;

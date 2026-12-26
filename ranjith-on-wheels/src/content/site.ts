// Resolution order: NEXT_PUBLIC_SITE_URL (set it once the domain is chosen),
// then Vercel's stable production URL, then localhost.
const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelProductionUrl ? `https://${vercelProductionUrl}` : "http://localhost:3000");

// Everything on this site is written to stay true without edits. The only
// facts that grow with the ride are in `latest`, and they are always shown with
// their date, so an old number is still a correct one.
export const site = {
  name: "Ranjith on Wheels",
  traveller: "Ranjith Kumar Dagara",
  message: "Solution to Pollution",
  firstRide: "6 April 2021",
  latest: {
    asOf: "December 2026",
    distanceKm: 55000,
    countryCount: 36,
    place: "Dubai",
    line: "Oman is next. England is the goal.",
  },
  email: "ranjithonwheels@gmail.com",
} as const;

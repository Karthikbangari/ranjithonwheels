import type { MetadataRoute } from "next";
import { countries } from "@/content/journey";
import { siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/story", "/journey", "/archive", "/record", "/support", "/visa", "/contact", ...countries.map((country) => `/journey/${country.slug}`)].flatMap(
    (path) => {
      const languages = { en: `${siteUrl}${path}`, te: `${siteUrl}/te${path}` };
      return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
    },
  );
}

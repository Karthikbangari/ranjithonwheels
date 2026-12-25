"use client";

import type { ImageProps } from "next/image";
import { FallbackImage } from "@/components/ui/FallbackImage";
import { CountryTerrainFallback } from "./CountryTerrainFallback";

type CountryCoverImageProps = Omit<ImageProps, "onError" | "fill"> & {
  // Whether the photograph is on disk, decided at build time (lib/media.ts).
  // Without one the country's map is drawn straight away, instead of waiting
  // for a failed request that Safari can report before this page is listening.
  hasPhoto?: boolean;
  slug: string;
  anchor: [number, number];
};

// Thin client-boundary wrapper: Server Components (CountryChapter,
// JourneyArchive) can't pass a renderFallback function prop straight into
// FallbackImage, so this takes plain serialisable props instead and builds
// that closure on the client side.
export function CountryCoverImage({ slug, anchor, hasPhoto = true, ...imageProps }: CountryCoverImageProps) {
  if (!hasPhoto) {
    return (
      <>
        <CountryTerrainFallback slug={slug} anchor={anchor} />
        <span className="sr-only">{imageProps.alt}</span>
      </>
    );
  }
  return (
    <FallbackImage {...imageProps} renderFallback={() => <CountryTerrainFallback slug={slug} anchor={anchor} />} />
  );
}

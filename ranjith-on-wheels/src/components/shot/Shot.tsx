import { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import tall from "@/content/tall.json";

const crops = new Set<string>(tall);
type Props = { src: string; alt: string; focus?: string; sizes?: string; eager?: boolean; priority?: boolean };

/**
 * A photograph that fills the screen. A phone held upright gets its own tall 4K
 * crop, so it is sharp there without sending the wide file. Crops are listed in
 * content/tall.json; a photograph without one is simply cropped by the browser.
 */
export function Shot({ src, alt, focus, sizes = "100vw", eager, priority }: Props) {
  const common = { alt, fill: true as const, quality: 85, loading: eager || priority ? ("eager" as const) : ("lazy" as const), fetchPriority: priority ? ("high" as const) : undefined, style: { objectPosition: focus } as CSSProperties };
  const { props } = getImageProps({ ...common, src, sizes: crops.has(src) ? sizes : `(max-aspect-ratio: 1/1) 75svh, ${sizes}` });
  // Sized by next/image all the same: getImageProps makes the srcset.
  // eslint-disable-next-line @next/next/no-img-element
  if (!crops.has(src)) return <img {...props} alt={alt} />;
  const phone = getImageProps({ ...common, src: src.replace("/media/", "/media/tall/"), sizes: "100vw" }).props;
  return (
    <picture>
      <source media="(max-aspect-ratio: 1/1)" srcSet={phone.srcSet} sizes="100vw" />
      <img {...props} alt={alt} />
    </picture>
  );
}

import sizes from "@/content/photo-sizes.json";

const known = sizes as unknown as Record<string, [number, number]>;

/**
 * `sizes` for a photograph cropped by its frame. A wide photograph in a squarer
 * frame is drawn wider than the frame, so it must be fetched wider too, or it
 * looks soft. `frame` is the frame's width over its height; a phone's screen is
 * so dense that it can be asked for a little less without anyone seeing it.
 */
export function cropped(src: string, frame: number, phone: number, screen: number) {
  const [w, h] = known[src] ?? [3, 2];
  const wider = Math.max(1, w / h / frame);
  return `(max-width: 860px) ${Math.round(phone * wider * 0.85)}vw, ${Math.round(screen * wider)}vw`;
}

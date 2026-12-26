// Prepares every size of every photograph, so no visitor waits for the first one.
// Start the site, then: npm run warm [address]
import { readFileSync } from "node:fs";

const site = process.argv[2] ?? "http://localhost:3000";
const read = (name) => JSON.parse(readFileSync(`src/content/${name}.json`, "utf8"));
const photos = [...Object.keys(read("photo-sizes")), ...read("tall").map((src) => src.replace("/media/", "/media/tall/"))];
const jobs = photos.flatMap((src) => [640, 750, 828, 1080, 1200, 1920, 2560, 3840].flatMap((w) => [75, 85].map((q) => `${site}/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=${q}`)));
let failed = 0;
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let url = jobs.pop(); url; url = jobs.pop()) {
      const answer = await fetch(url, { headers: { accept: "image/webp" } });
      await answer.arrayBuffer();
      if (!answer.ok) failed += 1;
    }
  }),
);
console.log(failed ? `${failed} photographs failed` : "Every photograph is ready.");
process.exit(failed ? 1 : 0);

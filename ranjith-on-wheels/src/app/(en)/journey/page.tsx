import { pageMeta } from "@/content/pages";
import { Journey } from "@/views/Journey";

export const metadata = pageMeta("en", "journey");
export default function Page() {
  return <Journey lang="en" />;
}

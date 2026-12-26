import { pageMeta } from "@/content/pages";
import { Journey } from "@/views/Journey";

export const metadata = pageMeta("te", "journey");
export default function Page() {
  return <Journey lang="te" />;
}

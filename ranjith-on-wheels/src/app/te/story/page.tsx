import { pageMeta } from "@/content/pages";
import { Story } from "@/views/Story";

export const metadata = pageMeta("te", "story");
export default function Page() {
  return <Story lang="te" />;
}

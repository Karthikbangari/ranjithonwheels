import { pageMeta } from "@/content/pages";
import { Story } from "@/views/Story";

export const metadata = pageMeta("en", "story");
export default function Page() {
  return <Story lang="en" />;
}

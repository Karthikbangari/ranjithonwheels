import { pageMeta } from "@/content/pages";
import { Support } from "@/views/Support";

export const metadata = pageMeta("en", "support");
export default function Page() {
  return <Support lang="en" />;
}

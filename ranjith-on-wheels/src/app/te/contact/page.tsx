import { pageMeta } from "@/content/pages";
import { Contact } from "@/views/Contact";

export const metadata = pageMeta("te", "contact");
export default function Page() {
  return <Contact lang="te" />;
}

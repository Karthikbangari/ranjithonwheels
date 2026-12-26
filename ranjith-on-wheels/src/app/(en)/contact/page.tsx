import { pageMeta } from "@/content/pages";
import { Contact } from "@/views/Contact";

export const metadata = pageMeta("en", "contact");
export default function Page() {
  return <Contact lang="en" />;
}

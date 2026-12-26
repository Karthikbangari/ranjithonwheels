import { pageMeta } from "@/content/pages";
import { Visa } from "@/views/Visa";

export const metadata = pageMeta("en", "visa");
export default function Page() {
  return <Visa lang="en" />;
}

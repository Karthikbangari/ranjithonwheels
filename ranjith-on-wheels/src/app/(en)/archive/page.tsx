import { pageMeta } from "@/content/pages";
import { ArchiveView } from "@/views/ArchiveView";

export const metadata = pageMeta("en", "archive");
export default function Page() {
  return <ArchiveView lang="en" />;
}

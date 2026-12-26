import { pageMeta } from "@/content/pages";
import { ArchiveView } from "@/views/ArchiveView";

export const metadata = pageMeta("te", "archive");
export default function Page() {
  return <ArchiveView lang="te" />;
}

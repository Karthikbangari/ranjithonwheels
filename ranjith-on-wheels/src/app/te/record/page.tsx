import { pageMeta } from "@/content/pages";
import { RecordView } from "@/views/RecordView";

export const metadata = pageMeta("te", "record");
export default function Page() {
  return <RecordView lang="te" />;
}

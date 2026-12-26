import { pageMeta } from "@/content/pages";
import { RecordView } from "@/views/RecordView";

export const metadata = pageMeta("en", "record");
export default function Page() {
  return <RecordView lang="en" />;
}

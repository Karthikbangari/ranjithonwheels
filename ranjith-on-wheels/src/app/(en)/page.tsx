import { about } from "@/components/layout/Shell";
import { meta } from "@/content/pages";
import { Home } from "@/views/Home";

export const metadata = meta("en", "/", undefined, about.en, "/media/story/portrait.jpg");
export default function Page() {
  return <Home lang="en" />;
}

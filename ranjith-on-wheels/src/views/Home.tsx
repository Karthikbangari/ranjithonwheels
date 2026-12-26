import { Arms } from "@/components/arms/Arms";
import { Closer } from "@/components/closer/Closer";
import { Day } from "@/components/day/Day";
import { Film } from "@/components/film/Film";
import { Lift } from "@/components/lift/Lift";
import { Night } from "@/components/night/Night";
import { Slices } from "@/components/slices/Slices";
import { Spin } from "@/components/spin/Spin";
import { SupportUPI } from "@/components/support/SupportUPI";
import { Turn } from "@/components/turn/Turn";
import { Wheel } from "@/components/wheel/Wheel";
import type { Lang } from "@/content/lang";

// One story (CLAUDE.md §0 decisions #36 and #37): the loss, the hard days, six
// moments to turn back, the world it opened, and a wheel still waiting for a photograph.
export function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <Lift lang={lang} />
      <Day lang={lang} />
      <Turn lang={lang} />
      <Slices lang={lang} />
      <Closer lang={lang} />
      <Film lang={lang} />
      <Wheel lang={lang} />
      <Arms lang={lang} />
      <Spin lang={lang} />
      <Night lang={lang} />
      <SupportUPI lang={lang} />
    </>
  );
}

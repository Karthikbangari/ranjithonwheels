import type { CSSProperties } from "react";
import { Reveal } from "@/components/reveal/Reveal";
import type { Lang } from "@/content/lang";
import { pages } from "@/content/pages";
import { site } from "@/content/site";
import styles from "./styles/plain.module.css";

export function Contact({ lang }: { lang: Lang }) {
  const page = pages.contact;
  return (
    <div className="hued" style={{ "--h": page.hue } as CSSProperties}>
      <Reveal title={page.title[lang]} line={page.line[lang]} photo={page.photo} hue={page.hue} />
      <section className={styles.mail}>
        <h2>{lang === "te" ? "ఒక ఈమెయిల్ చాలు." : "One email is enough."}</h2>
        <a href={`mailto:${site.email}`} className="link">{site.email}</a>
      </section>
    </div>
  );
}

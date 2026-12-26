import type { CSSProperties } from "react";
import { Reveal } from "@/components/reveal/Reveal";
import { SupportUPI } from "@/components/support/SupportUPI";
import type { Lang } from "@/content/lang";
import { pages } from "@/content/pages";
import { supportFaq, supportFaqTe, supportUseCategories, supportUseCategoriesTe } from "@/content/support";
import styles from "./styles/support.module.css";

export function Support({ lang }: { lang: Lang }) {
  const page = pages.support;
  const te = lang === "te";
  return (
    <div className="hued" style={{ "--h": page.hue } as CSSProperties}>
      <Reveal title={page.title[lang]} line={page.line[lang]} photo={page.photo} hue={page.hue} />
      <SupportUPI lang={lang} />
      <section className={styles.more}>
        <div>
          <h2>{te ? "ఇది దేనికి ఖర్చవుతుంది" : "What it pays for"}</h2>
          <ul>{(te ? supportUseCategoriesTe : supportUseCategories).map((use) => <li key={use}>{use}</li>)}</ul>
        </div>
        <div>
          <h2>{te ? "పంపే ముందు" : "Before you pay"}</h2>
          {(te ? supportFaqTe : supportFaq).map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

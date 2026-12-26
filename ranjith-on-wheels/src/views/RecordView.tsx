import Link from "next/link";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/reveal/Reveal";
import { to, type Lang } from "@/content/lang";
import { pages } from "@/content/pages";
import { honours, proofs, record, unsettled, type Entry } from "@/content/record";
import { honoursTe, proofsTe, recordTe, unsettledTe } from "@/content/record.te";
import styles from "./styles/record.module.css";

const words = {
  en: { dates: "Dates", honours: "Honours", open: "Still unconfirmed", ask: "Do you know better?", write: "Write to him" },
  te: { dates: "తేదీలు", honours: "గౌరవాలు", open: "ఇంకా నిర్ధారణ కానివి", ask: "మీకు ఇంకా బాగా తెలుసా?", write: "అతనికి రాయండి" },
};

export function RecordView({ lang }: { lang: Lang }) {
  const page = pages.record;
  const say = words[lang];
  const te = lang === "te";
  const dates: Entry[] = te ? record.map((entry, i) => ({ ...entry, more: undefined, ...recordTe[i] })) : record;
  const prizes: Entry[] = te ? honours.map((entry, i) => ({ ...entry, ...honoursTe[i] })) : honours;
  const line = (entry: Entry) => (
    <li key={entry.what} data-proof={entry.proof}>
      <p className={styles.when}>{entry.when}</p>
      <div>
        <h3>{entry.what}</h3>
        {entry.more ? <p>{entry.more}</p> : null}
      </div>
      <p className={styles.proof}>
        <strong>{(te ? proofsTe : proofs)[entry.proof]}</strong>
        {entry.source}
      </p>
    </li>
  );
  return (
    <div className="hued" style={{ "--h": page.hue } as CSSProperties}>
      <Reveal title={page.title[lang]} line={page.line[lang]} photo={page.photo} hue={page.hue} />
      <section className={styles.years} aria-label={say.dates}>
        {[...new Set(dates.map((entry) => entry.year))].map((year) => (
          <div key={year} className={styles.year}>
            <h2>{year}</h2>
            <ol>{dates.filter((entry) => entry.year === year).map(line)}</ol>
          </div>
        ))}
      </section>
      <section className={`dark ${styles.honours}`}>
        <h2>{say.honours}</h2>
        <ul>{prizes.map(line)}</ul>
      </section>
      <section className={styles.open}>
        <h2>{say.open}</h2>
        <ul>{(te ? unsettledTe : unsettled).map((text) => <li key={text}>{text}</li>)}</ul>
        <p>
          {say.ask} <Link href={to(lang, "/contact")} className="link">{say.write}</Link>
        </p>
      </section>
    </div>
  );
}

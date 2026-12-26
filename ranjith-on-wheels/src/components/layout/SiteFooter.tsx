import Link from "next/link";
import { to, type Lang } from "@/content/lang";
import { site } from "@/content/site";
import { links, support } from "@/content/site-links";
import styles from "./SiteFooter.module.css";

export function SiteFooter({ lang }: { lang: Lang }) {
  return (
    <footer className={styles.footer}>
      <p className={styles.message}>{lang === "te" ? "కాలుష్యానికి పరిష్కారం" : site.message}</p>
      <div className={styles.row}>
        <p>
          {lang === "te"
            ? "చివరి సమాచారం: దుబాయ్, 2026 డిసెంబర్. తర్వాత ఒమన్. గమ్యం ఇంగ్లండ్."
            : `Last heard from in ${site.latest.place}, ${site.latest.asOf}. ${site.latest.line}`}
        </p>
        <nav aria-label={lang === "te" ? "కింది మెనూ" : "Footer"}>
          {[...links, support].map((link) => (
            <Link key={link.href} href={to(lang, link.href)}>
              {link.label[lang]}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

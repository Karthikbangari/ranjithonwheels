"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { to, type Lang } from "@/content/lang";
import { links, support } from "@/content/site-links";
import styles from "./SiteHeader.module.css";

const words = {
  en: { brand: "Ranjith on Wheels", menu: "Menu", close: "Close", nav: "Main", other: "తెలుగు" },
  te: { brand: "రంజిత్ ఆన్ వీల్స్", menu: "మెనూ", close: "మూసేయండి", nav: "ముఖ్య మెనూ", other: "English" },
};

export function SiteHeader({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const say = words[lang];
  const here = usePathname().replace(/^\/te(?=\/|$)/, "") || "/";
  const other: Lang = lang === "en" ? "te" : "en";

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={styles.header} data-open={open}>
      <Link href={to(lang, "/")} className={styles.brand} onClick={() => setOpen(false)}>
        {say.brand}
      </Link>
      <div className={styles.tools}>
        {/* A plain link: each language is its own document. */}
        <a href={to(other, here)} hrefLang={other} lang={other}>
          {say.other}
        </a>
        <Link href={to(lang, support.href)} className={styles.support}>
          {support.label[lang]}
        </Link>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? say.close : say.menu}
        </button>
      </div>
      <nav id="site-nav" className={styles.nav} aria-label={say.nav}>
        {[...links, support].map((link) => (
          <Link key={link.href} href={to(lang, link.href)} aria-current={here === link.href ? "page" : undefined} onClick={() => setOpen(false)}>
            {link.label[lang]}
          </Link>
        ))}
      </nav>
    </header>
  );
}

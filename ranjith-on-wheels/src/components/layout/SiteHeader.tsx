import Link from "next/link";
import { site } from "@/content/site";
import { primaryNavLinks } from "@/content/navigation";
import { MobileMenu } from "./MobileMenu";
import styles from "./SiteHeader.module.css";

// One white bar, the same on every page: the name, where he is today, and the
// way around.
export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.brand}>
        {site.name}
      </Link>
      <p className={styles.status}>
        <span className={styles.marker} aria-hidden="true" />
        Now in {site.latestCity ?? site.latestCountry}
      </p>
      <nav className={styles.nav} aria-label="Primary">
        {primaryNavLinks.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
      <MobileMenu />
    </header>
  );
}

import Link from "next/link";
import { site } from "@/content/site";
import { primaryNavLinks } from "@/content/navigation";
import { socialLinks } from "@/content/socials";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <p className={styles.message}>{site.message}</p>
      <div className={styles.links}>
        <nav aria-label="Footer">
          {primaryNavLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <Link href="/contact">Contact</Link>
        </nav>
        <div>
          {socialLinks.map((social) => (
            <a key={social.id} href={social.url} rel="me noreferrer">
              {social.label}
            </a>
          ))}
        </div>
      </div>
      <div className={styles.meta}>
        <span>
          &copy; {year} {site.name}
        </span>
        {site.collaborationEmail ? <a href={`mailto:${site.collaborationEmail}`}>{site.collaborationEmail}</a> : null}
      </div>
    </footer>
  );
}

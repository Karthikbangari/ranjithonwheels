import Link from "next/link";
import { Shell } from "@/components/layout/Shell";
import styles from "@/views/styles/plain.module.css";

export const metadata = { title: "Page not found | Ranjith on Wheels" };
export default function NotFound() {
  return (
    <Shell lang="en">
      <section className={`dark ${styles.split}`}>
        <div>
          <h1>No road here</h1>
          <p className={styles.lede}>This page does not exist. <span lang="te">ఈ పేజీ లేదు.</span></p>
          <Link href="/" className="button">Back to the start</Link>
        </div>
      </section>
    </Shell>
  );
}

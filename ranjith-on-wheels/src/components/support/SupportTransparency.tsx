import styles from "./SupportTransparency.module.css";

export function SupportTransparency() {
  return (
    <section className={styles.section}>
      <p className={styles.body}>
        No totals or percentages are shown here, because there are no published records to quote.
        Any figures added later will be exact, never estimated.
      </p>
    </section>
  );
}

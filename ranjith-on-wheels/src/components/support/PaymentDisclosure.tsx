import { Eyebrow } from "@/components/ui/Eyebrow";
import styles from "./PaymentDisclosure.module.css";

export function PaymentDisclosure() {
  return (
    <section className={styles.section}>
      <Eyebrow>How payment is handled</Eyebrow>
      <h2 className={styles.headline}>This site never collects card or bank details.</h2>
      <ul className={styles.list}>
        <li>The transfer happens entirely inside your own UPI app.</li>
        <li>No card, bank or wallet details are entered on this site.</li>
        <li>Your UPI app, not this site, confirms whether a payment went through.</li>
        <li>Support here is not described as a charitable or tax-deductible donation.</li>
      </ul>
    </section>
  );
}

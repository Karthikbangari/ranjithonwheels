"use client";

import { useMemo, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import type { Lang } from "@/content/lang";
import { upiConfig, buildUpiUri, supportWords } from "@/content/support";
import styles from "./SupportUPI.module.css";

const PRESET_AMOUNTS = [100, 500, 1000];

// A positive whole rupee amount, or null when the field is empty/invalid —
// never a negative or zero value reaches buildUpiUri.
function parseCustomAmount(raw: string): number | null {
  const value = Number(raw);
  if (!raw.trim() || !Number.isFinite(value) || value <= 0) return null;
  return Math.floor(value);
}

export function SupportUPI({ lang }: { lang: Lang }) {
  const say = supportWords[lang];
  const [copied, setCopied] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [customActive, setCustomActive] = useState(false);

  const customValue = parseCustomAmount(customAmount);
  const amount = customActive ? customValue : selectedPreset;
  const payUri = useMemo(() => buildUpiUri(amount ?? undefined), [amount]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(upiConfig.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can fail (permissions, insecure context); the UPI
      // ID is already shown as plain text, so this is a silent no-op.
    }
  };

  const selectPreset = (value: number) => {
    setSelectedPreset(value);
    setCustomActive(false);
  };

  return (
    <section className={styles.section} id="upi">
      <div className={styles.intro}>
        <h2 className={styles.headline}>{say.title}</h2>
        <p className={styles.body}>
          {say.body}
        </p>
        <span className={styles.recipient}>{say.recipient}: {upiConfig.recipientDisplayName}</span>
        <p className={styles.disclosure}>
          {say.disclosure}
        </p>
        <p className={styles.appRow}>{say.apps}</p>
      </div>

      <div className={styles.panel}>
        <div className={styles.amounts} role="group" aria-label={say.choose}>
          {PRESET_AMOUNTS.map((value) => (
            <button
              key={value}
              type="button"
              className={`${styles.amountButton} ${!customActive && selectedPreset === value ? styles.amountActive : ""}`}
              aria-pressed={!customActive && selectedPreset === value}
              onClick={() => selectPreset(value)}
            >
              ₹{value.toLocaleString("en-IN")}
            </button>
          ))}
          <button
            type="button"
            className={`${styles.amountButton} ${customActive ? styles.amountActive : ""}`}
            aria-pressed={customActive}
            onClick={() => {
              setCustomActive(true);
              setSelectedPreset(null);
            }}
          >
            {say.custom}
          </button>
        </div>

        {customActive ? (
          <div className={styles.customRow}>
            <label htmlFor="custom-amount" className="sr-only">
              {say.customLabel}
            </label>
            <span className={styles.customPrefix} aria-hidden="true">
              ₹
            </span>
            <input
              id="custom-amount"
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              placeholder={say.enter}
              className={styles.customInput}
              value={customAmount}
              onChange={(event) => setCustomAmount(event.target.value)}
            />
          </div>
        ) : null}
        {customActive && customAmount.trim() && customValue === null ? (
          <p className={styles.customError} role="alert">
            {say.invalid}
          </p>
        ) : null}

        <a href={payUri} className={styles.payButton}>
          {say.pay}{amount ? ` ₹${amount.toLocaleString("en-IN")}` : ""}
        </a>
        <p className={styles.payHint}>
          {say.hint}
        </p>

        <div className={styles.qrWrap}>
          <div className={styles.qrGenerated}>
            <QRCodeSVG
              value={payUri}
              size={240}
              level="M"
              marginSize={4}
              title={`UPI QR code for ${upiConfig.recipientDisplayName}, ${upiConfig.upiId}`}
            />
          </div>
          <span className={styles.qrCaption}>
            {amount ? say.scanFor(amount.toLocaleString("en-IN")) : say.scan}
          </span>
        </div>

        <div className={styles.method}>
          <span className={styles.methodLabel}>{say.orId}</span>
          <div className={styles.idRow}>
            <span className={styles.idValue}>{upiConfig.upiId}</span>
            <button
              type="button"
              className={`${styles.copyButton} ${copied ? styles.copyButtonCopied : ""}`}
              onClick={handleCopy}
            >
              {copied ? say.copied : say.copy}
            </button>
            <span aria-live="polite" className="sr-only">
              {copied ? say.copied : ""}
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}

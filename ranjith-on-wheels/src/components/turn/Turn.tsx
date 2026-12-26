"use client";

import { Shot } from "@/components/shot/Shot";
import { prepare } from "@/lib/scroll";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import type { Lang } from "@/content/lang";
import { moments, turn } from "@/content/ride";
import styles from "./Turn.module.css";

/** Six real moments. The visitor chooses, then sees what he did. Without motion or script, all six are simply told. */
export function Turn({ lang }: { lang: Lang }) {
  const [at, setAt] = useState(0);
  const [chose, setChose] = useState<("back" | "on")[]>([]);
  const heading = useRef<HTMLDivElement>(null);
  const ended = at === moments.length;
  const kept = chose.filter((choice) => choice === "on").length;

  // This moment's two photographs and the next one are ready before they are asked for.
  useEffect(() => {
    const stops = [...heading.current!.querySelectorAll<HTMLElement>("article")].slice(at, at + 2).map((article) => prepare(article, heading.current!));
    return () => stops.forEach((stop) => stop());
  }, [at]);

  // The photograph opens from the button that was pressed.
  const choose = (choice: "back" | "on") => (event: MouseEvent<HTMLButtonElement>) => {
    const stage = event.currentTarget.closest<HTMLElement>("[data-turn]")!, box = stage.getBoundingClientRect(), button = event.currentTarget.getBoundingClientRect();
    stage.style.setProperty("--ox", `${button.left + button.width / 2 - box.left}px`);
    stage.style.setProperty("--oy", `${button.top + button.height / 2 - box.top}px`);
    setChose([...chose, choice]);
    heading.current?.focus({ preventScroll: true });
  };
  const move = (to: number) => {
    if (to === 0) setChose([]);
    setAt(to);
    heading.current?.focus({ preventScroll: true });
  };

  return (
    <section id="turn" className={styles.turn} data-turn>
      <div className={styles.intro}>
        <h2>{turn.title[lang]}</h2>
        <p>{turn.line[lang]}</p>
      </div>
      <div ref={heading} tabIndex={-1} className={styles.stage} aria-live="polite">
        {moments.map((moment, i) => {
          const choice = chose[i];
          return (
            <article key={moment.id} className={styles.moment} data-side={moment.side} data-on={i === at || undefined} data-choice={i === at ? choice : undefined}>
              <figure className={styles.before}>
                <Shot src={moment.before.src} alt={moment.before.alt} focus={moment.before.focus} />
                <figcaption>{moment.before.where[lang]}</figcaption>
              </figure>
              <div className={styles.ask}>
                <p className={styles.mark} style={{ "--letters": moment.mark[lang].length } as CSSProperties}>{moment.mark[lang]}</p>
                <h3>{moment.ask[lang]}</h3>
                <p className={styles.choices}>
                  <button type="button" onClick={choose("back")}>{turn.back[lang]}</button>
                  <button type="button" onClick={choose("on")}>{turn.on[lang]}</button>
                </p>
              </div>
              <div className={styles.answer}>
                <figure>
                  <Shot src={moment.after.src} alt={moment.after.alt} focus={moment.after.focus} />
                  <figcaption>{moment.after.where[lang]}</figcaption>
                </figure>
                <div className={styles.did}>
                  {choice ? <h3>{(choice === "back" ? moment.lost ?? turn.lost : moment.found ?? turn.found)[lang]}</h3> : null}
                  <p>{moment.did[lang]}</p>
                  <button type="button" onClick={() => move(i + 1)}>{i === moments.length - 1 ? turn.finish[lang] : turn.next[lang]}</button>
                </div>
              </div>
            </article>
          );
        })}
        {ended ? (
          <div className={styles.end}>
            <p className={styles.mark} style={{ "--letters": 3 } as CSSProperties}>{kept}/{moments.length}</p>
            <h3>{lang === "te" ? `ఆరింటిలో ${kept} సార్లు మీరు ముందుకే వెళ్లారు.` : `You kept going ${kept} ${kept === 1 ? "time" : "times"} out of six.`}</h3>
            <p>{turn.after[lang]}</p>
            <button type="button" onClick={() => move(0)}>{turn.again[lang]}</button>
          </div>
        ) : null}
        <p className={styles.steps} aria-hidden="true">
          {moments.map((moment, i) => <i key={moment.id} data-done={chose[i]} />)}
        </p>
      </div>
    </section>
  );
}

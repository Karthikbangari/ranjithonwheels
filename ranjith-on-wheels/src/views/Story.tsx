import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/reveal/Reveal";
import { to, type Lang } from "@/content/lang";
import { lessons, life } from "@/content/life";
import { pages } from "@/content/pages";
import sizes from "@/content/photo-sizes.json";
import styles from "./styles/story.module.css";

const size = (src: string) => (sizes as unknown as Record<string, [number, number]>)[src];

export function Story({ lang }: { lang: Lang }) {
  const page = pages.story;
  return (
    <div className="hued" style={{ "--h": page.hue } as CSSProperties}>
      <Reveal title={page.title[lang]} line={page.line[lang]} photo={page.photo} hue={page.hue} />
      {life.map((chapter, index) => {
        const [width, height] = chapter.photo ? size(chapter.photo.src) : [0, 0];
        return (
          <section key={chapter.id} id={chapter.id} className={styles.chapter} data-side={index % 2 ? "right" : "left"} data-photo={chapter.photo ? (width > height * 1.1 ? "wide" : "tall") : "none"}>
            <p className={styles.mark} style={{ "--letters": chapter.mark[lang].length } as CSSProperties}>{chapter.mark[lang]}</p>
            {chapter.photo ? (
              <div className={`drift ${styles.photo}`} style={{ aspectRatio: `${width} / ${height}` }}>
                <Image src={chapter.photo.src} alt={chapter.photo.alt} fill sizes="(max-width: 860px) 100vw, 60vw" />
              </div>
            ) : null}
            <div className={styles.text}>
              <h2>{chapter.title[lang]}</h2>
              {chapter.text.map((text) => (
                <p key={text.en}>{text[lang]}</p>
              ))}
            </div>
          </section>
        );
      })}
      <section className={`dark ${styles.lessons}`}>
        <div className={`drift ${styles.sky}`}>
          <Image src="/media/story/cooking.jpg" alt="Ranjith cooking a meal in a small pan in front of his open tent" fill sizes="(max-width: 860px) 130vw, 84vw" />
        </div>
        <div>
          <h2>{lang === "te" ? "రోడ్డు నేర్పింది" : "What the road taught him"}</h2>
          <ul>
            {lessons.map((lesson) => (
              <li key={lesson.title.en}>
                <h3>{lesson.title[lang]}</h3>
                <p>{lesson.text[lang]}</p>
              </li>
            ))}
          </ul>
          <Link href={to(lang, "/journey")} className="button">{lang === "te" ? "అతను తిరిగిన దేశాలు చూడండి" : "See the countries he rode"}</Link>
        </div>
      </section>
    </div>
  );
}

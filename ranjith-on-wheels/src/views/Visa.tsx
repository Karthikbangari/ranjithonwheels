import Image from "next/image";
import { Print } from "@/components/print/Print";
import { countriesIn, type Lang } from "@/content/lang";
import { pages } from "@/content/pages";
import { site, siteUrl } from "@/content/site";
import styles from "./styles/visa.module.css";

const say = {
  en: {
    facts: [
      ["Name", site.traveller],
      ["Nationality", "Indian"],
      ["Home", "Warangal, Telangana, India"],
      ["Travels by", "Bicycle, since 6 April 2021"],
      ["Message", site.message],
      ["Email", site.email],
    ],
    count: "countries, by his own count",
    km: "kilometres, by his own count",
    route: "Countries, in the order he reached them",
    more: "Two more countries are in his count but are not named here.",
    dates: "Dates that can be checked",
    list: [
      ["September 2021", "Telangana Today reports his rides across India (4 September 2021)."],
      ["October 2024", "Australia grants his visa, after refusing it twice. His own account."],
      ["December 2024", "Humans of Hyderabad carries his story in his own words: 41,400 kilometres across India and 13 countries (12 December 2024)."],
      ["December 2026", "He reaches Dubai on the way from India to England. His own videos."],
    ],
    note: "This is a summary for hosts, press and officials to read. It is not an official document. Passport and visa details come only from Ranjith himself.",
    print: "Print this page",
  },
  te: {
    facts: [
      ["పేరు", "రంజిత్ కుమార్ దాగర"],
      ["జాతీయత", "భారతీయుడు"],
      ["సొంత ఊరు", "వరంగల్, తెలంగాణ, ఇండియా"],
      ["ప్రయాణం", "సైకిల్ మీద, 2021 ఏప్రిల్ 6 నుంచి"],
      ["సందేశం", "కాలుష్యానికి పరిష్కారం"],
      ["ఈమెయిల్", site.email],
    ],
    count: "దేశాలు, అతని లెక్క ప్రకారం",
    km: "కిలోమీటర్లు, అతని లెక్క ప్రకారం",
    route: "దేశాలు, అతను చేరిన వరుసలో",
    more: "అతని లెక్కలో మరో రెండు దేశాలు ఉన్నాయి. వాటి పేర్లు ఇక్కడ లేవు.",
    dates: "సరిచూసుకోగల తేదీలు",
    list: [
      ["2021 సెప్టెంబర్", "ఇండియాలో అతని యాత్రల గురించి తెలంగాణ టుడే రాసింది (2021 సెప్టెంబర్ 4)."],
      ["2024 అక్టోబర్", "రెండుసార్లు కాదన్నాక ఆస్ట్రేలియా వీసా ఇచ్చింది. అతను చెప్పిన వివరం."],
      ["2024 డిసెంబర్", "ఇండియా, మరో 13 దేశాల్లో 41,400 కిలోమీటర్లు: అతని మాటల్లోనే హ్యూమన్స్ ఆఫ్ హైదరాబాద్ ప్రచురించింది (2024 డిసెంబర్ 12)."],
      ["2026 డిసెంబర్", "ఇండియా నుంచి ఇంగ్లండ్ వెళ్లే దారిలో దుబాయ్ చేరాడు. అతని సొంత వీడియోలు."],
    ],
    note: "ఆతిథ్యం ఇచ్చేవాళ్లు, పత్రికలు, అధికారులు చదవడానికి రాసిన సారాంశం ఇది. ఇది అధికారిక పత్రం కాదు. పాస్‌పోర్ట్, వీసా వివరాలు రంజిత్ మాత్రమే ఇస్తాడు.",
    print: "ఈ పేజీ ప్రింట్ చేయండి",
  },
};

/** Everything a host, an editor or an officer asks him, on one printed page. */
export function Visa({ lang }: { lang: Lang }) {
  const words = say[lang];
  return (
    <article className={styles.sheet}>
      <header>
        <div className={styles.face}><Image src="/media/story/portrait.jpg" alt={pages.visa.photo.alt} fill priority sizes="(max-width: 860px) 60vw, 26vw" style={{ objectPosition: "60% 40%" }} /></div>
        <div>
          <h1>{pages.visa.title[lang]}</h1>
          <p>{pages.visa.line[lang]}</p>
          <Print>{words.print}</Print>
        </div>
      </header>
      <dl className={styles.facts}>
        {words.facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
      </dl>
      <div className={styles.numbers}>
        <p><strong>{site.latest.countryCount}</strong>{words.count}</p>
        <p><strong>{site.latest.distanceKm.toLocaleString("en-US")}+</strong>{words.km}</p>
      </div>
      <h2>{words.route}</h2>
      <ol className={styles.route}>{countriesIn(lang).map((country) => <li key={country.slug}>{country.name}</li>)}</ol>
      <p>{words.more}</p>
      <h2>{words.dates}</h2>
      <dl className={styles.dates}>
        {words.list.map(([when, what]) => <div key={when}><dt>{when}</dt><dd>{what}</dd></div>)}
      </dl>
      <p className={styles.note}>{words.note} <span>{siteUrl.replace(/^https?:\/\//, "")}</span></p>
    </article>
  );
}

import type { Both } from "./lang";

// The home page is one day: 4:00 a.m., sunrise, then the stone that hard days
// cut. Words are shortened from life.ts; every figure is stated there.
export const leaving: Both = {
  en: "On 6 April 2021, while the city slept, he rode out of Hyderabad.",
  te: "2021 ఏప్రిల్ 6. ఊరంతా నిద్రపోతుంటే, అతను హైదరాబాద్ నుంచి సైకిల్ మీద బయలుదేరాడు.",
};

export const cover = {
  name: { en: "Ranjith", te: "రంజిత్" },
  line: { en: "The man who would not turn round", te: "వెనక్కి తిరగని మనిషి" },
  small: { en: "₹150 left. One bicycle. He kept going.", te: "మిగిలింది ₹150. ఒక్క సైకిల్. అయినా ఆగలేదు." },
  count: { en: "countries, by his own count, December 2026", te: "దేశాలు, అతని లెక్క ప్రకారం, 2026 డిసెంబర్" },
} satisfies Record<string, Both>;

// `light` is the colour of the hour around the stone.
export type Day = { id: string; light: string; dark?: true; mark: Both; title: Both; text: Both; photo?: { src: string; alt: string; focus: string } };

export const days: Day[] = [
  {
    id: "stone",
    light: "#f7dcc0",
    mark: { en: "", te: "" },
    title: { en: "Every hard day cut a new face", te: "ప్రతి కష్టం ఒక కొత్త ముఖాన్ని చెక్కింది" },
    text: {
      en: "Diamonds from Golconda, in his home state, became famous around the world. This one is his life before the bicycle.",
      te: "అతని సొంత రాష్ట్రంలోని గోల్కొండ వజ్రాలు ప్రపంచమంతా పేరు పొందాయి. ఈ వజ్రం, సైకిల్‌కు ముందు అతని జీవితం.",
    },
  },
  {
    id: "uniform",
    light: "#f3e6c4",
    mark: { en: "Konney", te: "కొన్నె" },
    title: { en: "A borrowed uniform", te: "అప్పు తెచ్చుకున్న యూనిఫాం" },
    text: {
      en: "He grew up in his grandparents’ house in Konney, a village near Warangal. Some mornings he borrowed another boy’s uniform to go to school.",
      te: "వరంగల్ దగ్గర కొన్నె అనే ఊళ్లో తాతయ్య వాళ్ల ఇంట్లో పెరిగాడు. కొన్ని రోజులు వేరే అబ్బాయి యూనిఫాం అప్పు తెచ్చుకుని బడికి వెళ్లేవాడు.",
    },
  },
  {
    id: "fare",
    light: "#cfe3ea",
    mark: { en: "₹12", te: "₹12" },
    title: { en: "He kept the bus fare, and walked", te: "బస్సు డబ్బు దాచుకుని నడిచాడు" },
    text: {
      en: "That was a day of travel to college. He walked, or asked strangers for a lift. He learned early that someone usually stops.",
      te: "కాలేజీకి ఒక రోజు ప్రయాణ ఖర్చు అది. నడిచేవాడు, లేదా తెలియనివాళ్లను లిఫ్ట్ అడిగేవాడు. ఎవరో ఒకరు ఆగుతారని అప్పుడే తెలుసుకున్నాడు.",
    },
  },
  {
    id: "boss",
    light: "#ffd57a",
    mark: { en: "₹3 lakh", te: "₹3 లక్షలు" },
    title: { en: "Then he made it", te: "తర్వాత గెలిచాడు" },
    text: {
      en: "He started at ₹12,000 a month. Two years later he was earning ₹3 lakh. He bought his mother gold and became his own boss.",
      te: "నెలకు ₹12,000తో మొదలుపెట్టాడు. రెండేళ్లకు ₹3 లక్షలు సంపాదించాడు. అమ్మకు బంగారం కొన్నాడు. తనకు తానే యజమాని అయ్యాడు.",
    },
  },
  {
    id: "bed",
    light: "#aeb7c2",
    mark: { en: "5 months", te: "5 నెలలు" },
    title: { en: "Rocks on a rainy road", te: "వానలో రోడ్డు మీద రాళ్లు" },
    text: {
      en: "A landslide had left rocks on the road, and rain on his helmet hid them. He hit them and fell. He lay in bed with broken bones while his business failed, and borrowed money to go on paying his staff.",
      te: "కొండచరియలు విరిగి రోడ్డు మీద రాళ్లు పడ్డాయి. హెల్మెట్ మీద వాన నీళ్లతో అవి కనిపించలేదు. రాళ్లకు తగిలి బైక్ మీద నుంచి పడ్డాడు. విరిగిన ఎముకలతో మంచం మీద ఉండగా వ్యాపారం దెబ్బతింది. అయినా అప్పు చేసి సిబ్బందికి జీతాలు ఇచ్చాడు.",
    },
    photo: { src: "/media/story/motorbike.jpg", alt: "A young Ranjith leaning along his motorcycle at night", focus: "50% 40%" },
  },
  {
    id: "father",
    light: "#141a33",
    dark: true,
    mark: { en: "6:00", te: "6:00" },
    title: { en: "He never left his father’s side", te: "నాన్న పక్కనుంచి కదల్లేదు" },
    text: {
      en: "They had never found it easy to talk. One night in 2020 they did, for hours. By morning his father was ill with Covid. Ranjith held his hand for ten days. At six in the morning on 25 July, his father died.",
      te: "వాళ్లిద్దరి మధ్య మాటలు ఎప్పుడూ తక్కువే. 2020లో ఒక రాత్రి గంటల తరబడి మాట్లాడుకున్నారు. తెల్లారేసరికి నాన్నకు కోవిడ్. పది రోజులు ఆయన చేయి వదల్లేదు. జూలై 25 ఉదయం ఆరు గంటలకు నాన్న కన్నుమూశారు.",
    },
    photo: { src: "/media/story/father.jpg", alt: "Ranjith in profile against a low golden sun", focus: "50% 45%" },
  },
  {
    id: "mother",
    light: "#f6b98c",
    mark: { en: "1 night", te: "1 రాత్రి" },
    title: { en: "“Now live for yourself.”", te: "“ఇక నీకోసం బతుకు.”" },
    text: {
      en: "His mother said it. That night he saw a man of 45 on his phone, travelling by bicycle, and watched him again and again. By morning he had decided.",
      te: "ఆ మాట అన్నది అమ్మ. ఆ రాత్రి ఫోన్‌లో, సైకిల్ మీద తిరుగుతున్న 45 ఏళ్ల మనిషిని చూశాడు. మళ్లీ మళ్లీ చూశాడు. తెల్లారేసరికి నిర్ణయించేసుకున్నాడు.",
    },
    photo: { src: "/media/story/dock.jpg", alt: "Ranjith sitting on a dock with his camera, looking out over the water", focus: "35% 50%" },
  },
  {
    id: "shine",
    light: "#eef3fa",
    mark: { en: "", te: "" },
    title: { en: "Made under pressure", te: "ఒత్తిడిలో మెరిసిన వజ్రం" },
    text: {
      en: "He was unfit and had never toured. He bought a bicycle, and every face of the stone filled with the world.",
      te: "ఫిట్‌నెస్ లేదు, యాత్ర అనుభవం లేదు. ఒక సైకిల్ కొన్నాడు. వజ్రంలోని ప్రతి ముఖం ప్రపంచంతో నిండిపోయింది.",
    },
  },
];

// The 24 faces around the middle one, three to each eighth of the stone:
// country, photograph, where he is in it (across, down), and how far to go in.
export const faces: [string, number, number, number, number?][] = [
  ["india", 0, 0.45, 0.35, 1.2], ["japan", 1, 0.6, 0.4, 1.1], ["mongolia", 2, 0.5, 0.55, 1.5],
  ["indonesia", 0, 0.43, 0.68, 1.5], ["india", 2, 0.55, 0.42, 1.1], ["south-korea", 2, 0.47, 0.4, 1.3],
  ["united-arab-emirates", 0, 0.58, 0.4, 1.2], ["cambodia", 1, 0.6, 0.62, 1.3], ["japan", 0, 0.48, 0.5, 1.2],
  ["china", 1, 0.46, 0.38, 1.1], ["sri-lanka", 0, 0.48, 0.55, 1.3], ["south-korea", 3, 0.53, 0.32, 1.4],
  ["vietnam", 1, 0.48, 0.75, 1.3], ["italy", 1, 0.76, 0.38, 1.15], ["kuwait", 0, 0.6, 0.55, 1.3],
  ["mongolia", 4, 0.5, 0.19, 2.5], ["australia", 3, 0.4, 0.4, 1.15], ["germany", 1, 0.58, 0.38, 1.15],
  ["taiwan", 1, 0.5, 0.5], ["slovenia", 0, 0.62, 0.45, 1.1], ["qatar", 1, 0.55, 0.28, 1.4],
  ["hungary", 0, 0.48, 0.42, 1.15], ["malaysia", 0, 0.52, 0.55, 1.2], ["india", 7, 0.75, 0.55, 1.1],
];

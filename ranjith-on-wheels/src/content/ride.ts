import type { Both } from "./lang";
import type { Region } from "./journey";

// The second half of the home page: six moments when most people would turn
// back, the six regions, the two film strips, the 36, and the night that ends
// it. Every fact is stated in life.ts, journey.ts or record.ts. `where` says
// where a photograph was taken, because it is not always where the story was.
type Shot = { src: string; alt: string; focus: string; where: Both };

// `lost` and `found` replace the usual answer where it would not be true.
export type Moment = { id: string; side?: "right"; lost?: Both; found?: Both; mark: Both; ask: Both; did: Both; before: Shot; after: Shot };
export const turn = {
  title: { en: "Would you turn back?", te: "మీరైతే వెనక్కి తిరుగుతారా?" },
  line: { en: "Six real moments from his ride. You choose. Then see what he did.", te: "అతని యాత్రలో నిజంగా జరిగిన ఆరు క్షణాలు. మీరు ఎంచుకోండి. తర్వాత అతనేం చేశాడో చూడండి." },
  back: { en: "Turn back", te: "వెనక్కి తిరుగుతా" },
  on: { en: "Keep going", te: "ముందుకే వెళ్తా" },
  lost: { en: "Then you never see this.", te: "అయితే ఇది మీరు ఎప్పటికీ చూడరు." },
  found: { en: "So did he.", te: "అతనూ అదే చేశాడు." },
  next: { en: "The next moment", te: "తర్వాతి క్షణం" },
  finish: { en: "See how it ends", te: "చివరికి ఏమైంది?" },
  again: { en: "Choose again", te: "మళ్లీ ఎంచుకోండి" },
  after: {
    en: "Surgery once sent him home. Eleven months later he was back at the same campsite, and rode past it.",
    te: "ఒకసారి ఆపరేషన్ కోసం ఇంటికి వెళ్లాల్సి వచ్చింది. పదకొండు నెలల తర్వాత అదే క్యాంప్‌సైట్‌కు తిరిగొచ్చి, దాన్ని దాటి వెళ్లాడు.",
  },
} satisfies Record<string, Both>;

export const moments: Moment[] = [
  {
    id: "fall",
    mark: { en: "Day 1", te: "మొదటి రోజు" },
    ask: { en: "You have never toured before. On the very first day, you fall off.", te: "యాత్ర అనుభవం అసలు లేదు. మొదటి రోజే సైకిల్ మీద నుంచి పడ్డారు." },
    did: { en: "Villagers brought him water and food and showed him where to sleep. Fifteen days after leaving, he reached the southern tip of India.", te: "ఊరివాళ్లు నీళ్లు, భోజనం తెచ్చి, ఎక్కడ పడుకోవాలో చూపించారు. బయలుదేరిన పదిహేను రోజులకు భారతదేశపు దక్షిణ కొస చేరాడు." },
    before: { src: "/media/journey/india/12.jpg", alt: "Ranjith with his bicycle at the edge of the water", focus: "50% 5%", where: { en: "India", te: "ఇండియా" } },
    after: { src: "/media/journey/india/11.jpg", alt: "Ranjith with his arms wide at the sign that welcomes travellers to Khardung La", focus: "50% 45%", where: { en: "Khardung La, India", te: "ఖర్దుంగ్ లా, ఇండియా" } },
  },
  {
    id: "mother",
    mark: { en: "“No.”", te: "“వద్దు.”" },
    ask: { en: "You want to ride around the world. Your mother asks you to stay home.", te: "ప్రపంచమంతా తిరగాలని మీ కోరిక. అమ్మ ఇంట్లోనే ఉండమంటోంది." },
    did: { en: "He told her what he wanted. She said no. Then she said yes.", te: "తన కోరిక ఆమెకు చెప్పాడు. వద్దంది. తర్వాత సరే అంది." },
    before: { src: "/media/story/dock.jpg", alt: "Ranjith sitting on a dock with his camera, looking out over the water", focus: "35% 50%", where: { en: "His own photograph", te: "అతని సొంత ఫోటో" } },
    after: { src: "/media/journey/japan/2.jpg", alt: "Ranjith looking up among pink cherry blossom", focus: "66% 40%", where: { en: "Japan", te: "జపాన్" } },
  },
  {
    id: "bhagira",
    lost: { en: "He did neither. He waited.", te: "అతను రెండూ చేయలేదు. ఆగాడు." },
    found: { en: "First, he waited.", te: "ముందు అతను ఆగాడు." },
    mark: { en: "Bhagira", te: "భగీరా" },
    ask: { en: "Your dog falls ill on the road to the China border.", te: "చైనా సరిహద్దు దారిలో మీ కుక్కకు జబ్బు చేసింది." },
    did: { en: "He stopped the ride. He warmed water, sat beside Bhagira and waited until he was well. Then they went on, together.", te: "యాత్ర ఆపేశాడు. నీళ్లు వేడిచేసి ఇచ్చి, భగీరా పక్కనే కూర్చుని, కోలుకునే దాకా ఆగాడు. తర్వాత ఇద్దరూ కలిసి ముందుకు వెళ్లారు." },
    before: { src: "/media/story/bhagira-raft.jpg", alt: "Ranjith on a raft, holding his dog Bhagira in his arms", focus: "50% 45%", where: { en: "With Bhagira, India", te: "భగీరాతో, ఇండియా" } },
    after: { src: "/media/journey/india/7.jpg", alt: "Ranjith on his loaded bicycle, his dog Bhagira resting in the basket behind him", focus: "50% 45%", where: { en: "India", te: "ఇండియా" } },
  },
  {
    id: "rupees",
    side: "right",
    mark: { en: "₹150", te: "₹150" },
    ask: { en: "You are on the way to Thailand. This is all the money you have left.", te: "థాయ్‌లాండ్ దారిలో ఉన్నారు. మీ దగ్గర మిగిలిన డబ్బు ఇంతే." },
    did: { en: "He did not turn round. Friends sent what they could, then strangers did. Many asked him not to say who they were.", te: "వెనక్కి తిరగలేదు. స్నేహితులు చేతనైనంత పంపారు, తర్వాత తెలియనివాళ్లూ పంపారు. చాలామంది తమ పేరు చెప్పొద్దన్నారు." },
    before: { src: "/media/story/broke.jpg", alt: "Ranjith sitting with his eyes closed beside a green lake", focus: "50% 40%", where: { en: "Malaysia", te: "మలేషియా" } },
    after: { src: "/media/journey/malaysia/1.jpg", alt: "Ranjith riding away down a straight farm track with his arms stretched wide", focus: "52% 60%", where: { en: "Malaysia", te: "మలేషియా" } },
  },
  {
    id: "visa",
    mark: { en: "Refused", te: "తిరస్కరణ" },
    ask: { en: "Australia was the dream. It has refused your visa. Twice.", te: "ఆస్ట్రేలియా మీ కల. వీసా కాదన్నారు. అదీ రెండుసార్లు." },
    did: { en: "He rode more than 10,000 extra kilometres through other countries until his passport could answer for him. In October 2024, Australia said yes.", te: "తన పాస్‌పోర్టే సమాధానం చెప్పే వరకు వేరే దేశాల్లో అదనంగా 10,000 కిలోమీటర్లకు పైగా తొక్కాడు. 2024 అక్టోబర్‌లో ఆస్ట్రేలియా సరే అంది." },
    before: { src: "/media/journey/japan/1.jpg", alt: "Ranjith and his loaded bicycle on a city crossing with snow on the ground", focus: "50% 55%", where: { en: "Japan", te: "జపాన్" } },
    after: { src: "/media/journey/australia/2.jpg", alt: "Ranjith sitting on the steps of the Sydney Opera House", focus: "45% 60%", where: { en: "Sydney, Australia", te: "సిడ్నీ, ఆస్ట్రేలియా" } },
  },
  {
    id: "tent",
    lost: { en: "He had to. But he came back.", te: "తప్పలేదు. కానీ తిరిగొచ్చాడు." },
    found: { en: "He could not. But he came back.", te: "అతని వల్ల కాలేదు. కానీ తిరిగొచ్చాడు." },
    mark: { en: "7 days", te: "7 రోజులు" },
    ask: { en: "You are hurt in Italy, alone in a tent, in pain you cannot bear.", te: "ఇటలీలో గాయపడ్డారు. డేరాలో ఒంటరిగా, భరించలేని నొప్పితో ఉన్నారు." },
    did: { en: "This time his body decided. He flew home for surgery. Then he came back to the bicycle he had left behind, washed it, and rode on.", te: "ఈసారి నిర్ణయం అతని శరీరానిది. ఆపరేషన్ కోసం ఇంటికి వెళ్లాడు. తర్వాత, వదిలి వెళ్లిన సైకిల్ దగ్గరకే తిరిగొచ్చి, దాన్ని కడిగి, ముందుకు తొక్కాడు." },
    before: { src: "/media/journey/austria/2.jpg", alt: "Ranjith in a red and white woollen hat in his tent at night", focus: "58% 45%", where: { en: "Austria, the same month", te: "ఆస్ట్రియా, అదే నెలలో" } },
    after: { src: "/media/journey/italy/2.jpg", alt: "Ranjith laughing in his helmet, back on the bicycle in Italy", focus: "72% 45%", where: { en: "Italy, on his return", te: "ఇటలీ, తిరిగొచ్చాక" } },
  },
];

// Six regions as six slices of the world. x and y: where he is in the photograph, in %.
export const slicesTitle: Both = { en: "Six worlds, one bicycle", te: "ఆరు ప్రపంచాలు, ఒక్క సైకిల్" };
export type Slice = { region: Region; src: string; alt: string; x: number; y: number; title: Both; text: Both };
export const slices: Slice[] = [
  { region: "india", src: "/media/journey/india/1.jpg", alt: "Ranjith astride his loaded bicycle on a mountain road, clouds caught on the cliffs behind him", x: 42, y: 22, title: { en: "Over the high passes", te: "ఎత్తైన కనుమల మీదుగా" }, text: { en: "15,000 kilometres at home before he crossed a border.", te: "సరిహద్దు దాటకముందే సొంత దేశంలో 15,000 కిలోమీటర్లు." } },
  { region: "southeast-asia", src: "/media/journey/indonesia/1.jpg", alt: "Ranjith with arms outstretched on the rim of Ijen crater above its turquoise lake", x: 44, y: 62, title: { en: "Into the smoke", te: "పొగలోకి" }, text: { en: "In a gas mask, he climbed to a lake of acid.", te: "గ్యాస్ మాస్క్ వేసుకుని ఆమ్ల సరస్సు దాకా ఎక్కాడు." } },
  { region: "east-asia", src: "/media/journey/mongolia/3.jpg", alt: "Ranjith cooking beside his tent in low evening light on the steppe", x: 50, y: 55, title: { en: "Where the road ran out", te: "రోడ్డే లేని చోట" }, text: { en: "Snow in Japan. Two thousand kilometres of open sky in Mongolia.", te: "జపాన్‌లో మంచు. మంగోలియాలో రెండు వేల కిలోమీటర్ల ఆకాశం." } },
  { region: "australia", src: "/media/journey/australia/5.jpg", alt: "Ranjith standing alone on the centre line of an empty road under a low sky", x: 50, y: 55, title: { en: "The country that said no", te: "కాదన్న దేశం" }, text: { en: "Refused twice. He rode 3,000 kilometres across it anyway.", te: "రెండుసార్లు కాదన్నారు. అయినా అక్కడ 3,000 కిలోమీటర్లు తొక్కాడు." } },
  { region: "europe", src: "/media/journey/austria/1.jpg", alt: "Ranjith in front of green Alpine meadows and grey peaks", x: 60, y: 30, title: { en: "Hurt, healed, back again", te: "గాయం, కోలుకోవడం, మళ్లీ రాక" }, text: { en: "The Alps nearly beat him. An injury did, for eleven months.", te: "ఆల్ప్స్ దాదాపు ఓడించాయి. ఒక గాయం పదకొండు నెలలు ఆపేసింది." } },
  { region: "gulf", src: "/media/journey/united-arab-emirates/1.jpg", alt: "Ranjith laughing on his bicycle on a sunlit desert highway", x: 62, y: 34, title: { en: "Into the desert wind", te: "ఎడారి గాలికి ఎదురుగా" }, text: { en: "Seven kilometres an hour, and dinner brought to his tent.", te: "గంటకు ఏడు కిలోమీటర్లు. డేరా దగ్గరకే వచ్చిన భోజనం." } },
];

// Two films of the same road, running opposite ways.
export const film = {
  title: { en: "The same road gave him both", te: "రెండూ ఇచ్చింది ఒకే దారి" },
  hard: { en: "What it took", te: "పడిన కష్టం" },
  good: { en: "What it gave", te: "దక్కిన ఆనందం" },
} satisfies Record<string, Both>;
export type Frame = { slug: string; photo: number; say: Both };
export const strips: { id: "hard" | "good"; frames: Frame[] }[] = [
  {
    id: "hard",
    frames: [
      { slug: "mongolia", photo: 7, say: { en: "No road, only a track", te: "రోడ్డు లేదు, మట్టి దారే" } },
      { slug: "japan", photo: 0, say: { en: "Snow, slush and traffic", te: "మంచు, తడి, ట్రాఫిక్" } },
      { slug: "germany", photo: 1, say: { en: "Drying out in the tent", te: "డేరాలో తడి ఆరబెట్టుకుంటూ" } },
      { slug: "greece", photo: 1, say: { en: "Tired legs, one more hill", te: "అలసిన కాళ్లు, మరో కొండ" } },
      { slug: "mongolia", photo: 5, say: { en: "Home for the night", te: "ఈ రాత్రికి ఇల్లు ఇదే" } },
      { slug: "indonesia", photo: 1, say: { en: "Breathing through a mask", te: "మాస్క్ లోంచి ఊపిరి" } },
      { slug: "slovakia", photo: 0, say: { en: "Rain, and not much food", te: "వాన, తక్కువ తిండి" } },
      { slug: "greece", photo: 0, say: { en: "Cold morning, damp field", te: "చల్లని ఉదయం, తడి చేను" } },
    ],
  },
  {
    id: "good",
    frames: [
      { slug: "slovenia", photo: 0, say: { en: "A stranger’s locket", te: "తెలియని మహిళ ఇచ్చిన లాకెట్" } },
      { slug: "china", photo: 1, say: { en: "Dinner on a stick", te: "పుల్లకు గుచ్చిన విందు" } },
      { slug: "mongolia", photo: 3, say: { en: "A drink for a horse", te: "గుర్రానికి ఒక గిన్నె" } },
      { slug: "india", photo: 3, say: { en: "Arm in arm in Ladakh", te: "లద్దాఖ్‌లో చేయి చేయి కలిపి" } },
      { slug: "australia", photo: 3, say: { en: "The dog took the saddle", te: "సైకిల్ ఎక్కిన కుక్క" } },
      { slug: "india", photo: 12, say: { en: "A small turtle", te: "ఒక చిన్న తాబేలు" } },
      { slug: "hungary", photo: 0, say: { en: "One coffee, many jokes", te: "ఒక్క కాఫీ, బోలెడు జోకులు" } },
      { slug: "bulgaria", photo: 0, say: { en: "Lunch from strangers", te: "తెలియనివాళ్ల భోజనం" } },
    ],
  },
];

export const arms = {
  alt: { en: "Ranjith riding towards you with his arms spread wide", te: "చేతులు చాచి సైకిల్ తొక్కుతూ వస్తున్న రంజిత్" },
  countries: { en: "countries by bicycle", te: "దేశాలు, సైకిల్ మీద" },
  count: { en: "His own count, December 2026: more than 55,000 kilometres.", te: "అతని సొంత లెక్క, 2026 డిసెంబర్: 55,000 కిలోమీటర్లకు పైగా." },
  honours: { en: "People noticed", te: "జనం గుర్తించారు" },
} satisfies Record<string, Both>;
export const honoured: { title: Both; text: Both }[] = [
  { title: { en: "Kakatiya Puraskaram", te: "కాకతీయ పురస్కారం" }, text: { en: "Given in his home city, for his work for the environment.", te: "పర్యావరణం కోసం చేసిన పనికి, సొంత నగరంలో ఇచ్చారు." } },
  { title: { en: "TEDx speaker", te: "TEDx వక్త" }, text: { en: "Invited to tell his story on stage.", te: "తన కథ చెప్పమని వేదిక మీదకు పిలిచారు." } },
  { title: { en: "A shawl in Singapore", te: "సింగపూర్‌లో శాలువా" }, text: { en: "The Telugu community came out at night to honour him.", te: "తెలుగువాళ్లు రాత్రి వేళ వచ్చి సత్కరించారు." } },
];

export const night = {
  title: { en: "The next photo has not been taken yet.", te: "తర్వాతి ఫోటో ఇంకా తీయలేదు." },
  now: { en: "In December 2026 he was in Dubai. Oman is next. England is the goal.", te: "2026 డిసెంబర్‌లో దుబాయ్‌లో ఉన్నాడు. తర్వాత ఒమన్. గమ్యం ఇంగ్లండ్." },
  ask: { en: "What are you about to turn back from?", te: "మీరు దేని నుంచి వెనక్కి తిరగబోతున్నారు?" },
  help: { en: "Help him take it", te: "ఆ ఫోటోకు సాయం చేయండి" },
  alt: { en: "Silhouette of Ranjith lifting his bicycle. One wheel holds a photograph from the Emirates; the other is empty.", te: "సైకిల్ ఎత్తిన రంజిత్ నీడ. ఒక చక్రంలో ఎమిరేట్స్ ఫోటో ఉంది. మరొకటి ఖాళీగా ఉంది." },
} satisfies Record<string, Both>;

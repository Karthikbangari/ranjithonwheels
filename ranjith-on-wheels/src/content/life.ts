import type { Both } from "./lang";

// His whole life so far, newly written from his own account
// (manuscript pp. 16–66, 132–147) and, from 2025 on, his own videos. Every figure
// is stated there. OWNER: the family passages are personal; he should read them
// before launch.
export type Chapter = { id: string; mark: Both; title: Both; text: Both[]; photo?: { src: string; alt: string } };

export const life: Chapter[] = [
  {
    id: "konney",
    mark: { en: "Konney", te: "కొన్నె" },
    title: { en: "The boy at the pond", te: "చెరువు గట్టున పిల్లాడు" },
    text: [
      { en: "He grew up in Konney, a village near Warangal, in his grandparents’ house. His parents could not yet afford to keep the family under one roof.", te: "వరంగల్ దగ్గర కొన్నె అనే ఊళ్లో తాతయ్య వాళ్ల ఇంట్లో పెరిగాడు. కుటుంబమంతా ఒకే ఇంట్లో ఉండేంత స్తోమత అమ్మానాన్నలకు అప్పటికి లేదు." },
      { en: "Some mornings he borrowed another boy’s uniform to go to school. On others he walked to the pond with his grandfather, who taught him why the birds leave and how they know the way back.", te: "కొన్ని రోజులు వేరే అబ్బాయి యూనిఫాం అప్పు తెచ్చుకుని బడికి వెళ్లేవాడు. మరికొన్ని రోజులు తాతయ్యతో చెరువు దగ్గరకు నడిచేవాడు. పక్షులు ఎందుకు వెళ్లిపోతాయో, తిరిగి వచ్చే దారి వాటికి ఎలా తెలుస్తుందో తాతయ్య చెప్పేవాడు." },
    ],
  },
  {
    id: "fare",
    mark: { en: "₹12", te: "₹12" },
    title: { en: "The bus fare", te: "బస్సు ఛార్జీ" },
    text: [
      { en: "That was what a day of travel cost at his government college, and on many days he kept it. He walked, or asked strangers for a lift. Long before he crossed a border, he knew that someone usually stops.", te: "ప్రభుత్వ కాలేజీకి ఒక రోజు ప్రయాణ ఖర్చు అంతే. చాలా రోజులు ఆ డబ్బు దాచుకునేవాడు. నడిచేవాడు, లేదా తెలియనివాళ్లను లిఫ్ట్ అడిగేవాడు. సరిహద్దులు దాటడానికి ఎన్నో ఏళ్ల ముందే అతనికి ఒక సంగతి తెలుసు: ఎవరో ఒకరు ఆగుతారు." },
    ],
  },
  {
    id: "nights",
    mark: { en: "₹8,000", te: "₹8,000" },
    title: { en: "A month of night shifts", te: "నెల రోజుల నైట్ డ్యూటీ" },
    text: [
      { en: "He worked behind the counter of a medical shop in Warangal and studied between customers until he was a pharmacist himself. With the savings he bought his first motorbike.", te: "వరంగల్‌లో ఒక మెడికల్ షాపులో పనిచేశాడు. కస్టమర్ల మధ్యలో చదువుకుంటూనే ఫార్మసిస్టు అయ్యాడు. దాచిన డబ్బుతో తొలి బైక్ కొనుక్కున్నాడు." },
    ],
    photo: { src: "/media/story/motorbike.jpg", alt: "A young Ranjith leaning along his motorcycle at night" },
  },
  {
    id: "boss",
    mark: { en: "₹3 lakh", te: "₹3 లక్షలు" },
    title: { en: "A month, two years into his first job", te: "ఉద్యోగంలో చేరిన రెండేళ్లకే నెలకు" },
    text: [
      { en: "He joined a cosmetics company at ₹12,000 a month and climbed fast. He bought his mother gold. Then he took a franchise and became his own boss.", te: "నెలకు ₹12,000తో కాస్మెటిక్స్ కంపెనీలో చేరి వేగంగా ఎదిగాడు. అమ్మకు బంగారం కొన్నాడు. తర్వాత ఫ్రాంచైజీ తీసుకుని తనకు తానే యజమాని అయ్యాడు." },
    ],
  },
  {
    // The cause of the accident is the owner's correction (27 December 2026). The
    // manuscript (PDF p. 39) blames a drunk truck driver: do not put that back.
    id: "bed",
    mark: { en: "5 months", te: "5 నెలలు" },
    title: { en: "In bed", te: "మంచం మీద" },
    text: [
      { en: "At last he set out by motorbike to see India. On the way, rain had brought a landslide down and left rocks on the road. With water running over his helmet he could not see them. He rode into them and fell. He had several fractures and an operation. The business failed while he lay there, and he borrowed money to go on paying his staff. He cleared every debt, then closed the doors.", te: "ఎట్టకేలకు ఇండియా చూద్దామని బైక్ మీద బయలుదేరాడు. దారిలో వానకు కొండచరియలు విరిగి, రోడ్డు మీద రాళ్లు పడి ఉన్నాయి. హెల్మెట్ మీద వాన నీళ్లతో అవి కనిపించలేదు. వాటి మీదకు ఎక్కించి కింద పడ్డాడు. చాలా చోట్ల ఎముకలు విరిగాయి, ఆపరేషన్ జరిగింది. మంచం మీద ఉండగానే వ్యాపారం దెబ్బతింది. అప్పు చేసి మరీ సిబ్బందికి జీతాలు ఇస్తూ వచ్చాడు. అన్ని అప్పులూ తీర్చాకే తలుపులు మూసేశాడు." },
    ],
  },
  {
    id: "father",
    mark: { en: "2020", te: "2020" },
    title: { en: "Ten days with his father", te: "నాన్నతో పది రోజులు" },
    text: [
      { en: "They had never found it easy to talk. In 2020 he went home, and one night they finally did, for hours.", te: "వాళ్లిద్దరి మధ్య మాటలు ఎప్పుడూ తక్కువే. 2020లో ఇంటికి వెళ్లాడు. ఒక రాత్రి తొలిసారి గంటల తరబడి మాట్లాడుకున్నారు." },
      { en: "In the morning his father’s chest was tight. It was Covid. For ten days he did not leave his side. He found the oxygen, held his hand and walked him with an arm around his shoulders. His father died at six in the morning on 25 July 2020.", te: "తెల్లారేసరికి నాన్నకు ఛాతీ బిగుసుకుపోయింది. కోవిడ్. పది రోజులు పక్కనుంచి కదల్లేదు. ఆక్సిజన్ సంపాదించాడు, చేయి పట్టుకున్నాడు, భుజం మీద చేయి వేసి నడిపించాడు. 2020 జూలై 25 ఉదయం ఆరు గంటలకు నాన్న కన్నుమూశారు." },
    ],
    photo: { src: "/media/story/father.jpg", alt: "Ranjith in profile against a low golden sun" },
  },
  {
    id: "mother",
    mark: { en: "One night", te: "ఒక రాత్రి" },
    title: { en: "“Now live for yourself.”", te: "“ఇక నీకోసం బతుకు.”" },
    text: [
      { en: "His mother said it, when he had settled everyone but himself. He lay awake with his phone and came across a man of 45, travelling by bicycle. He watched it again and again.", te: "అందరి జీవితాలూ చక్కబెట్టి తనని మాత్రం మరిచిన కొడుకుతో అమ్మ అన్న మాట అది. ఆ రాత్రి నిద్రపట్టక ఫోన్ చూస్తుంటే, సైకిల్ మీద తిరుగుతున్న 45 ఏళ్ల మనిషి కనిపించాడు. ఆ వీడియో మళ్లీ మళ్లీ చూశాడు." },
      { en: "By morning he had decided. He was unfit and had never toured. He changed how he ate, slept and trained, and bought a bicycle.", te: "తెల్లారేసరికి నిర్ణయించేసుకున్నాడు. ఫిట్‌నెస్ లేదు, యాత్ర అనుభవం లేదు. తిండి, నిద్ర, వ్యాయామం అన్నీ మార్చుకుని సైకిల్ కొన్నాడు." },
    ],
    photo: { src: "/media/story/dock.jpg", alt: "Ranjith sitting on a dock with his camera, looking out over the water" },
  },
  {
    id: "first",
    mark: { en: "6 April 2021", te: "2021 ఏప్రిల్ 6" },
    title: { en: "Four in the morning, Hyderabad", te: "తెల్లవారుజామున నాలుగు, హైదరాబాద్" },
    text: [
      { en: "He rides out of the city and falls off on the first day. Villagers bring water and food, and show him where to pitch his tent.", te: "నగరం దాటాడు. తొలి రోజే సైకిల్ మీద నుంచి పడ్డాడు. ఊరివాళ్లు నీళ్లు, భోజనం తెచ్చారు. డేరా ఎక్కడ వేసుకోవాలో చూపించారు." },
      { en: "On 21 April, after 1,500 kilometres, he reaches Kanyakumari, where India ends. He sits down at sunset and gives the ride to his father.", te: "ఏప్రిల్ 21న, 1,500 కిలోమీటర్ల తర్వాత, భారతదేశం ముగిసే కన్యాకుమారి చేరాడు. సూర్యాస్తమయం వేళ కూర్చుని ఆ యాత్రను నాన్నకు అంకితం చేశాడు." },
      { en: "At home his mother asks him to stay now. He tells her he wants to ride around the world. She says no. Then she says yes.", te: "ఇంటికి వచ్చాక ఇక ఉండిపొమ్మంది అమ్మ. ప్రపంచమంతా సైకిల్ మీద తిరుగుతానన్నాడు. వద్దంది. తర్వాత సరే అంది." },
    ],
    photo: { src: "/media/journey/india/2.jpg", alt: "Silhouette of Ranjith lifting his bicycle overhead at sunset beside the water" },
  },
  {
    id: "ladakh",
    mark: { en: "Ladakh", te: "లద్దాఖ్" },
    title: { en: "The top of his own country", te: "సొంత దేశపు శిఖరం" },
    text: [
      { en: "Four months after the fall on day one, the man who had never toured rode over the Himalaya and came down again to Mumbai. In Ladakh, villagers stood in line with him, arm in arm, for a photograph.", te: "మొదటి రోజే పడిపోయిన మనిషి, యాత్ర అనుభవమే లేని మనిషి, నాలుగు నెలలకే హిమాలయాలు దాటి ముంబై చేరాడు. లద్దాఖ్‌లో ఊరివాళ్లు చేయి చేయి కలిపి అతనితో ఫోటో దిగారు." },
      { en: "Of every road he has ridden since, he still puts the one from Manali to Leh among the wonders of the world.", te: "ఆ తర్వాత ఎన్నో దారులు తొక్కాడు. అయినా మనాలి నుంచి లేహ్ దారి ప్రపంచ వింతల్లో ఒకటి అంటాడు." },
    ],
    photo: { src: "/media/journey/india/11.jpg", alt: "Ranjith with his arms wide at the sign that welcomes travellers to Khardung La" },
  },
  {
    id: "bhagira",
    mark: { en: "Bhagira", te: "భగీరా" },
    title: { en: "The friend in the basket", te: "బుట్టలోని స్నేహితుడు" },
    text: [
      { en: "On the road from Hyderabad to the China border he was not alone. Bhagira rode behind him in a basket built for the purpose, barking at strangers and stealing the attention.", te: "హైదరాబాద్ నుంచి చైనా సరిహద్దు దారిలో అతను ఒంటరి కాదు. దానికోసమే కట్టించిన బుట్టలో భగీరా వెనక కూర్చుని, కొత్తవాళ్లను చూసి మొరుగుతూ, అందరి చూపూ తనవైపే తిప్పుకునేది." },
      { en: "They shared the food and the tent. When Bhagira fell ill, the ride stopped. He warmed water, sat beside him and waited until he was well.", te: "తిండి, డేరా ఇద్దరివీ. భగీరాకు జబ్బు చేస్తే యాత్ర ఆగిపోయింది. నీళ్లు వేడిచేసి ఇచ్చి, పక్కనే కూర్చుని, కోలుకునే దాకా ఆగాడు." },
    ],
    photo: { src: "/media/journey/india/7.jpg", alt: "Ranjith on his loaded bicycle, his dog Bhagira resting in the basket behind him" },
  },
  {
    id: "rupees",
    mark: { en: "₹150", te: "₹150" },
    title: { en: "All that was left", te: "మిగిలింది అంతే" },
    text: [
      { en: "He found it in his account on the way to Thailand. Friends sent what they could. Then strangers did. Many asked him not to say who they were.", te: "థాయ్‌లాండ్ దారిలో ఖాతా చూస్తే ఉన్నది అంతే. స్నేహితులు చేతనైనంత పంపారు. తర్వాత తెలియనివాళ్లూ పంపారు. చాలామంది తమ పేరు చెప్పొద్దన్నారు." },
    ],
    photo: { src: "/media/story/broke.jpg", alt: "Ranjith sitting with his eyes closed beside a green lake" },
  },
  {
    id: "ferry",
    mark: { en: "32 hours", te: "32 గంటలు" },
    title: { en: "No signal, only the sea", te: "సిగ్నల్ లేదు, సముద్రమే" },
    text: [
      { en: "That was the ferry from Singapore to Indonesia: 32 hours alone with his own thoughts. At the other end he put on a gas mask and climbed into the smoke of Ijen, where miners carry sulphur out on their shoulders.", te: "సింగపూర్ నుంచి ఇండోనేషియాకు ఫెర్రీ అది. 32 గంటలు తన ఆలోచనలతో ఒంటరిగా. దిగాక గ్యాస్ మాస్క్ పెట్టుకుని ఇజెన్ పొగలోకి ఎక్కాడు. అక్కడ కార్మికులు గంధకాన్ని భుజాల మీద మోసుకెళ్తారు." },
    ],
    photo: { src: "/media/journey/indonesia/2.jpg", alt: "Ranjith in a gas mask on the yellow sulphur slopes of the crater" },
  },
  {
    id: "snow",
    mark: { en: "Japan", te: "జపాన్" },
    title: { en: "He rode into the snow", te: "మంచులోకి తొక్కాడు" },
    text: [
      { en: "West from Tokyo it fell on him as he rode, an Indian flag on the back of the bicycle. He kept on until the cherry trees opened, and whole towns came outside to sit beneath them.", te: "టోక్యో నుంచి పడమరకు తొక్కుతుంటే మంచు కురుస్తూనే ఉంది. సైకిల్ వెనక భారత జెండా. చెర్రీ చెట్లు పూసే దాకా ముందుకే వెళ్లాడు. అప్పుడు ఊళ్లకు ఊళ్లే బయటికి వచ్చి వాటి కింద కూర్చున్నాయి." },
    ],
    photo: { src: "/media/journey/japan/3.jpg", alt: "Ranjith with his face turned up to falling snow at night" },
  },
  {
    id: "refused",
    mark: { en: "October 2024", te: "2024 అక్టోబర్" },
    title: { en: "Australia says yes", te: "ఆస్ట్రేలియా సరే అంది" },
    text: [
      { en: "It had turned down his visa two times. He rode more than 10,000 extra kilometres through other countries until his passport could answer for him.", te: "అంతకుముందు రెండుసార్లు వీసా కాదంది. తన పాస్‌పోర్టే సమాధానం చెప్పే వరకు వేరే దేశాల్లో అదనంగా 10,000 కిలోమీటర్లకు పైగా తొక్కాడు." },
    ],
    photo: { src: "/media/journey/australia/2.jpg", alt: "Ranjith sitting on the steps of the Sydney Opera House" },
  },
  {
    id: "italy",
    mark: { en: "2025", te: "2025" },
    title: { en: "Seven days in a tent", te: "డేరాలో ఏడు రోజులు" },
    text: [
      { en: "An injury in Italy sent him home for surgery. Eleven months later he rode back to the same campsite, and this time he rode on past it.", te: "ఇటలీలో తగిలిన గాయం అతన్ని ఆపరేషన్ కోసం ఇంటికి పంపింది. పదకొండు నెలల తర్వాత అదే క్యాంప్‌సైట్‌కు తిరిగి తొక్కాడు. ఈసారి దాన్ని దాటి ముందుకు వెళ్లాడు." },
    ],
    photo: { src: "/media/journey/italy/2.jpg", alt: "Ranjith laughing in his helmet, back on the bicycle in Italy" },
  },
  {
    id: "now",
    mark: { en: "December 2026", te: "2026 డిసెంబర్" },
    title: { en: "Dubai, and not finished", te: "దుబాయ్. ఇంకా అయిపోలేదు" },
    text: [
      { en: "By his own count he has ridden more than 55,000 kilometres through 36 countries. Oman is next. England is the goal.", te: "అతని లెక్క ప్రకారం 36 దేశాల్లో 55,000 కిలోమీటర్లకు పైగా తొక్కాడు. తర్వాత ఒమన్. గమ్యం ఇంగ్లండ్." },
    ],
    photo: { src: "/media/journey/united-arab-emirates/1.jpg", alt: "Ranjith laughing on his bicycle on a sunlit desert highway" },
  },
];

export const lessons: { title: Both; text: Both }[] = [
  { title: { en: "Start before you are ready.", te: "సిద్ధమయ్యే దాకా ఆగకు." }, text: { en: "He was not an athlete. He became one by riding.", te: "అతను క్రీడాకారుడు కాదు. తొక్కుతూ అయ్యాడు." } },
  { title: { en: "Take the cheap, slow way.", te: "చవకైన, నెమ్మదైన దారి పట్టు." }, text: { en: "A bicycle needs no fuel and costs little to run. It also lets people talk to you.", te: "సైకిల్‌కు పెట్రోల్ అక్కర్లేదు, ఖర్చు తక్కువ. పైగా మనుషులు ఆగి మాట్లాడతారు." } },
  { title: { en: "Own less.", te: "తక్కువతో బతుకు." }, text: { en: "He has slept in a police station, a mosque and a cotton field, and says no hotel comes close to a tent under the stars.", te: "పోలీస్ స్టేషన్‌లో, మసీదులో, పత్తి చేనులో పడుకున్నాడు. నక్షత్రాల కింద డేరాకు ఏ హోటలూ సాటి రాదంటాడు." } },
  { title: { en: "When they say no, keep working.", te: "కాదన్నా పని ఆపకు." }, text: { en: "The yes came more than 10,000 kilometres later.", te: "సరే అనే మాట 10,000 కిలోమీటర్లకు పైగా తొక్కాక వచ్చింది." } },
  { title: { en: "Wait for whoever is with you.", te: "తోడున్నవాళ్ల కోసం ఆగు." }, text: { en: "He learned that one from a dog.", te: "ఇది అతనికి ఒక కుక్క నేర్పింది." } },
];

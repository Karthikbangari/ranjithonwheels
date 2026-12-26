// The countries, in the order he rode them. Each `story` is newly written from
// one of two sources, named in `source` and never linked: his own account of his
// life (manuscript pages, noted beside it) or his own videos (month). Nothing is invented; a detail with
// no source is left out.
//
// OWNER: by his own count there are 36 countries. These are the 34 we can name.

export type Region = "india" | "southeast-asia" | "east-asia" | "australia" | "europe" | "gulf";

export const regions: { id: Region; name: string }[] = [
  { id: "india", name: "Home" },
  { id: "southeast-asia", name: "South and Southeast Asia" },
  { id: "east-asia", name: "East Asia" },
  { id: "australia", name: "Australia" },
  { id: "europe", name: "Europe" },
  { id: "gulf", name: "Turkey and the Gulf" },
];

export type Photo = {
  alt: string;
  // CSS object-position for the point that must survive any crop.
  focus?: string;
};

export type Country = {
  slug: string;
  name: string;
  region: Region;
  headline: string;
  story: string[];
  km?: number;
  via?: string[];
  source: string;
  // Files are /media/journey/<slug>/1.jpg, 2.jpg … in this order; 1 is the cover.
  photos: [Photo, ...Photo[]];
};

export const photoSrc = (slug: string, index: number) => `/media/journey/${slug}/${index + 1}.jpg`;

export const countries: Country[] = [
  {
    slug: "india",
    name: "India",
    region: "india",
    headline: "15,000 kilometres before the first border.",
    km: 15000,
    via: ["Hyderabad", "Kanyakumari", "Kochi", "Ladakh", "Amritsar", "Mumbai", "Howrah", "Shillong"],
    story: [
      "He learned to be a cyclist at home. First south to Kanyakumari and back up the coast through Goa, then north over the high passes to Ladakh, then east to the China border with his dog Bhagira in the basket.",
      "He crossed a river in a round basket boat with the bicycle on board, was given an oil massage and a bath under the falls at Hogenakkal, and ate in the gurdwaras of Punjab, where volunteers clean the shoes of every guest.",
      "Of every road he has ridden since, he still puts the one from Manali to Leh among the wonders of the world.",
    ],
    source: "His own account", // manuscript pp. 55–83
    photos: [
      { alt: "Ranjith astride his loaded bicycle on a mountain road, clouds caught on the cliffs behind him", focus: "42% 50%" },
      { alt: "Silhouette of Ranjith lifting his bicycle overhead at sunset beside the water" },
      { alt: "Ranjith beside the blue water of Pangong Lake in Ladakh" },
      { alt: "Ranjith standing arm in arm with a line of villagers in a poplar grove in Ladakh" },
      { alt: "Ranjith and his bicycle in a round basket boat" },
      { alt: "Ranjith lifting his bicycle overhead in front of the painted sign at Khardung La" },
      { alt: "Ranjith on his loaded bicycle, his dog Bhagira resting in the basket behind him" },
      { alt: "Ranjith paddling a red kayak as the sun goes down" },
      { alt: "Ranjith standing in a pool beneath a waterfall" },
      { alt: "Ranjith and his bicycle among prayer flags in the mountains" },
      { alt: "Ranjith with his arms wide at the sign that welcomes travellers to Khardung La" },
      { alt: "Ranjith with his bicycle at the edge of the water" },
      { alt: "Ranjith smiling down at a small turtle in his gloved hands" },
    ],
  },
  {
    slug: "sri-lanka",
    name: "Sri Lanka",
    region: "southeast-asia",
    headline: "The elephants came out of the trees.",
    km: 2700,
    via: ["Colombo", "Galle", "Hambantota", "Ella", "Anuradhapura", "Vavuniya"],
    story: [
      "He was drinking water at the roadside when the forest began to crash. Elephants, several of them, came onto the road and people ran. He picked up the bicycle, took a steep side trail and stayed behind a row of big trees until they had passed.",
      "A local friend also brought him to the Veddha, the island’s forest people, who receive outsiders only when someone they trust makes the introduction.",
      "He climbed Sigiriya with the bicycle parked far below. He dedicated this ride to Ratan Tata.",
    ],
    source: "His own account", // manuscript pp. 67–68 and 84–87
    photos: [
      { alt: "Ranjith on the path to Sigiriya, the great rock rising behind him", focus: "47% 50%" },
      { alt: "Ranjith and his bicycle on a bridge in front of a waterfall" },
      { alt: "Ranjith sitting on the steps between the giant stone lion’s paws at Sigiriya" },
      { alt: "Ranjith standing in front of a white waterfall" },
    ],
  },
  {
    slug: "vietnam",
    name: "Vietnam",
    region: "southeast-asia",
    headline: "Everything was different except the kindness.",
    km: 1800,
    via: ["Hanoi", "Ninh Binh", "Ha Long Bay", "Da Nang", "Ho Chi Minh City"],
    story: [
      "Different gods, different greetings, different money, different food. Vietnam was the first real culture shock of his life on the road, and people he could not speak to kept feeding him.",
      "At Tam Coc he watched farmers tend rice from boats, in fields of standing water. He stayed two days, just looking.",
      "He ended underground, crawling through the Cu Chi tunnels outside Ho Chi Minh City.",
    ],
    source: "His own account", // manuscript pp. 88–93
    photos: [
      { alt: "Ranjith with his bicycle on an empty road beneath green limestone hills", focus: "45% 60%" },
      { alt: "A small boat on a river running between bright yellow rice fields" },
      { alt: "Ranjith in a life jacket on a rowing boat among limestone cliffs" },
    ],
  },
  {
    slug: "cambodia",
    name: "Cambodia",
    region: "southeast-asia",
    headline: "The Ramayana, carved in stone.",
    km: 1000,
    via: ["Phnom Penh", "Siem Reap"],
    story: [
      "Chants carried through the villages at every hour, and young boys studied as monks.",
      "At Angkor Wat he found the epic he had grown up with, told from beginning to end along the temple walls: battles, gods and moments of grace, cut by hand, thousands of kilometres from home.",
    ],
    source: "His own account", // manuscript pp. 94–97
    photos: [
      { alt: "Ranjith and a fellow cyclist with loaded bicycles, surrounded by children outside a temple" },
      { alt: "Ranjith standing before the stone towers of an Angkor temple" },
    ],
  },
  {
    slug: "thailand",
    name: "Thailand",
    region: "southeast-asia",
    headline: "₹150 left in the bank.",
    km: 2200,
    via: ["Bangkok", "Songkhla", "Betong"],
    story: [
      "On the way to Thailand he checked his bank account and found 150 rupees. He did not turn round. Friends sent a little, then strangers did, and people he had never met bought him meals.",
      "He found Ganesha worshipped beside the Buddha, ate omelettes made with flowers, and left by small boat in a storm that soaked everything he owned.",
    ],
    source: "His own account", // manuscript pp. 98–101 and 140–141
    photos: [
      { alt: "Ranjith with two friends and his loaded bicycle outside a bicycle shop" },
      { alt: "Ranjith with two local people beside a farm vehicle under palm trees" },
    ],
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    region: "southeast-asia",
    headline: "Tamil spoken under the palm trees.",
    km: 1500,
    via: ["Gerik", "Ipoh", "Kuala Lumpur", "Seremban", "Johor Bahru"],
    story: [
      "The back roads ran quietly through tiger and elephant reserves, then through palm plantations that filled the horizon.",
      "He had not expected to hear Tamil. Families whose great-grandparents had crossed the sea still cooked the food of the south, and for an evening at a time he was nearly home.",
      "He remembers the clean air, and the durian.",
    ],
    source: "His own account", // manuscript pp. 102–105
    photos: [
      { alt: "Ranjith riding away down a straight farm track with his arms stretched wide under a huge sky", focus: "52% 60%" },
      { alt: "His bicycle resting against a guardrail beside a forest road" },
      { alt: "Ranjith resting in the shade beside a green lake" },
      { alt: "The road ahead over his handlebars, green mountains in the distance" },
      { alt: "Ranjith on his loaded bicycle in the evening sun" },
    ],
  },
  {
    slug: "singapore",
    name: "Singapore",
    region: "southeast-asia",
    headline: "A city that wastes nothing.",
    km: 200,
    via: ["Johor Bahru", "Singapore"],
    story: [
      "It was the shortest ride of the journey and one of the most useful. For a man carrying a message about pollution, a country that sorts, recycles and cleans up after itself was a lesson he could show people.",
      "The Telugu community came out at night to honour him with a shawl and a certificate.",
    ],
    source: "His own account and videos", // manuscript pp. 106–109
    photos: [
      { alt: "Ranjith laughing on the Singapore waterfront, the towers of the city across the bay" },
      { alt: "Ranjith on his bicycle in a yellow helmet near the Singapore crossing" },
      { alt: "Ranjith wearing a shawl among a cheering crowd holding the Indian flag at night" },
    ],
  },
  {
    slug: "indonesia",
    name: "Indonesia",
    region: "southeast-asia",
    headline: "Thirty-two hours without a signal.",
    km: 2100,
    via: ["Bintan", "Surabaya", "Bali", "Nusa Penida", "Lombok"],
    story: [
      "The ferry from Singapore took 32 hours, with no signal at all. He sat with the sea and his own thoughts.",
      "Then came roads named after Rama and shrines to Ganesha. In a gas mask, he climbed to the crater of Ijen, where a turquoise lake of acid lies under drifting smoke and miners carry sulphur out on their shoulders.",
    ],
    source: "His own account", // manuscript pp. 110–113 and 145
    photos: [
      { alt: "Ranjith with arms outstretched on the rim of Ijen crater above its turquoise lake", focus: "44% 60%" },
      { alt: "Ranjith in a gas mask on the yellow sulphur slopes of the crater" },
      { alt: "Ranjith and a Balinese dancer in gold costume, palms pressed together in greeting" },
      { alt: "The last light of sunset over a rocky shore" },
    ],
  },
  {
    slug: "china",
    name: "China",
    region: "east-asia",
    headline: "Strangers kept handing him food.",
    km: 2000,
    via: ["Shanghai", "Hangzhou", "Shaoxing", "Taizhou", "Wenzhou"],
    story: [
      "He started beneath the towers of Shanghai with a map so exact it counted down the traffic lights.",
      "It was not the technology he talked about afterwards. It was a woman at the roadside with a box of fruit, a family who made room for him and his bicycle, and riders who fell in beside him and gave him a thumbs up.",
    ],
    source: "His own account", // manuscript pp. 114–117
    photos: [
      { alt: "Ranjith between two cyclists giving a thumbs up on a tree-lined road" },
      { alt: "Ranjith grinning over a handful of grilled skewers at a food stall" },
      { alt: "Ranjith and his loaded bicycle in a bright living room with a woman and a boy" },
      { alt: "A woman giving Ranjith a box of fruit at the roadside" },
    ],
  },
  {
    slug: "japan",
    name: "Japan",
    region: "east-asia",
    headline: "He rode into the snow, then into the blossom.",
    km: 1200,
    via: ["Tokyo", "Osaka", "Fukuoka"],
    story: [
      "From Tokyo he rode west through falling snow, with an Indian flag on the back of the bicycle.",
      "What moved him was the humility: the care people took with everything, and how much responsibility children were trusted with.",
      "Then the cherry trees opened, and whole towns came outside to sit beneath them.",
    ],
    source: "His own account", // manuscript pp. 118–121
    photos: [
      { alt: "Ranjith and his loaded bicycle on a city crossing with snow on the ground" },
      { alt: "Ranjith looking up among pink cherry blossom" },
      { alt: "Ranjith with his face turned up to falling snow at night" },
      { alt: "Ranjith with a smiling motorcyclist he met on the road" },
      { alt: "The path ahead over his handlebars, a little snow on the grass" },
    ],
  },
  {
    slug: "south-korea",
    name: "South Korea",
    region: "east-asia",
    headline: "A country where you can always pitch a tent.",
    km: 2000,
    via: ["Busan", "Ulsan", "Seoul", "Daejeon", "Suncheon"],
    story: [
      "Clean water, clean washrooms and somewhere safe to camp, almost anywhere he stopped. For a man who lives in a tent there is no better welcome.",
      "The road up the east coast from Ulsan to Sokcho, with green hills on one side and the sea on the other, is one of the five places he tells everyone to see.",
    ],
    source: "His own account", // manuscript pp. 122–125 and 144
    photos: [
      { alt: "Ranjith riding with his arms spread wide down an avenue of cherry blossom", focus: "50% 35%" },
      { alt: "Ranjith with his bicycle on a sea wall, Indian flag flying, waves behind" },
      { alt: "Ranjith cycling with open arms past a field of red flowers" },
      { alt: "Ranjith sitting among tall white daisies" },
      { alt: "Ranjith beside a high-speed train" },
      { alt: "Ranjith with his arms spread wide" },
    ],
  },
  {
    slug: "taiwan",
    name: "Taiwan",
    region: "east-asia",
    headline: "Built to stand when the ground moves.",
    km: 1000,
    via: ["Taipei", "Taichung", "Chiayi", "Kaohsiung", "Taitung", "Hualien"],
    story: [
      "He rode right round the island: wet heat, green rice, mountains lost in cloud.",
      "The earth shakes often here, so the buildings are engineered to ride it out.",
    ],
    source: "His own account", // manuscript pp. 126–129
    photos: [
      { alt: "A broad waterfall pouring through forest, seen from above" },
      { alt: "Rice fields running to cloud-covered mountains" },
      { alt: "Ranjith with two friends in front of a lit bridge at night" },
    ],
  },
  {
    slug: "mongolia",
    name: "Mongolia",
    region: "east-asia",
    headline: "Two thousand kilometres of sky.",
    km: 2000,
    via: ["Ulaanbaatar", "Mörön", "Ulaangom", "Khovd", "Altai"],
    story: [
      "Most of it had no tarmac. The track split, faded and came back, and he followed it.",
      "At night he put his tent on the grass, or a family opened the door of their ger. They fed him dumplings and fermented mare’s milk, and the children climbed on the bicycle.",
      "He sends anyone who loves an empty road to the red cliffs of Bayanzag.",
    ],
    source: "His own account", // manuscript pp. 130–135 and 145
    photos: [
      { alt: "Ranjith riding across an empty green steppe with his arms stretched wide", focus: "56% 60%" },
      { alt: "Ranjith sitting on a red dirt track that runs to the horizon, bicycle behind him" },
      { alt: "Ranjith cooking beside his tent in low evening light on the steppe" },
      { alt: "Ranjith holding out a bowl to a horse" },
      { alt: "Ranjith standing with his loaded bicycle under white clouds" },
      { alt: "His tent and his bicycle, with the Indian flag, beside a fence" },
      { alt: "A white ger on the open steppe, bicycles beside it" },
      { alt: "Two wheel ruts running through green fields to the horizon, seen from the saddle" },
    ],
  },
  {
    slug: "australia",
    name: "Australia",
    region: "australia",
    headline: "Refused twice. Ridden anyway.",
    km: 3000,
    via: ["Twelve Apostles", "Melbourne", "Canberra", "Sydney", "Gold Coast", "Brisbane"],
    story: [
      "This was the country he had set out for. Australia refused his visa, and then refused it again.",
      "So he went and earned it. He rode through one country after another until his passport told a different story, more than 10,000 extra kilometres, and in October 2024 the visa came.",
      "Then he rode from the Great Ocean Road to Brisbane, past kangaroos and along empty dirt roads, and dedicated it to every Indian.",
    ],
    source: "His own account and videos", // manuscript pp. 132–139
    photos: [
      { alt: "Two loaded bicycles side by side on a long dirt road, seen from above", focus: "50% 45%" },
      { alt: "Ranjith sitting on the steps of the Sydney Opera House" },
      { alt: "Ranjith crouching to feed a kangaroo" },
      { alt: "Ranjith with an Australian family and their dog, which is sitting on his bicycle" },
      { alt: "Ranjith standing alone on the centre line of an empty road under a low sky" },
    ],
  },
  {
    slug: "france",
    name: "France",
    region: "europe",
    headline: "Asleep beside the river.",
    story: ["The road to England opened in the summer of 2025 with heat hard enough to stop him in the shade, and nights in a tent on the riverbank."],
    source: "His own videos, summer 2025",
    photos: [{ alt: "Ranjith smiling in the doorway of his tent on a green campsite" }, { alt: "Ranjith in his helmet in a French town square" }],
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    region: "europe",
    headline: "Onions chopped, dinner for everyone.",
    story: ["Telugu students took him in, showed him their city and cooked with him. A few days later he rode out of Switzerland and into Germany in a single day."],
    source: "His own videos, summer 2025",
    photos: [{ alt: "Ranjith sitting in his open tent in the morning sun" }, { alt: "Ranjith cooking with two friends in a kitchen" }],
  },
  {
    slug: "germany",
    name: "Germany",
    region: "europe",
    headline: "Rain, forest and a Ganesha festival.",
    story: [
      "He rode alone through the forest and was soaked to the skin. He dried out in his tent and carried on.",
      "In the middle of it he met a Sri Lankan community celebrating Ganesh Chaturthi, and was a guest at a festival from home.",
    ],
    source: "His own videos, September 2025",
    photos: [
      { alt: "Ranjith pointing out over a German lake under evening cloud" },
      { alt: "Ranjith in an orange and blue jacket inside his tent" },
      { alt: "Orange pumpkins piled on a roadside farm stall" },
    ],
  },
  {
    slug: "austria",
    name: "Austria",
    region: "europe",
    headline: "The mountain he thought he could not climb.",
    story: [
      "The Alps were the hardest climbing of the ride so far. Nights were cold and thin on sleep, and four days of filming were lost for good. The memory is all that is left of them.",
      "A year later he came back, 90 kilometres in a day from Bratislava to Vienna.",
    ],
    source: "His own videos, September 2025 and September 2026",
    photos: [{ alt: "Ranjith in front of green Alpine meadows and grey peaks" }, { alt: "Ranjith in a red and white woollen hat in his tent at night" }],
  },
  {
    slug: "italy",
    name: "Italy",
    region: "europe",
    headline: "Where it all went wrong, and where he began again.",
    story: [
      "In September 2025 an injury stopped him near Trieste. He lay in his tent at a campsite for seven days, in pain he later called unbearable. Then he had to give in: home to India, and surgery.",
      "The following August he flew back to the bicycle he had left behind, washed it, fitted a new saddle and rode the same road to the same campsite. This time he kept going.",
    ],
    source: "His own videos, September 2025 and August 2026",
    photos: [
      { alt: "Ranjith in front of coloured houses near Venice" },
      { alt: "Ranjith laughing in his helmet, back on the bicycle" },
      { alt: "Ranjith on a sunlit Italian street" },
    ],
  },
  {
    slug: "slovenia",
    name: "Slovenia",
    region: "europe",
    headline: "A locket, in the rain.",
    story: ["It rained from Trieste onward, almost all day. A woman he had never met stopped him, fastened a small locket around his neck and sent him on. He wore it to that night’s campsite."],
    source: "His own videos, August 2026",
    photos: [{ alt: "A woman fastening a locket around Ranjith’s neck on a wet street", focus: "62% 40%" }, { alt: "Ranjith riding a sunny road beside a stone wall" }],
  },
  {
    slug: "croatia",
    name: "Croatia",
    region: "europe",
    headline: "Zagreb, with someone from home.",
    story: ["He kept meeting Indians at work a long way from home. One Telugu host gave him a place to stay, and the two of them walked the capital together: St. Mark’s Church, the funicular, the old tunnel under the hill."],
    source: "His own videos, August 2026",
    photos: [{ alt: "Ranjith and a friend walking through a leafy square in Zagreb" }, { alt: "A smiling friend on a sunny Croatian street" }],
  },
  {
    slug: "hungary",
    name: "Hungary",
    region: "europe",
    headline: "One coffee, a whole table of friends.",
    story: ["He stopped for a coffee just past the border and could not get away. The older men at the next table had questions, and then jokes. He still rode 87 kilometres that day and put his tent up beside Lake Balaton."],
    source: "His own videos, September 2026",
    photos: [{ alt: "Ranjith laughing at a café table in Hungary with an older man beside him", focus: "48% 40%" }, { alt: "Ranjith waving from inside his tent" }],
  },
  {
    slug: "slovakia",
    name: "Slovakia",
    region: "europe",
    headline: "Ninety cold kilometres to Bratislava.",
    story: ["Steady rain, not much food and less energy. Then the lights of the city."],
    source: "His own videos, September 2026",
    photos: [
      { alt: "Ranjith riding a path between fields under a grey sky" },
      { alt: "Ranjith talking with a cyclist in a red vest beside the water" },
      { alt: "Ranjith, in black with sunglasses, standing between two smiling men on a green steel bridge in Bratislava, the river and city behind them", focus: "50% 48%" },
      { alt: "Ranjith resting his hand on the shoulder of a man in a cream hoodie, both laughing, as a red tram crosses the bridge in Bratislava", focus: "50% 52%" },
      { alt: "A selfie on the bridge in Bratislava at sunset: a bearded man in mirrored glasses, with Ranjith beside him", focus: "50% 42%" },
    ],
  },
  {
    slug: "czech-republic",
    name: "Czech Republic",
    region: "europe",
    headline: "Still riding at 67.",
    story: ["He broke camp early and crossed the border. The best company of those days was a cyclist of 67 who has no plans to stop. He spent that night with a Telugu family."],
    source: "His own videos, September 2026",
    photos: [{ alt: "Ranjith resting by his bicycle in the sun at a roadside" }, { alt: "Ranjith eating breakfast in his tent" }],
  },
  {
    slug: "romania",
    name: "Romania",
    region: "europe",
    headline: "Sent on his way with a cricket ball.",
    story: ["Long single-lane roads led past strawberry and raspberry farms into Timișoara. The Indians who live there gave him a cricket ball and a Romanian Cricket Club shirt."],
    source: "His own videos, October 2026",
    photos: [{ alt: "Ranjith on an open road between dry fields, holding something small in his hand" }, { alt: "Ranjith waving in the low morning sun" }],
  },
  {
    slug: "serbia",
    name: "Serbia",
    region: "europe",
    headline: "One minute at the border, one night with friends.",
    story: ["The stamp took a minute. Then a shepherd with his flock and two dogs, and later a truck with two Punjabi men in it who would not hear of him sleeping outside."],
    source: "His own videos, October 2026",
    photos: [{ alt: "Ranjith holding up his passport at the Serbian border", focus: "50% 40%" }, { alt: "Ranjith in golden evening light beside tall grass" }],
  },
  {
    slug: "bulgaria",
    name: "Bulgaria",
    region: "europe",
    headline: "Snakes on the road, a sandwich from strangers.",
    story: ["Two strangers gave him lunch. Several snakes were lying on the warm tarmac. There was one hard climb, about 100 kilometres in all, and then it was dark and he put up the tent."],
    source: "His own videos, October 2026",
    photos: [{ alt: "Ranjith laughing with a man in an orange shirt at the roadside", focus: "60% 40%" }, { alt: "A woman with bright red hair smiling in her garden" }],
  },
  {
    slug: "greece",
    name: "Greece",
    region: "europe",
    headline: "Three tents in a cotton field.",
    story: ["Broken spokes, mud and tired legs, but two other riders for company. They made it to Greece together, hid their tents in a cotton field and cooked dinner between them."],
    source: "His own videos, October 2026",
    photos: [{ alt: "Ranjith outside his tent in a misty field at dawn" }, { alt: "Ranjith pushing uphill in his cycling helmet" }],
  },
  {
    slug: "turkey",
    name: "Turkey",
    region: "gulf",
    headline: "The bicycle shop that fixed more than the bicycle.",
    story: ["His first stop was a repair shop. The owner mended the bicycle for very little and moved the saddle until, after all those kilometres, it finally fitted him. That night there was soup, and heavy rain on the tent."],
    source: "His own videos, November 2026",
    photos: [{ alt: "A young man smiling behind the counter of a crowded bicycle shop", focus: "60% 35%" }, { alt: "A fellow rider laughing over lunch at a café" }],
  },
  {
    slug: "kuwait",
    name: "Kuwait",
    region: "gulf",
    headline: "Dinner, delivered to the tent.",
    story: ["Fifty kilometres of desert and oil fields. Strangers gave him water, and families drove out to his tent with food. He stayed up late to photograph the stars."],
    source: "His own videos, November 2026",
    photos: [{ alt: "Ranjith and friends on a pier at night, the lights of Kuwait City across the water" }, { alt: "Ranjith and a friend between the greenhouses of a desert farm" }],
  },
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    region: "gulf",
    headline: "“Registration number?” It’s a bicycle.",
    story: ["The border officers needed his vehicle’s registration number, and a bicycle does not have one. A supervisor settled it. On the other side, in Al Khafji, a stranger poured him a cup of Arabic coffee."],
    source: "His own videos, November 2026",
    photos: [{ alt: "Ranjith smiling on his bicycle under a clear blue sky", focus: "62% 40%" }, { alt: "Ranjith with his arm around a new friend at the border" }],
  },
  {
    slug: "bahrain",
    name: "Bahrain",
    region: "gulf",
    headline: "The bridge he was not allowed to ride.",
    story: ["Bicycles may not cross the King Fahd Causeway. So a friend came out, put the bicycle in his car and drove him over the sea."],
    source: "His own videos, November 2026",
    photos: [{ alt: "Ranjith waving from the passenger seat as a friend drives him along the coast" }, { alt: "Ranjith in his helmet in a friend’s car" }],
  },
  {
    slug: "qatar",
    name: "Qatar",
    region: "gulf",
    headline: "Seven kilometres an hour, into the wind.",
    story: ["The desert wind held him to walking pace, and by afternoon he had not made 30 kilometres. It took 73 to reach the end of the day, where friends were waiting with a shawl, biryani and a bed."],
    source: "His own videos, December 2026",
    photos: [{ alt: "Ranjith sharing food in the desert with a man in a red and white headscarf", focus: "40% 40%" }, { alt: "Ranjith smiling inside his tent" }],
  },
  {
    slug: "united-arab-emirates",
    name: "United Arab Emirates",
    region: "gulf",
    headline: "Three nights in a mosque, waiting for a stamp.",
    story: [
      "The visa took three days. He slept in a mosque, and people from Kerala, Bangladesh and Pakistan kept him fed.",
      "When it came, friends had already been waiting at the border for almost three hours, with breakfast. By the end of December 2026 he was in Dubai.",
    ],
    source: "His own videos, December 2026",
    photos: [
      { alt: "Ranjith laughing on his bicycle on a sunlit desert highway", focus: "62% 40%" },
      { alt: "Ranjith in his helmet with a couple who welcomed him in Dubai" },
      { alt: "Ranjith talking with a family at the roadside as the sun goes down" },
    ],
  },
];

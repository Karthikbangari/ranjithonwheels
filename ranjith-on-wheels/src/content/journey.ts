export type JourneyChapter =
  | "india"
  | "southeast-asia"
  | "east-asia"
  | "australia"
  | "europe"
  | "gulf";

// CLAUDE.md §8: credits belong in a collapsible drawer at the foot of the
// page, never the headline. `pages` is only ever set when directly verified
// against the manuscript text (a page range confirmed by searching that
// page's actual text, not inferred) — left unset rather than guessed.
export type CountrySource = {
  label: string;
  pages?: string;
  url?: string;
  accessed?: string;
};

// One image, wherever it is used. The path is resolved against /public at
// build time (lib/media.ts): a path that has no file behind it renders nothing
// rather than a broken image, so listing a photograph here before the file
// arrives is harmless — and replacing a terrain cover with a real photograph
// is one data change, never a component change.
export type MediaImage = {
  src: string;
  alt: string;
  credit?: string;
};

export type JourneyCountry = {
  order: number;
  slug: string;
  name: string;
  iso3: string;
  displayAnchor: [longitude: number, latitude: number];
  chapter: JourneyChapter;
  featured: boolean;
  // The country's media object (CLAUDE.md §0 decision #21). Everything but
  // `coverImage`/`coverAlt` is optional; components read it only through
  // lib/media.ts, never by path.
  //   coverImage — the card / social-share image, and the hero's default
  //   heroImage  — the full-screen chapter hero, when it differs from the cover
  //   gallery    — documentary photographs; each becomes a Page 10 film frame
  //   signatureImage — the real photograph for Page 11, replacing the illustration
  //   videoUrl   — the original video or post, linked from the chapter
  coverImage: string;
  coverAlt: string;
  heroImage?: MediaImage;
  signatureImage?: MediaImage;
  // Optional, and displayed exactly as supplied — never parsed, never guessed.
  // OWNER: no verified crossing or departure dates yet; leave unset until then.
  arrivalDate?: string;
  departureDate?: string;
  // CLAUDE.md §14.6: the manuscript has no Europe-leg content (France
  // through Slovakia) — left unset rather than invented. Consumers must
  // handle its absence instead of rendering a placeholder string.
  summary?: string;
  lesson?: string;
  whoHelped?: string;
  kindnessStory?: string;
  challengeStory?: string;
  videoUrl?: string;
  source?: CountrySource;
  gallery: MediaImage[];
  // The vlog that announced this country. When set, `coverImage` is that
  // video's own artwork (16:9, lettering included), so it is always shown
  // whole and linked, never cropped as if it were a plain photograph.
  // `odometerKm` is the total he states in that video, and is unset when he
  // doesn't state one.
  vlog?: { number: number; id: string; published: string; odometerKm?: number };
};

const THE_INDIAN_CYCLIST = "The Indian Cyclist — A Journey for Generations";

export const journeyCountries: JourneyCountry[] = [
  {
    order: 1,
    slug: "india",
    name: "India",
    iso3: "IND",
    displayAnchor: [78.9629, 20.5937],
    chapter: "india",
    featured: false,
    coverImage: "/media/journey/india/cover.jpg",
    coverAlt: "Ranjith sitting on a rock at the base of Nohkalikai Falls in Meghalaya, India",
    summary:
      "The first leg covered 15,000 kilometres across Tamil Nadu, Karnataka and beyond — an oil massage and waterfall bath near the Hogenakkal Falls, the tragic legend behind Meghalaya's Nohkalikai Falls, then north through Ladakh and Pangong Tso before the first border.",
    // OWNER: no verified "who helped" moment found in the manuscript for
    // India yet — left unset rather than invented.
    source: { label: THE_INDIAN_CYCLIST, pages: "pp. 74–82" },
    gallery: [],
  },
  {
    order: 2,
    slug: "sri-lanka",
    name: "Sri Lanka",
    iso3: "LKA",
    displayAnchor: [80.7718, 7.8731],
    chapter: "southeast-asia",
    featured: true,
    coverImage: "/media/journey/sri-lanka/cover.jpg",
    coverAlt: "A cartographic view of Sri Lanka, standing in until a journey photograph is sourced",
    summary: "The elephant escape.",
    // OWNER: only the one-line teaser above is sourced so far — the
    // challenge/who-helped/lesson beats for the six-beat story treatment
    // are not yet in the manuscript excerpt. Left unset rather than invented.
    gallery: [],
  },
  {
    order: 3,
    slug: "vietnam",
    name: "Vietnam",
    iso3: "VNM",
    displayAnchor: [108.2772, 14.0583],
    chapter: "southeast-asia",
    featured: false,
    coverImage: "/media/journey/vietnam/cover.jpg",
    coverAlt: "Aerial view of terraced rice paddies cultivated on standing water in Vietnam",
    summary:
      "Vietnam brought Ranjith's first real culture shock of the journey — different gods, greetings, currency and cuisine — but also an unmistakable warmth from strangers who offered food and stories with no expectations. Two days at Tam Coc, where farmers cultivate rice on standing water, and a crawl through the Cu Chi Tunnels near Ho Chi Minh City closed out the chapter.",
    source: { label: THE_INDIAN_CYCLIST, pages: "pp. 87–92" },
    gallery: [],
  },
  {
    order: 4,
    slug: "cambodia",
    name: "Cambodia",
    iso3: "KHM",
    displayAnchor: [104.991, 12.5657],
    chapter: "southeast-asia",
    featured: false,
    coverImage: "/media/journey/cambodia/cover.jpg",
    coverAlt:
      "Ranjith and a fellow cyclist with their loaded touring bicycles, surrounded by local children, outside a temple in Cambodia",
    summary:
      "Buddhism shaped daily life at every turn — temple chants echoing through small villages, children sent to monasteries to learn discipline and meditation. Angkor Wat, a Hindu temple to Vishnu that later became Buddhist with a hidden shrine to Shiva inside, was the chapter's centrepiece.",
    // OWNER: this photograph was pulled from the manuscript PDF (p. 97) at
    // your request — please confirm the rider beside Ranjith and the temple
    // location, and that this image is cleared to publish on the website
    // (the manuscript's licensing may only cover the book itself).
    source: { label: THE_INDIAN_CYCLIST, pages: "pp. 93–96" },
    gallery: [],
  },
  {
    order: 5,
    slug: "thailand",
    name: "Thailand",
    iso3: "THA",
    displayAnchor: [100.9925, 15.87],
    chapter: "southeast-asia",
    featured: true,
    coverImage: "/media/journey/thailand/cover.jpg",
    coverAlt: "A cartographic view of Thailand, standing in until a journey photograph is sourced",
    summary: "When only Rs 150 remained.",
    // OWNER: only the one-line teaser above is sourced so far — see the
    // matching note on Sri Lanka above.
    gallery: [],
  },
  {
    order: 6,
    slug: "malaysia",
    name: "Malaysia",
    iso3: "MYS",
    displayAnchor: [101.9758, 4.2105],
    chapter: "southeast-asia",
    featured: false,
    coverImage: "/media/journey/malaysia/cover.jpg",
    coverAlt: "Ranjith riding a loaded touring bicycle with arms outstretched down a farm track in Malaysia",
    summary:
      "1,500 kilometres through tiger and elephant reserve zones, tasting durian, mangosteen and snake fruit along the way. The hospitality of both ethnic Malaysians and Malaysian Tamilians left a lasting impression, and the air quality made for some of the most refreshing riding of the whole journey.",
    source: { label: THE_INDIAN_CYCLIST, pages: "pp. 101–104" },
    gallery: [],
  },
  {
    order: 7,
    slug: "singapore",
    name: "Singapore",
    iso3: "SGP",
    displayAnchor: [103.8198, 1.3521],
    chapter: "southeast-asia",
    featured: false,
    coverImage: "/media/journey/singapore/cover.jpg",
    coverAlt: "A cartographic view of Singapore, standing in until a journey photograph is sourced",
    summary:
      "A 200-kilometre ride through a country that blends cutting-edge technology with deep respect for people and environment — a metro system engineered through artificial waterfalls, and a waste-management culture that left Ranjith genuinely impressed.",
    source: { label: THE_INDIAN_CYCLIST, pages: "pp. 105–109" },
    gallery: [],
  },
  {
    order: 8,
    slug: "indonesia",
    name: "Indonesia",
    iso3: "IDN",
    displayAnchor: [113.9213, -0.7893],
    chapter: "southeast-asia",
    featured: false,
    coverImage: "/media/journey/indonesia/cover.jpg",
    coverAlt: "Aerial view of a cliff and turquoise cove on Nusa Penida island, Indonesia",
    summary:
      "2,100 kilometres that began with a 32-hour, signal-free ferry from Singapore — a rare, reflective break from the digital world. Roads named after Lord Rama and Ganesha shrines across Bali revealed an unexpected thread of Hindu mythology, alongside terraced rice fields and the volcanic risk of the Pacific Ring of Fire.",
    source: { label: THE_INDIAN_CYCLIST, pages: "pp. 109–112" },
    gallery: [],
  },
  {
    order: 9,
    slug: "china",
    name: "China",
    iso3: "CHN",
    displayAnchor: [104.1954, 35.8617],
    chapter: "east-asia",
    featured: false,
    coverImage: "/media/journey/china/cover.jpg",
    coverAlt: "Ranjith and two fellow cyclists in cycling gear and helmets, giving a thumbs up on a tree-lined road in China",
    summary:
      "2,000 kilometres beginning in Shanghai, China's most advanced metropolis. What struck Ranjith most wasn't the hyper-modern skyline or the precision mapping technology, but the local hospitality — strangers repeatedly offering food to travellers as a simple gesture of kindness.",
    // OWNER: this photograph was pulled from the manuscript PDF (p. 116) at
    // your request — please confirm the two riders beside Ranjith and where
    // on the route this was taken, and that this image is cleared to
    // publish on the website (the manuscript's licensing may only cover
    // the book itself).
    source: { label: THE_INDIAN_CYCLIST, pages: "pp. 113–116" },
    gallery: [],
  },
  {
    order: 10,
    slug: "japan",
    name: "Japan",
    iso3: "JPN",
    displayAnchor: [138.2529, 36.2048],
    chapter: "east-asia",
    featured: false,
    coverImage: "/media/journey/japan/cover.jpg",
    coverAlt: "Ranjith standing with his loaded touring bicycle on a snow-lined road in Japan",
    summary:
      "1,200 kilometres through a land of discipline and innovation, starting in Tokyo. Ranjith was moved by the humility of the Japanese people, the punctuality of the Shinkansen bullet trains, and a cherry blossom season that draws whole parks together for hanami.",
    source: { label: THE_INDIAN_CYCLIST, pages: "pp. 117–120" },
    gallery: [],
  },
  {
    order: 11,
    slug: "south-korea",
    name: "South Korea",
    iso3: "KOR",
    displayAnchor: [127.7669, 35.9078],
    chapter: "east-asia",
    featured: false,
    coverImage: "/media/journey/south-korea/cover.jpg",
    coverAlt: "Ranjith standing with his loaded bicycle beneath cherry blossom trees in South Korea",
    summary:
      "2,000 kilometres made easy by a traveller-friendly camping culture — clean washrooms and camping zones available almost anywhere — and by locals who repeatedly offered food and conversation on the road.",
    gallery: [],
  },
  {
    order: 12,
    slug: "taiwan",
    name: "Taiwan",
    iso3: "TWN",
    displayAnchor: [120.9605, 23.6978],
    chapter: "east-asia",
    featured: false,
    coverImage: "/media/journey/taiwan/cover.jpg",
    coverAlt: "Shifen Waterfall in Taiwan, viewed from above with the surrounding forest",
    summary:
      "1,000 kilometres across one of the world's most earthquake-prone countries, engineered to withstand it. Semiconductor factories, tropical humidity, and the fireworks that erupt from Taipei 101 every New Year's Eve marked the chapter.",
    source: { label: THE_INDIAN_CYCLIST, pages: "pp. 125–128" },
    gallery: [],
  },
  {
    order: 13,
    slug: "mongolia",
    name: "Mongolia",
    iso3: "MNG",
    displayAnchor: [103.8467, 46.8625],
    chapter: "east-asia",
    featured: false,
    coverImage: "/media/journey/mongolia/cover.jpg",
    coverAlt: "The view from Ranjith's bicycle along an unpaved steppe road in Mongolia",
    summary:
      "Over 2,000 kilometres of vast steppe and unpaved road — paradise for anyone drawn to true wilderness. Traditional dishes like buuz and khuushur, and the fermented mare's milk airag, tied every meal back to Mongolia's nomadic traditions.",
    source: { label: THE_INDIAN_CYCLIST, pages: "pp. 129–131" },
    gallery: [],
  },
  {
    order: 14,
    slug: "australia",
    name: "Australia",
    iso3: "AUS",
    displayAnchor: [133.7751, -25.2744],
    chapter: "australia",
    featured: true,
    coverImage: "/media/journey/australia/cover.jpg",
    coverAlt: "A cartographic view of Australia, standing in until a journey photograph is sourced",
    summary: "Two rejections, one destination.",
    // OWNER: only the one-line teaser above is sourced so far — see the
    // matching note on Sri Lanka above.
    gallery: [],
  },
  {
    order: 15,
    slug: "france",
    name: "France",
    iso3: "FRA",
    displayAnchor: [2.2137, 46.2276],
    chapter: "europe",
    featured: false,
    coverImage: "/media/journey/france/cover.jpg",
    coverAlt: "A cartographic view of France, standing in until a journey photograph is sourced",
    // OWNER: the manuscript excerpt available has no Europe-leg content —
    // France through Slovakia below are missing a summary for the same
    // reason. Needs owner-supplied copy or a fuller manuscript excerpt.
    gallery: [],
  },
  {
    order: 16,
    slug: "switzerland",
    name: "Switzerland",
    iso3: "CHE",
    displayAnchor: [8.2275, 46.8182],
    chapter: "europe",
    featured: false,
    coverImage: "/media/journey/switzerland/cover.jpg",
    coverAlt: "A cartographic view of Switzerland, standing in until a journey photograph is sourced",
    gallery: [],
  },
  {
    order: 17,
    slug: "germany",
    name: "Germany",
    iso3: "DEU",
    displayAnchor: [10.4515, 51.1657],
    chapter: "europe",
    featured: false,
    coverImage: "/media/journey/germany/cover.jpg",
    coverAlt: "A cartographic view of Germany, standing in until a journey photograph is sourced",
    gallery: [],
  },
  {
    order: 18,
    slug: "austria",
    name: "Austria",
    iso3: "AUT",
    displayAnchor: [14.5501, 47.5162],
    chapter: "europe",
    featured: false,
    coverImage: "/media/journey/austria/cover.jpg",
    coverAlt: "A cartographic view of Austria, standing in until a journey photograph is sourced",
    gallery: [],
  },
  {
    order: 19,
    slug: "italy",
    name: "Italy",
    iso3: "ITA",
    displayAnchor: [12.5674, 41.8719],
    chapter: "europe",
    featured: false,
    coverImage: "/media/journey/italy/cover.jpg",
    coverAlt: "A cartographic view of Italy, standing in until a journey photograph is sourced",
    gallery: [],
  },
  {
    order: 20,
    slug: "slovenia",
    name: "Slovenia",
    iso3: "SVN",
    displayAnchor: [14.9955, 46.1512],
    chapter: "europe",
    featured: false,
    coverImage: "/media/journey/slovenia/vlog.jpg",
    coverAlt: "Video artwork: Ranjith in rain gear at the Slovenian border, and a woman handing him a locket",
    summary:
      "Rain from Trieste onward, almost all day. Soaked through on the Slovenian roads, Ranjith was stopped by a stranger who pressed a small locket into his hand, and he carried it to that night's campsite.",
    source: { label: "VLOG-50, Ranjith on Wheels (YouTube)", url: "https://www.youtube.com/watch?v=PJcOnLO2fYM", accessed: "2026-12-25" },
    videoUrl: "https://www.youtube.com/watch?v=PJcOnLO2fYM",
    vlog: { number: 50, id: "PJcOnLO2fYM", published: "2026-08-23" },
    gallery: [],
  },
  {
    order: 21,
    slug: "croatia",
    name: "Croatia",
    iso3: "HRV",
    displayAnchor: [15.2, 45.1],
    chapter: "europe",
    featured: false,
    coverImage: "/media/journey/croatia/vlog.jpg",
    coverAlt: "Video artwork: Ranjith with his loaded bicycle in front of St. Mark's Church in Zagreb",
    summary:
      "The ride from Slovenia ended in Zagreb, where he kept meeting Indians at work far from home. One Telugu host gave him a place to stay, and together they walked the capital: St. Mark's Church, the funicular and the Grič Tunnel.",
    source: { label: "VLOG-54, Ranjith on Wheels (YouTube)", url: "https://www.youtube.com/watch?v=iHAR0xGqkjg", accessed: "2026-12-25" },
    videoUrl: "https://www.youtube.com/watch?v=iHAR0xGqkjg",
    vlog: { number: 54, id: "iHAR0xGqkjg", published: "2026-08-28" },
    gallery: [],
  },
  {
    order: 22,
    slug: "hungary",
    name: "Hungary",
    iso3: "HUN",
    displayAnchor: [19.5033, 47.1625],
    chapter: "europe",
    featured: false,
    coverImage: "/media/journey/hungary/vlog.jpg",
    coverAlt: "Video artwork: Ranjith with a group of older locals inside a Hungarian cafe",
    summary:
      "A coffee stop just past the border turned into a long, laughing conversation with a group of older locals. The day still ran to 87 kilometres, through forest and countryside, and finished in a tent beside Lake Balaton.",
    source: { label: "VLOG-58, Ranjith on Wheels (YouTube)", url: "https://www.youtube.com/watch?v=HMczaytwvhU", accessed: "2026-12-25" },
    videoUrl: "https://www.youtube.com/watch?v=HMczaytwvhU",
    vlog: { number: 58, id: "HMczaytwvhU", published: "2026-09-02" },
    gallery: [],
  },
  {
    order: 23,
    slug: "slovakia",
    name: "Slovakia",
    iso3: "SVK",
    displayAnchor: [19.699, 48.669],
    chapter: "europe",
    featured: false,
    coverImage: "/media/journey/slovakia/vlog.jpg",
    coverAlt: "Video artwork: Ranjith in heavy rain gear, eating at the roadside outside Bratislava",
    summary:
      "Ninety kilometres in cold, steady rain, with little food and less energy, before the lights of Bratislava.",
    source: { label: "VLOG-68, Ranjith on Wheels (YouTube)", url: "https://www.youtube.com/watch?v=u7Xnx6reomc", accessed: "2026-12-25" },
    videoUrl: "https://www.youtube.com/watch?v=u7Xnx6reomc",
    vlog: { number: 68, id: "u7Xnx6reomc", published: "2026-09-14" },
    gallery: [],
  },
  {
    order: 24,
    slug: "czech-republic",
    name: "Czech Republic",
    iso3: "CZE",
    displayAnchor: [15.473, 49.8175],
    chapter: "europe",
    featured: false,
    coverImage: "/media/journey/czech-republic/vlog.jpg",
    coverAlt: "Video artwork: Ranjith sharing a table with two older cyclists in the Czech Republic",
    summary:
      "He broke a wild camp early and rode across the border. The day's best company was a 67-year-old cyclist who is still out riding, and the night was spent with a Telugu family who made the country feel closer to home.",
    source: { label: "VLOG-74, Ranjith on Wheels (YouTube)", url: "https://www.youtube.com/watch?v=_lSjWjONsPA", accessed: "2026-12-25" },
    videoUrl: "https://www.youtube.com/watch?v=_lSjWjONsPA",
    vlog: { number: 74, id: "_lSjWjONsPA", published: "2026-09-20" },
    gallery: [],
  },
  // Countries 27–36 come from Ranjith's own vlogs (CLAUDE.md §0 decision #28).
  // `order` is the number he gives each one in the video, so it jumps from 24
  // to 27. OWNER: his count of 36 includes two countries this list does not
  // have. His Hungary vlog implies one of them came before France. Which two?
  {
    order: 27,
    slug: "romania",
    name: "Romania",
    iso3: "ROU",
    displayAnchor: [24.9668, 45.9432],
    chapter: "europe",
    featured: false,
    coverImage: "/media/journey/romania/vlog.jpg",
    coverAlt: "Video artwork: Ranjith holding a strawberry beside crates of berries in Romania",
    summary:
      "Long single-lane roads led past strawberry and raspberry farms, then into Timișoara. That evening, Indians living in the city sent him on with a cricket ball and a Romanian Cricket Club shirt.",
    source: { label: "VLOG-84, Ranjith on Wheels (YouTube)", url: "https://www.youtube.com/watch?v=ElSrhRMhj2I", accessed: "2026-12-25" },
    videoUrl: "https://www.youtube.com/watch?v=ElSrhRMhj2I",
    vlog: { number: 84, id: "ElSrhRMhj2I", published: "2026-10-02", odometerKm: 49500 },
    gallery: [],
  },
  {
    order: 28,
    slug: "serbia",
    name: "Serbia",
    iso3: "SRB",
    displayAnchor: [21.0059, 44.0165],
    chapter: "europe",
    featured: false,
    coverImage: "/media/journey/serbia/vlog.jpg",
    coverAlt: "Video artwork: Ranjith at the Serbia border sign with a shepherd and flock behind him",
    summary:
      "The entry stamp took one minute. Beyond it was a shepherd with his flock and two dogs, and later a truck with two Punjabi men inside, who insisted he sleep at their home that night.",
    source: { label: "VLOG-87, Ranjith on Wheels (YouTube)", url: "https://www.youtube.com/watch?v=mFVgfaIRtdA", accessed: "2026-12-25" },
    videoUrl: "https://www.youtube.com/watch?v=mFVgfaIRtdA",
    vlog: { number: 87, id: "mFVgfaIRtdA", published: "2026-10-05", odometerKm: 49900 },
    gallery: [],
  },
  {
    order: 29,
    slug: "bulgaria",
    name: "Bulgaria",
    iso3: "BGR",
    displayAnchor: [25.4858, 42.7339],
    chapter: "europe",
    featured: false,
    coverImage: "/media/journey/bulgaria/vlog.jpg",
    coverAlt: "Video artwork: Ranjith pointing to a snake on the road beside a Bulgaria sign",
    summary:
      "A sandwich from two strangers, several snakes on the tarmac and one hard climb came before the border. He had ridden around 100 kilometres when darkness fell and he put up the tent.",
    source: { label: "VLOG-94, Ranjith on Wheels (YouTube)", url: "https://www.youtube.com/watch?v=noPi_TESus0", accessed: "2026-12-25" },
    videoUrl: "https://www.youtube.com/watch?v=noPi_TESus0",
    vlog: { number: 94, id: "noPi_TESus0", published: "2026-10-12" },
    gallery: [],
  },
  {
    order: 30,
    slug: "greece",
    name: "Greece",
    iso3: "GRC",
    displayAnchor: [21.8243, 39.0742],
    chapter: "europe",
    featured: false,
    coverImage: "/media/journey/greece/vlog.jpg",
    coverAlt: "Video artwork: Ranjith in a cycling helmet, with tents pitched in a Greek field behind him",
    summary:
      "Broken spokes, mud and tired legs, but now with two fellow riders for company. They reached Greece together and camped out of sight in a cotton field, cooking dinner between the tents.",
    source: { label: "VLOG-109, Ranjith on Wheels (YouTube)", url: "https://www.youtube.com/watch?v=Eoi2EqPXa2E", accessed: "2026-12-25" },
    videoUrl: "https://www.youtube.com/watch?v=Eoi2EqPXa2E",
    vlog: { number: 109, id: "Eoi2EqPXa2E", published: "2026-10-30", odometerKm: 52000 },
    gallery: [],
  },
  {
    order: 31,
    slug: "turkey",
    name: "Turkey",
    iso3: "TUR",
    displayAnchor: [35.2433, 38.9637],
    chapter: "gulf",
    featured: false,
    coverImage: "/media/journey/turkey/vlog.jpg",
    coverAlt: "Video artwork: Ranjith in front of a mosque in Turkey, with friends cooking at a night camp",
    summary:
      "The first stop was a bicycle shop, where the owner repaired the bike for very little and reset the saddle so it finally fitted him. Then came soup at a wild camp, and a night spent listening to heavy rain on the tent.",
    source: { label: "VLOG-111, Ranjith on Wheels (YouTube)", url: "https://www.youtube.com/watch?v=Fw_8jJlq5v4", accessed: "2026-12-25" },
    videoUrl: "https://www.youtube.com/watch?v=Fw_8jJlq5v4",
    vlog: { number: 111, id: "Fw_8jJlq5v4", published: "2026-11-01" },
    gallery: [],
  },
  {
    order: 32,
    slug: "kuwait",
    name: "Kuwait",
    iso3: "KWT",
    displayAnchor: [47.4818, 29.3117],
    chapter: "gulf",
    featured: false,
    coverImage: "/media/journey/kuwait/vlog.jpg",
    coverAlt: "Video artwork: Ranjith seated with arms open in front of the Kuwait Towers",
    summary:
      "Fifty kilometres of desert and oil fields, carried by other people's kindness: packed meals, water from strangers, and families who drove out to his tent with dinner. He stayed up to photograph the stars.",
    source: { label: "VLOG-116, Ranjith on Wheels (YouTube)", url: "https://www.youtube.com/watch?v=lwe2mFt3Vzs", accessed: "2026-12-25" },
    videoUrl: "https://www.youtube.com/watch?v=lwe2mFt3Vzs",
    vlog: { number: 116, id: "lwe2mFt3Vzs", published: "2026-11-06" },
    gallery: [],
  },
  {
    order: 33,
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    iso3: "SAU",
    displayAnchor: [45.0792, 23.8859],
    chapter: "gulf",
    featured: false,
    coverImage: "/media/journey/saudi-arabia/vlog.jpg",
    coverAlt: "Video artwork: Ranjith at the Saudi Arabia border post while officers check his papers",
    summary:
      "At the border the officers asked for his vehicle registration number, and a bicycle does not have one. A supervisor settled it. On the far side, in Al Khafji, a stranger poured him Arabic coffee.",
    source: { label: "VLOG-127, Ranjith on Wheels (YouTube)", url: "https://www.youtube.com/watch?v=IgvpgQHOv5U", accessed: "2026-12-25" },
    videoUrl: "https://www.youtube.com/watch?v=IgvpgQHOv5U",
    vlog: { number: 127, id: "IgvpgQHOv5U", published: "2026-11-19", odometerKm: 52400 },
    gallery: [],
  },
  {
    order: 34,
    slug: "bahrain",
    name: "Bahrain",
    iso3: "BHR",
    displayAnchor: [50.5577, 26.0667],
    chapter: "gulf",
    featured: false,
    coverImage: "/media/journey/bahrain/vlog.jpg",
    coverAlt: "Video artwork: Ranjith with his loaded bicycle at the Bahrain border gate",
    summary:
      "Bicycles are not allowed on the King Fahd Causeway. A friend came out to carry the bike across by road, and immigration gave him 14 days to explore the island.",
    source: { label: "VLOG-133, Ranjith on Wheels (YouTube)", url: "https://www.youtube.com/watch?v=uSs3rnods8c", accessed: "2026-12-25" },
    videoUrl: "https://www.youtube.com/watch?v=uSs3rnods8c",
    vlog: { number: 133, id: "uSs3rnods8c", published: "2026-11-26", odometerKm: 54000 },
    gallery: [],
  },
  {
    order: 35,
    slug: "qatar",
    name: "Qatar",
    iso3: "QAT",
    displayAnchor: [51.1839, 25.3548],
    chapter: "gulf",
    featured: false,
    coverImage: "/media/journey/qatar/vlog.jpg",
    coverAlt: "Video artwork: Ranjith waving beside a car whose driver is saluting, on the road to Qatar",
    summary:
      "Desert headwinds held him to 7 or 8 km/h, and by afternoon he had not covered 30 kilometres. It took 73 to reach the end of the day, where Telugu friends were waiting with a shawl, biryani and a bed.",
    source: { label: "VLOG-137, Ranjith on Wheels (YouTube)", url: "https://www.youtube.com/watch?v=5qkVtXt6LPk", accessed: "2026-12-25" },
    videoUrl: "https://www.youtube.com/watch?v=5qkVtXt6LPk",
    vlog: { number: 137, id: "5qkVtXt6LPk", published: "2026-12-03", odometerKm: 54500 },
    gallery: [],
  },
  {
    order: 36,
    slug: "united-arab-emirates",
    name: "United Arab Emirates",
    iso3: "ARE",
    displayAnchor: [53.8478, 23.4241],
    chapter: "gulf",
    featured: false,
    coverImage: "/media/journey/united-arab-emirates/vlog.jpg",
    coverAlt: "Video artwork: Ranjith watching a desert sunset beside his tent and bicycle",
    summary:
      "Three days of waiting for a visa, asleep in a mosque, fed and sheltered by strangers from Kerala, Bangladesh and Pakistan. When it came through, friends had been waiting almost three hours at the border with breakfast.",
    source: { label: "VLOG-143, Ranjith on Wheels (YouTube)", url: "https://www.youtube.com/watch?v=P7X-wPK_Xyk", accessed: "2026-12-25" },
    videoUrl: "https://www.youtube.com/watch?v=P7X-wPK_Xyk",
    vlog: { number: 143, id: "P7X-wPK_Xyk", published: "2026-12-12", odometerKm: 55000 },
    gallery: [],
  },
];

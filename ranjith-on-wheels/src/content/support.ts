// A direct UPI transfer, confirmed by the owner. This is a personal India
// instant-payment transfer, not a card/provider-hosted checkout: no card or
// bank details ever pass through this site, and the amount is chosen freely
// by the supporter in their own UPI app.
//
// One UPI ID everywhere: the text, the copy button, the pay link and every QR
// code. Confirmed by the owner on 2026-12-26 (CLAUDE.md decision #41).
export const upiConfig = {
  recipientDisplayName: "Dagara Ranjith Kumar",
  upiId: "7020346416@ybl",
} as const;

// Builds a standard `upi://pay` deep link for the site's own, owner-confirmed
// UPI ID above — never a value passed in from outside. `amount` is optional
// (omitting it is what "pay whatever feels right" means: the visitor's own
// UPI app asks for the amount); when given, it is clamped to a positive
// whole rupee amount so the link can never carry a negative or zero value.
export function buildUpiUri(amount?: number): string {
  // Spaces must be %20: some UPI apps show a "+" as a plus sign in the name.
  const name = encodeURIComponent(upiConfig.recipientDisplayName);
  const link = `upi://pay?pa=${upiConfig.upiId}&pn=${name}&cu=INR`;
  const rupees = amount && Number.isFinite(amount) ? Math.floor(amount) : 0;
  return rupees > 0 ? `${link}&am=${rupees}` : link;
}

export const supportWords = {
  en: {
    title: "Put a kilometre under his wheels.",
    body: "He has no crew. What keeps him moving is a meal, a safe night, a spare part, a visa fee. Pay any amount from any UPI app, straight to him.",
    recipient: "Recipient",
    disclosure: "This is a direct personal transfer over India’s UPI network. He is not a registered charity and it is not tax-deductible. No card or bank details are collected by this website; scanning a QR or entering the UPI ID opens your own banking or UPI app to complete the transfer.",
    apps: "Works with Google Pay, PhonePe, Paytm, BHIM and any UPI app.",
    choose: "Choose an amount",
    custom: "Custom",
    customLabel: "Custom amount in rupees",
    enter: "Enter an amount",
    invalid: "Enter a whole number greater than zero.",
    scan: "Scan with any UPI app",
    scanFor: (amount: string) => `Scan to pay ₹${amount}`,
    orId: "Or pay to this UPI ID",
    copy: "Copy UPI ID",
    copied: "Copied",
    pay: "Pay with UPI",
    hint: "On a phone this opens your UPI app directly. On a computer, scan the QR code below instead.",
  },
  te: {
    title: "అతని చక్రాల కింద ఒక కిలోమీటర్ వేయండి.",
    body: "అతనికి టీమ్ లేదు. ఒక భోజనం, భయం లేని ఒక రాత్రి, ఒక స్పేర్ పార్ట్, ఒక వీసా ఫీజు. ఇవే అతన్ని ముందుకు నడిపిస్తాయి. ఏ UPI యాప్ నుంచైనా, ఎంతైనా, నేరుగా అతనికే పంపండి.",
    recipient: "స్వీకర్త",
    disclosure: "ఇది భారతదేశ UPI ద్వారా నేరుగా ఒక వ్యక్తికి పంపే డబ్బు. అతను నమోదైన స్వచ్ఛంద సంస్థ కాదు. దీనికి పన్ను మినహాయింపు లేదు. ఈ వెబ్‌సైట్ కార్డు, బ్యాంకు వివరాలు ఏవీ తీసుకోదు. QR స్కాన్ చేసినా, UPI ID ఇచ్చినా మీ సొంత యాప్‌లోనే చెల్లింపు పూర్తవుతుంది.",
    apps: "Google Pay, PhonePe, Paytm, BHIM, ఏ UPI యాప్ అయినా పనిచేస్తుంది.",
    choose: "ఎంత పంపాలో ఎంచుకోండి",
    custom: "వేరే మొత్తం",
    customLabel: "రూపాయల్లో వేరే మొత్తం",
    enter: "ఎంతో రాయండి",
    invalid: "సున్నా కంటే పెద్ద పూర్తి సంఖ్య రాయండి.",
    scan: "ఏ UPI యాప్‌తోనైనా స్కాన్ చేయండి",
    scanFor: (amount: string) => `₹${amount} పంపడానికి స్కాన్ చేయండి`,
    orId: "లేదా ఈ UPI IDకి పంపండి",
    copy: "UPI ID కాపీ చేయండి",
    copied: "కాపీ అయింది",
    pay: "UPIతో పంపండి",
    hint: "ఫోన్‌లో ఇది నేరుగా మీ UPI యాప్‌ను తెరుస్తుంది. కంప్యూటర్‌లో అయితే కింద ఉన్న QR స్కాన్ చేయండి.",
  },
};

export const supportUseCategoriesTe = [
  "తిండి, నీళ్లు",
  "డేరా వేసుకోలేని చోట భద్రమైన బస",
  "సైకిల్ విడిభాగాలు, రిపేర్లు, భద్రతా సామగ్రి",
  "వీసాలు, అనుమతులు, తప్పని ప్రయాణ ఖర్చులు",
  "కెమెరా, ఇంటర్నెట్, కథల తయారీ",
];

export const supportFaqTe: { question: string; answer: string }[] = [
  { question: "ఇది విరాళమా?", answer: "ప్రస్తుతం కాదు. ఇది ఒక స్వతంత్ర యాత్రికుడికి నేరుగా చేసే సాయం. నమోదైన స్వచ్ఛంద సంస్థ కాదు." },
  { question: "ఏ కరెన్సీలు పనిచేస్తాయి?", answer: "ఏ UPI యాప్ నుంచైనా భారతీయ రూపాయలు (INR) పంపవచ్చు. వేరే కరెన్సీలు ఇంకా లేవు." },
  { question: "నెలనెలా పంపవచ్చా?", answer: "ఇంకా లేదు. ఇక్కడ UPI ఒకసారి పంపడానికే." },
  { question: "ఈ డబ్బు దేనికి వాడతారు?", answer: "పైన రాసిన వాటికే. కచ్చితమైన లెక్కలు నిజమైన రికార్డుల నుంచి మాత్రమే ప్రచురిస్తాం." },
  { question: "చెల్లింపును ఎవరు నిర్వహిస్తారు?", answer: "భారత జాతీయ చెల్లింపుల సంస్థ (NPCI) నెట్‌వర్క్, మీ సొంత UPI యాప్ నేరుగా నిర్వహిస్తాయి. ఈ సైట్ చెల్లింపు వివరాలు చూడదు, దాచదు." },
  { question: "చెల్లింపులో ఇబ్బంది వస్తే, డబ్బు వెనక్కి కావాలంటే?", answer: "మీ UPI రిఫరెన్స్ నంబర్‌తో ranjithonwheels@gmail.com కు రాయండి." },
];

export const supportUseCategories = [
  "Food and water",
  "Safe accommodation when camping is not possible",
  "Bicycle parts, repairs and safety equipment",
  "Visas, permits and unavoidable transport",
  "Camera, connectivity and story production",
];

export type SupportFaqItem = {
  question: string;
  answer: string;
};

export const supportFaq: SupportFaqItem[] = [
  {
    question: "Is this a charitable donation?",
    answer:
      "Not currently. This is direct support for an independent traveller, not a registered charity.",
  },
  {
    question: "Which currencies are accepted?",
    answer:
      "The UPI option accepts Indian Rupees (INR) directly through any UPI app. Other currencies are not available yet.",
  },
  {
    question: "Can I support monthly?",
    answer:
      "Not yet. UPI here is one-time only.",
  },
  {
    question: "How is support used?",
    answer:
      "Support goes toward the things listed above. Exact amounts will only be published from real records.",
  },
  {
    question: "Who processes the payment?",
    answer:
      "For UPI, India’s National Payments Corporation network and your own UPI app process the transfer directly. This site never sees or stores payment details.",
  },
  {
    question: "How do I request payment help or a refund?",
    // His published business address (site.ts). OWNER: confirm it is also the
    // right contact for payment questions.
    answer: "Write to ranjithonwheels@gmail.com with your UPI reference number.",
  },
];

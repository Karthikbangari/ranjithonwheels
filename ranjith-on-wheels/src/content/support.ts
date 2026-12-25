export type SupportOption = {
  id: string;
  label: string;
  description: string;
  amount?: number;
  currency?: string;
  checkoutUrl?: string;
  enabled: boolean;
};

export const supportConfig = {
  recipientDisplayName: "REPLACE_ME",
  recipientType: "REPLACE_ME",
  providerName: "REPLACE_ME",
  oneTimeEnabled: false,
  recurringEnabled: false,
  transparencyUpdatedAt: "REPLACE_ME",
  options: [] satisfies SupportOption[],
} as const;

// A direct UPI transfer, confirmed by the owner. This is a personal India
// instant-payment transfer, not a card/provider-hosted checkout: no card or
// bank details ever pass through this site, and the amount is chosen freely
// by the supporter in their own UPI app.
//
// CLAUDE.md §9.3 originally flagged a QR/VPA discrepancy (QR decodes to
// @axl; a separate @ybl was referenced but never appeared anywhere in the
// codebase). Decision #12 first resolved this as "show @axl only, @ybl is
// a non-issue"; the owner has since directed (decision #16) that both are
// real and distinct: @axl is what the QR resolves to, @ybl is a separate
// manual-entry UPI ID. Both are shown as two clearly labelled methods
// rather than implying they're the same identifier shown twice.
export const upiConfig = {
  recipientDisplayName: "Dagara Ranjith Kumar",
  qrUpiId: "7020346416@axl",
  qrImage: "/media/support/upi-qr.jpg",
  manualUpiId: "7020346416@ybl",
} as const;

// Builds a standard `upi://pay` deep link for the site's own, owner-confirmed
// UPI ID above — never a value passed in from outside. `amount` is optional
// (omitting it is what "pay whatever feels right" means: the visitor's own
// UPI app asks for the amount); when given, it is clamped to a positive
// whole rupee amount so the link can never carry a negative or zero value.
export function buildUpiUri(amount?: number): string {
  const params = new URLSearchParams({
    pa: upiConfig.manualUpiId,
    pn: upiConfig.recipientDisplayName,
    cu: "INR",
  });
  if (amount && Number.isFinite(amount) && amount > 0) {
    params.set("am", String(Math.floor(amount)));
  }
  return `upi://pay?${params.toString()}`;
}

export function isSupportConfigured(): boolean {
  const config = supportConfig as {
    recipientDisplayName: string;
    recipientType: string;
    providerName: string;
    oneTimeEnabled: boolean;
    recurringEnabled: boolean;
    options: SupportOption[];
  };
  return (
    config.recipientDisplayName !== "REPLACE_ME" &&
    config.recipientType !== "REPLACE_ME" &&
    config.providerName !== "REPLACE_ME" &&
    (config.oneTimeEnabled || config.recurringEnabled) &&
    config.options.some((option) => option.enabled && option.checkoutUrl)
  );
}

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
      "For UPI, India's National Payments Corporation network and your own UPI app process the transfer directly — this site never sees or stores payment details.",
  },
  {
    question: "How do I request payment help or a refund?",
    // His published business address (site.ts). OWNER: confirm it is also the
    // right contact for payment questions.
    answer: "Write to ranjithonwheels@gmail.com with your UPI reference number.",
  },
];

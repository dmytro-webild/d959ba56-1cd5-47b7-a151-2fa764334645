import type { ServiceId } from "@/components/booking/services";

export type ChatAction =
  | { type: "book"; label: string; service?: ServiceId }
  | { type: "navigate"; label: string; to: string }
  | { type: "email"; label: string };

export type KnowledgeEntry = {
  id: string;
  keywords: string[];
  phrases: string[];
  reply: string;
  actions?: ChatAction[];
};

export const CONTACT_EMAIL = "colinsoesbe@gmail.com";

export const QUICK_QUESTIONS = [
  "How much does a website cost?",
  "What's included monthly?",
  "What services do you offer?",
  "How do I book a preview?",
  "How can I contact you?",
];

const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    id: "pricing",
    keywords: ["cost", "price", "pricing", "much", "expensive", "rate", "fee", "dollar", "money", "budget", "pay", "plan", "quote", "monthly", "charge"],
    phrases: ["how much", "what does it cost", "how much is a website", "starting price", "monthly price"],
    reply:
      "Most custom websites are $100 to get started and $200 a month once the site is live. Every project is different, so the price can vary depending on what you need—you'll always get your exact price in writing before deciding, and once agreed, your monthly rate is locked in.",
    actions: [
      { type: "book", label: "Book a Free Preview", service: "website-preview" },
      { type: "navigate", label: "Ask on Contact Page", to: "/contact" },
    ],
  },
  {
    id: "monthly-included",
    keywords: ["include", "included", "monthly", "hosting", "backup", "backups", "security", "update", "updates", "repair", "repairs", "maintenance", "support", "changes"],
    phrases: ["what do i get", "what's included", "what is included", "for the monthly", "every month"],
    reply:
      "Your monthly price covers hosting, security updates, backups, repairs if something stops working, and regular changes to keep your site current. If your business needs extra features or more growth work, we can build a bigger plan around it.",
    actions: [{ type: "book", label: "Book a Free Preview", service: "website-preview" }],
  },
  {
    id: "website-included",
    keywords: ["mobile", "phone", "custom", "pages", "booking", "features", "come", "comes", "build", "design"],
    phrases: ["what comes with", "work on phones", "mobile friendly", "custom website"],
    reply:
      "Every website is custom built from scratch, works great on phones, and makes it easy for customers to see your work and reach out. Need extra pages, online booking, or other features? We can add them to your plan.",
    actions: [{ type: "book", label: "Start a Website Build", service: "custom-website" }],
  },
  {
    id: "revisions",
    keywords: ["revision", "revisions", "edit", "change", "changes", "approve", "approval", "before", "launch", "live", "tweak"],
    phrases: ["ask for changes", "before it goes live", "can i change"],
    reply:
      "Yes! We'll go over the site together and make changes before launch. Nothing goes live until you approve it. Any bigger extras outside the original scope are priced in writing first.",
    actions: [{ type: "book", label: "Book a Free Preview", service: "website-preview" }],
  },
  {
    id: "results",
    keywords: ["guarantee", "customers", "leads", "sales", "promise", "roi", "results", "more", "grow"],
    phrases: ["get me more customers", "guaranteed results", "more clients"],
    reply:
      "No one can honestly guarantee more customers. What we promise is quality work: a professional website that shows off what you do, builds trust when people look you up, and makes it easy for them to contact you.",
    actions: [{ type: "book", label: "See a Free Preview", service: "website-preview" }],
  },
  {
    id: "timeline",
    keywords: ["long", "time", "turnaround", "days", "week", "weeks", "fast", "soon", "when", "launch", "ready", "finish", "delivered", "delivery"],
    phrases: ["how long", "how long does it take", "turnaround time", "when will it be ready"],
    reply:
      "Usually about 7 days once we have your setup fee, photos and business details. Waiting on materials, feedback or approval adds time.",
    actions: [{ type: "book", label: "Book a Free Preview", service: "website-preview" }],
  },
  {
    id: "contract",
    keywords: ["contract", "locked", "cancel", "cancellation", "leave", "stop", "quit", "end", "agreement", "month-to-month", "commitment"],
    phrases: ["locked into", "long contract", "cancel anytime", "end of the month"],
    reply:
      "No long contract. We sign a simple agreement, and you can cancel anytime by email or text. Your service runs until the end of the month you've paid for.",
    actions: [{ type: "book", label: "Book a Free Preview", service: "website-preview" }],
  },
  {
    id: "ownership",
    keywords: ["own", "owns", "ownership", "mine", "keep", "24", "months", "domain", "logo", "photos", "yours", "buyout"],
    phrases: ["who owns", "do i own", "own the website", "after 24"],
    reply:
      "Your name, logo, photos and domain are always yours. The website becomes yours after 24 monthly payments. If you cancel before then, it comes down when your paid month ends, or you can keep it by paying the remaining months.",
    actions: [{ type: "book", label: "Book a Free Preview", service: "website-preview" }],
  },
  {
    id: "privacy",
    keywords: ["privacy", "policy", "data", "collect", "sell", "delete", "deleted", "information", "personal"],
    phrases: ["privacy policy", "my data", "sell my info", "delete my data"],
    reply: `We collect what you enter in our form: your name, business, contact details and project info. We use it only to contact you about your preview and your website. We don't sell it. To have it deleted, email ${CONTACT_EMAIL}.`,
    actions: [{ type: "navigate", label: "Read Privacy Policy", to: "/privacy-policy" }],
  },
  {
    id: "services",
    keywords: ["service", "services", "solution", "solutions", "cms", "ecommerce", "store", "shop", "headless"],
    phrases: ["what do you offer", "what services", "what can you build", "other services"],
    reply:
      "We build custom websites—designed, launched, and taken care of for you. We also offer other services including Custom CMS Integration, Online Stores & E-Commerce, Frontend Engineering, API Strategy, UI/UX Fidelity, SEO Architecture, Paid Ads, Performance Audits, and Cloud Strategy.",
    actions: [
      { type: "navigate", label: "View All Services", to: "/#services" },
      { type: "book", label: "Inquire About a Service", service: "other" },
    ],
  },
  {
    id: "seo-ads",
    keywords: ["seo", "google", "rank", "ranking", "search", "ads", "paid", "meta", "facebook", "instagram", "ppc", "traffic", "marketing"],
    phrases: ["paid ads", "search engine", "google ads", "run ads"],
    reply:
      "Yes, we help with SEO Architecture and Paid Ads alongside custom websites. Pick SEO or Paid Ads in the booking form and the questions will automatically tailor to your goals.",
    actions: [
      { type: "book", label: "SEO Inquiry", service: "seo" },
      { type: "book", label: "Paid Ads Inquiry", service: "paid-ads" },
    ],
  },
  {
    id: "frontend-tech",
    keywords: ["react", "nextjs", "next", "typescript", "frontend", "backend", "api", "integration", "integrations", "figma", "cloud", "hosting", "audit", "lighthouse", "performance", "speed", "engineering", "ui", "ux", "app", "apps"],
    phrases: ["frontend engineering", "api strategy", "ui/ux", "performance audit", "cloud strategy"],
    reply:
      "We also offer other technical services including Frontend Engineering (React & Next.js), API Strategy & Integrations, UI/UX Fidelity, Performance Audits, and Cloud Strategy. Use the booking form to pick the exact service you need.",
    actions: [
      { type: "book", label: "Frontend Inquiry", service: "frontend-engineering" },
      { type: "book", label: "API Inquiry", service: "api-strategy" },
    ],
  },
  {
    id: "booking",
    keywords: ["book", "booking", "call", "meet", "google", "schedule", "time", "date", "preview", "demo", "slot", "available", "hours", "open", "sunday", "saturday", "monday", "eastern"],
    phrases: ["book a call", "free preview", "google meet", "when are you available", "pick a time"],
    reply:
      "You can request a 10 to 15 minute Google Meet preview Monday through Saturday, 9:00 AM to 7:00 PM Eastern Time. After you submit your preferred time, Colin will confirm and follow up with the Google Meet link.",
    actions: [{ type: "book", label: "Book a Free Preview", service: "website-preview" }],
  },
  {
    id: "contact",
    keywords: ["contact", "email", "mail", "reach", "talk", "human", "person", "colin", "owner", "message", "reply", "fast", "quick", "phone", "call", "number", "text"],
    phrases: ["talk to a human", "contact you", "email address", "phone number", "how to reach"],
    reply: `You can reach Colin directly anytime by email at ${CONTACT_EMAIL} or through the quick message form on the Contact page. He responds quickly to every message.`,
    actions: [
      { type: "email", label: `Email ${CONTACT_EMAIL}` },
      { type: "navigate", label: "Open Contact Page", to: "/contact" },
    ],
  },
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "sup", "yo", "greetings", "morning", "afternoon", "evening"],
    phrases: ["how are you", "good morning", "good afternoon"],
    reply:
      "Hey! I'm the instant assistant for soesbe design. Ask me about website pricing, timeline, ownership, what's included, other services, or booking a free preview—and I can point you straight to Colin anytime.",
    actions: [
      { type: "book", label: "Book a Free Preview", service: "website-preview" },
      { type: "navigate", label: "Contact Page", to: "/contact" },
    ],
  },
  {
    id: "thanks",
    keywords: ["thanks", "thank", "awesome", "great", "perfect", "cool", "appreciate", "bye"],
    phrases: ["thank you", "sounds good", "got it"],
    reply:
      "Glad to help! Whenever you're ready, you can grab a time for a free preview or send Colin a quick note on the Contact page.",
    actions: [
      { type: "book", label: "Book a Free Preview", service: "website-preview" },
      { type: "navigate", label: "Contact Page", to: "/contact" },
    ],
  },
];

const FALLBACK_RESPONSE: { reply: string; actions: ChatAction[] } = {
  reply: `Good question—I can answer quick questions about soesbe design's pricing, monthly plans, services, and booking, but for specifics like that, it's best to message Colin directly at ${CONTACT_EMAIL} or use the Contact page. He replies quickly.`,
  actions: [
    { type: "navigate", label: "Go to Contact Page", to: "/contact" },
    { type: "email", label: `Email ${CONTACT_EMAIL}` },
    { type: "book", label: "Book a Call", service: "other" },
  ],
};

export function getInstantReply(input: string): { reply: string; actions: ChatAction[] } {
  const normalized = input.toLowerCase().replace(/[^\w\s/]/g, " ").replace(/\s+/g, " ").trim();
  if (!normalized) return FALLBACK_RESPONSE;

  const words = new Set(normalized.split(" "));
  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;
    for (const phrase of entry.phrases) {
      if (normalized.includes(phrase)) score += 4;
    }
    for (const keyword of entry.keywords) {
      if (words.has(keyword)) score += 2;
      else if (keyword.length >= 4 && normalized.includes(keyword)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (!bestEntry || bestScore < 2) {
    return FALLBACK_RESPONSE;
  }

  return {
    reply: bestEntry.reply,
    actions: bestEntry.actions ?? [],
  };
}

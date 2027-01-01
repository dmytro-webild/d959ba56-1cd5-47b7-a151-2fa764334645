export type ServiceId =
  | "website-preview"
  | "custom-website"
  | "cms-integration"
  | "ecommerce"
  | "seo"
  | "paid-ads"
  | "frontend-engineering"
  | "api-strategy"
  | "ui-ux-fidelity"
  | "performance-audit"
  | "cloud-strategy"
  | "other";

export type ServiceExtraField = {
  name: string;
  label: string;
  placeholder: string;
  options: string[];
};

export type ServiceConfig = {
  id: ServiceId;
  label: string;
  shortLabel: string;
  heading: string;
  description: string;
  subjectPrefix: string;
  businessLabel: string;
  businessRequired: boolean;
  primaryField: {
    name: string;
    label: string;
    placeholder: string;
    required: boolean;
  };
  urlField: {
    name: string;
    label: string;
    placeholder: string;
    optional: boolean;
  };
  extraField?: ServiceExtraField;
  notesLabel: string;
  notesPlaceholder: string;
  emailHint: string;
  consentText: string;
  submitLabel: string;
  successNote: string;
};

export const DEFAULT_SERVICE_ID: ServiceId = "website-preview";

export const SERVICES: ServiceConfig[] = [
  {
    id: "website-preview",
    label: "Free Call / Website Preview (Any Niche)",
    shortLabel: "Free Call / Preview",
    heading: "Book a free call for any business",
    description:
      "Pick a time for a free 10 to 15 minute Google Meet. No cost, no obligation.",
    subjectPrefix: "New free call request",
    businessLabel: "Business name",
    businessRequired: true,
    primaryField: {
      name: "workType",
      label: "What kind of work do you do?",
      placeholder: "",
      required: true,
    },
    urlField: {
      name: "currentSite",
      label: "Current website or Facebook page",
      placeholder: "https://...",
      optional: true,
    },
    notesLabel: "Anything you'd like to cover?",
    notesPlaceholder: "",
    emailHint: "We'll email or text you the Google Meet link after you send your info.",
    consentText: "By sending this, you agree we can call, text or email you about your free call.",
    submitLabel: "Request My Time",
    successNote: "We'll confirm your time and send the Google Meet link soon.",
  },
  {
    id: "custom-website",
    label: "Custom Website Build",
    shortLabel: "Custom Website Build",
    heading: "Start your custom website build",
    description:
      "Share a few details about your business and pick a time so we can scope out your new site.",
    subjectPrefix: "Custom website build inquiry",
    businessLabel: "Business name",
    businessRequired: true,
    primaryField: {
      name: "workType",
      label: "What kind of business are you building for?",
      placeholder: "",
      required: true,
    },
    urlField: {
      name: "currentSite",
      label: "Current website (if you have one)",
      placeholder: "https://...",
      optional: true,
    },
    extraField: {
      name: "projectScope",
      label: "Estimated site size",
      placeholder: "Select site size",
      options: [
        "1 to 3 pages (Starter)",
        "4 to 7 pages (Standard business site)",
        "8+ pages or custom features",
        "Not sure yet",
      ],
    },
    notesLabel: "What goals or features should the site include?",
    notesPlaceholder: "",
    emailHint: "We'll email or text you to confirm your time and follow up on your custom website build.",
    consentText: "By sending this, you agree we can call, text or email you about your website inquiry.",
    submitLabel: "Send Inquiry & Request Time",
    successNote: "We'll review your website details and confirm your time shortly.",
  },
  {
    id: "cms-integration",
    label: "Custom CMS Integration",
    shortLabel: "Custom CMS Integration",
    heading: "Simplify how you update your site",
    description:
      "Tell us what content your team needs to edit and pick a time to talk through the right setup.",
    subjectPrefix: "CMS integration inquiry",
    businessLabel: "Company or organization",
    businessRequired: true,
    primaryField: {
      name: "workType",
      label: "What kind of content do you manage?",
      placeholder: "",
      required: true,
    },
    urlField: {
      name: "currentSite",
      label: "Current website URL",
      placeholder: "https://...",
      optional: true,
    },
    extraField: {
      name: "cmsPreference",
      label: "Current or preferred CMS",
      placeholder: "Select an option",
      options: [
        "No CMS yet (recommend one)",
        "WordPress",
        "Sanity / Contentful / Strapi",
        "Webflow / Shopify",
        "Other",
      ],
    },
    notesLabel: "What editing headaches are you trying to solve?",
    notesPlaceholder: "",
    emailHint: "We'll email or text you to confirm your time and follow up on your CMS setup.",
    consentText: "By sending this, you agree we can call, text or email you about your CMS inquiry.",
    submitLabel: "Send Inquiry & Request Time",
    successNote: "We'll look over your CMS needs and confirm your time soon.",
  },
  {
    id: "ecommerce",
    label: "Online Stores & E-Commerce",
    shortLabel: "E-Commerce",
    heading: "Plan your online storefront",
    description:
      "Share a bit about what you sell and pick a time to walk through the right storefront build.",
    subjectPrefix: "E-Commerce inquiry",
    businessLabel: "Brand or store name",
    businessRequired: true,
    primaryField: {
      name: "workType",
      label: "What products or services are you selling?",
      placeholder: "",
      required: true,
    },
    urlField: {
      name: "currentSite",
      label: "Current store URL",
      placeholder: "https://...",
      optional: true,
    },
    extraField: {
      name: "catalogSize",
      label: "Approximate product count",
      placeholder: "Select catalog size",
      options: ["1 to 25 products", "25 to 150 products", "150+ products", "Not sure yet"],
    },
    notesLabel: "Any checkout, shipping, or platform requirements?",
    notesPlaceholder: "",
    emailHint: "We'll email or text you to confirm your time and follow up on your online store inquiry.",
    consentText: "By sending this, you agree we can call, text or email you about your e-commerce inquiry.",
    submitLabel: "Send Inquiry & Request Time",
    successNote: "We'll review your store details and confirm your time soon.",
  },
  {
    id: "seo",
    label: "SEO & Search Visibility",
    shortLabel: "SEO Architecture",
    heading: "Improve your search visibility",
    description:
      "Tell us what you want to rank for and pick a time to go over technical SEO and growth opportunities.",
    subjectPrefix: "SEO inquiry",
    businessLabel: "Business name",
    businessRequired: true,
    primaryField: {
      name: "workType",
      label: "What locations or keywords matter most?",
      placeholder: "",
      required: true,
    },
    urlField: {
      name: "currentSite",
      label: "Website URL to review",
      placeholder: "https://...",
      optional: false,
    },
    extraField: {
      name: "seoGoal",
      label: "Primary SEO goal",
      placeholder: "Select a goal",
      options: [
        "More local leads & calls",
        "Rank higher on Google",
        "Technical SEO & site structure fixes",
        "Content & full SEO strategy",
      ],
    },
    notesLabel: "Any current challenges or competitors to keep in mind?",
    notesPlaceholder: "",
    emailHint: "We'll email or text you to confirm your time and follow up on your SEO inquiry.",
    consentText: "By sending this, you agree we can call, text or email you about your SEO inquiry.",
    submitLabel: "Send SEO Inquiry",
    successNote: "We'll check out your site and confirm your call time soon.",
  },
  {
    id: "paid-ads",
    label: "Paid Ads",
    shortLabel: "Paid Ads",
    heading: "Launch campaigns built to convert",
    description:
      "Share your target platforms and goals so we can tailor a focused paid ads plan before we talk.",
    subjectPrefix: "Paid Ads inquiry",
    businessLabel: "Business name",
    businessRequired: true,
    primaryField: {
      name: "workType",
      label: "Which ad platforms are you interested in?",
      placeholder: "",
      required: true,
    },
    urlField: {
      name: "currentSite",
      label: "Landing page or website URL",
      placeholder: "https://...",
      optional: true,
    },
    extraField: {
      name: "adBudget",
      label: "Estimated monthly ad spend",
      placeholder: "Select monthly budget",
      options: [
        "Under $1,000 / mo",
        "$1,000 to $3,000 / mo",
        "$3,000 to $10,000 / mo",
        "$10,000+ / mo",
        "Not sure yet",
      ],
    },
    notesLabel: "What are you promoting and what does success look like?",
    notesPlaceholder: "",
    emailHint: "We'll email or text you to confirm your time and follow up on your paid ads inquiry.",
    consentText: "By sending this, you agree we can call, text or email you about your paid ads inquiry.",
    submitLabel: "Send Ads Inquiry",
    successNote: "We'll review your campaign goals and confirm your time soon.",
  },
  {
    id: "frontend-engineering",
    label: "Frontend Engineering",
    shortLabel: "Frontend Engineering",
    heading: "Inquire about Frontend Engineering",
    description:
      "Share your stack, product scope, and timeline. We'll pick a time to discuss how we can help ship fast, reliable interfaces.",
    subjectPrefix: "Frontend Engineering inquiry",
    businessLabel: "Company or team",
    businessRequired: true,
    primaryField: {
      name: "workType",
      label: "What stack or application are you building?",
      placeholder: "",
      required: true,
    },
    urlField: {
      name: "currentSite",
      label: "Product, staging, or repo link",
      placeholder: "https://...",
      optional: true,
    },
    extraField: {
      name: "timeline",
      label: "Target timeline",
      placeholder: "Select timeline",
      options: ["ASAP", "Within 1 month", "1 to 3 months", "Flexible / Exploring"],
    },
    notesLabel: "Key technical goals or deliverables",
    notesPlaceholder: "",
    emailHint: "We'll email or text you to confirm your time and follow up on your frontend project.",
    consentText: "By sending this, you agree we can call, text or email you about your engineering inquiry.",
    submitLabel: "Inquire About Frontend",
    successNote: "We'll review your frontend requirements and confirm your time soon.",
  },
  {
    id: "api-strategy",
    label: "API Strategy & Integrations",
    shortLabel: "API Strategy",
    heading: "Inquire about API Strategy",
    description:
      "Tell us which systems need to talk to each other and pick a time to map out clean, scalable integrations.",
    subjectPrefix: "API Strategy inquiry",
    businessLabel: "Company or team",
    businessRequired: true,
    primaryField: {
      name: "workType",
      label: "What systems, APIs, or services need to connect?",
      placeholder: "",
      required: true,
    },
    urlField: {
      name: "currentSite",
      label: "Docs or current platform URL",
      placeholder: "https://...",
      optional: true,
    },
    extraField: {
      name: "timeline",
      label: "Target timeline",
      placeholder: "Select timeline",
      options: ["ASAP", "Within 1 month", "1 to 3 months", "Flexible / Exploring"],
    },
    notesLabel: "Architecture requirements or bottlenecks",
    notesPlaceholder: "",
    emailHint: "We'll email or text you to confirm your time and follow up on your API architecture inquiry.",
    consentText: "By sending this, you agree we can call, text or email you about your API inquiry.",
    submitLabel: "Inquire About API Strategy",
    successNote: "We'll review your integration details and confirm your time soon.",
  },
  {
    id: "ui-ux-fidelity",
    label: "UI/UX Fidelity",
    shortLabel: "UI/UX Fidelity",
    heading: "Inquire about UI/UX Fidelity",
    description:
      "Have product designs ready to build? Share your files or system details and pick a time to talk through implementation.",
    subjectPrefix: "UI/UX Fidelity inquiry",
    businessLabel: "Company or team",
    businessRequired: true,
    primaryField: {
      name: "workType",
      label: "Do you already have designs ready?",
      placeholder: "",
      required: true,
    },
    urlField: {
      name: "currentSite",
      label: "Figma link or current product URL",
      placeholder: "https://...",
      optional: true,
    },
    extraField: {
      name: "timeline",
      label: "Target timeline",
      placeholder: "Select timeline",
      options: ["ASAP", "Within 1 month", "1 to 3 months", "Flexible / Exploring"],
    },
    notesLabel: "Interactions, animations, or responsive details",
    notesPlaceholder: "",
    emailHint: "We'll email or text you to confirm your time and follow up on your UI/UX build.",
    consentText: "By sending this, you agree we can call, text or email you about your UI/UX inquiry.",
    submitLabel: "Inquire About UI/UX",
    successNote: "We'll look over your design scope and confirm your time soon.",
  },
  {
    id: "performance-audit",
    label: "Performance Audit",
    shortLabel: "Performance Audit",
    heading: "Inquire about a Performance Audit",
    description:
      "Share your site URL and what's slowing it down so we can come to the call ready with real ideas.",
    subjectPrefix: "Performance Audit inquiry",
    businessLabel: "Company or site name",
    businessRequired: true,
    primaryField: {
      name: "workType",
      label: "What performance issues are you noticing?",
      placeholder: "",
      required: true,
    },
    urlField: {
      name: "currentSite",
      label: "Website or app URL to audit",
      placeholder: "https://...",
      optional: false,
    },
    extraField: {
      name: "timeline",
      label: "Target timeline",
      placeholder: "Select timeline",
      options: ["ASAP", "Within 1 month", "1 to 3 months", "Flexible / Exploring"],
    },
    notesLabel: "Platform details or key metrics you want improved",
    notesPlaceholder: "",
    emailHint: "We'll email or text you to confirm your time and follow up on your performance audit.",
    consentText: "By sending this, you agree we can call, text or email you about your audit inquiry.",
    submitLabel: "Request Performance Audit",
    successNote: "We'll take a look at your site and confirm your call time soon.",
  },
  {
    id: "cloud-strategy",
    label: "Cloud Strategy",
    shortLabel: "Cloud Strategy",
    heading: "Inquire about Cloud Strategy",
    description:
      "Tell us what you're hosting or planning to deploy and pick a time to discuss reliable, secure infrastructure.",
    subjectPrefix: "Cloud Strategy inquiry",
    businessLabel: "Company or team",
    businessRequired: true,
    primaryField: {
      name: "workType",
      label: "What are you currently hosting or planning to deploy?",
      placeholder: "",
      required: true,
    },
    urlField: {
      name: "currentSite",
      label: "Current platform or app URL",
      placeholder: "https://...",
      optional: true,
    },
    extraField: {
      name: "timeline",
      label: "Target timeline",
      placeholder: "Select timeline",
      options: ["ASAP", "Within 1 month", "1 to 3 months", "Flexible / Exploring"],
    },
    notesLabel: "Current cloud provider, pain points, or reliability goals",
    notesPlaceholder: "",
    emailHint: "We'll email or text you to confirm your time and follow up on your cloud inquiry.",
    consentText: "By sending this, you agree we can call, text or email you about your cloud inquiry.",
    submitLabel: "Inquire About Cloud Strategy",
    successNote: "We'll review your hosting needs and confirm your time soon.",
  },
  {
    id: "other",
    label: "Other / Not Sure Yet",
    shortLabel: "General Inquiry",
    heading: "Tell us what you have in mind",
    description:
      "Not sure which service fits best? Share a quick overview and pick a time to chat through your options.",
    subjectPrefix: "New general inquiry",
    businessLabel: "Business or organization",
    businessRequired: false,
    primaryField: {
      name: "workType",
      label: "What can we help you with?",
      placeholder: "",
      required: true,
    },
    urlField: {
      name: "currentSite",
      label: "Current website or link",
      placeholder: "https://...",
      optional: true,
    },
    notesLabel: "Any extra details?",
    notesPlaceholder: "",
    emailHint: "We'll email or text you to confirm your time and follow up.",
    consentText: "By sending this, you agree we can call, text or email you about your inquiry.",
    submitLabel: "Send Inquiry & Request Time",
    successNote: "We'll review your message and confirm your time soon.",
  },
];

export const getServiceConfig = (id: ServiceId): ServiceConfig =>
  SERVICES.find((service) => service.id === id) ?? SERVICES[0];

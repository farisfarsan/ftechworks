// The seven services, in menu order. Used by the nav, footer, home page and /services.
export type Service = { href: string; label: string; desc: string; points: string[] };

export const SERVICES: Service[] = [
  {
    href: "/web-design-development",
    label: "Web and apps",
    desc: "Full-stack web apps, admin dashboards and business websites built to convert visitors into clients.",
    points: [
      "Full-stack apps: React frontend, Python backend",
      "Business sites and landing pages built to convert",
      "SEO-optimised and fast from day one",
      "Responsive on desktop, tablet and mobile",
    ],
  },
  {
    href: "/ai",
    label: "AI systems",
    desc: "Chatbots, document processing and AI-powered features trained on your data.",
    points: [
      "Chatbots trained on your own knowledge base",
      "Lead qualification and 24/7 support automation",
      "Document extraction, summaries and classification",
      "CRM and multi-channel deployment",
    ],
  },
  {
    href: "/dashboards",
    label: "Dashboards",
    desc: "Custom admin panels and internal tools that run the day-to-day of your business.",
    points: [
      "Automatic expiry and renewal alerts",
      "Invoices, payments and reports in one place",
      "School CRM: admissions, attendance and parents",
      "Healthcare booking with patient reminders",
    ],
  },
  {
    href: "/uiux-app",
    label: "UI/UX and app design",
    desc: "Cross-platform mobile apps and end-to-end MVP builds, from idea to live product.",
    points: [
      "iOS and Android apps from a single codebase",
      "Push notifications and offline support",
      "Wireframes, interactive prototypes and user research",
      "MVP builds from idea to live product in 4 to 8 weeks",
    ],
  },
  {
    href: "/branding",
    label: "Branding",
    desc: "Brand strategy and full identity design: logo, colour system, packaging and signage.",
    points: [
      "Brand strategy and market positioning",
      "Logo explored across multiple concepts",
      "Colour palette, pattern system and design system",
      "Packaging, uniforms and illuminated signage",
    ],
  },
  {
    href: "/marketing",
    label: "Marketing",
    desc: "SEO and digital marketing campaigns that grow your reach and ROI.",
    points: [
      "Keyword research, on-page and technical SEO",
      "Targeted paid ad campaigns",
      "Social and email marketing management",
      "Analytics with reach, traffic and ROI reporting",
    ],
  },
  {
    href: "/video-editing",
    label: "Video editing",
    desc: "Video editing and motion graphics: promos and social content polished enough to stop the scroll.",
    points: [
      "Polished edits for promos, ads and social content",
      "Colour grading, sound design and audio mixing",
      "Animated explainers and kinetic typography",
      "Multi-format export for every platform",
    ],
  },
];

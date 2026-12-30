// People are presented by role only on the site: no names, photos or profile
// links (everyone here is also employed elsewhere). Companies are listed
// collectively, never tied to an individual founder. The full profiles live
// in the private company profile PDF.
export type TeamRole = {
  role: string;
  summary: string;
  services: string;
  /** Tools named on the matching service pages. */
  stack: string[];
};

export const TEAM_ROLES: TeamRole[] = [
  {
    role: "Architecture and strategy",
    summary: "Plans the system before anyone writes code, so what we build stays fast, reliable and ready to grow.",
    services: "Web, apps and dashboards",
    stack: ["React", "Next.js", "Python", "FastAPI", "Flutter", "React Native"],
  },
  {
    role: "Software and AI",
    summary: "Leads development and AI delivery, turning what your business needs into a product people can use.",
    services: "AI systems and automation",
    stack: ["OpenAI", "LangChain", "RAG", "Django", "Webhooks", "Docker"],
  },
  {
    role: "Design and brand",
    summary: "Shapes how it looks and feels, from the logo and interface to the content that promotes it.",
    services: "UI/UX, branding and video",
    stack: ["Figma", "Prototyping", "Brand identity", "Packaging", "After Effects", "Motion graphics"],
  },
];

export const FOUNDER_COMPANIES = [
  { name: "Jio Platforms", sector: "Digital platforms" },
  { name: "BYJU'S", sector: "EdTech" },
  { name: "Netradyne", sector: "AI and computer vision" },
  { name: "PathPartner Technology", sector: "Embedded systems" },
  { name: "Alphastream", sector: "Financial AI" },
] as const;

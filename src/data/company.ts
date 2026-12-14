export interface CompanyService {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly deliverables: readonly string[];
}

export const COMPANY_SERVICES: readonly CompanyService[] = [
  {
    id: "product-engineering",
    number: "01",
    title: "Custom Product Engineering",
    description:
      "End-to-end design and delivery of web, mobile, and desktop software tailored to complex business workflows.",
    deliverables: ["Web & Mobile Platforms", "Multi-Tenant SaaS", "API Architecture"],
  },
  {
    id: "ai-workflows",
    number: "02",
    title: "Applied AI & Automation",
    description:
      "Practical AI assistants, document intelligence, and workflow automation built around reliability and data privacy.",
    deliverables: ["Knowledge Assistants", "Document Processing", "Workflow Automation"],
  },
  {
    id: "commerce-payments",
    number: "03",
    title: "Commerce, Billing & Payments",
    description:
      "Compliant invoicing, point-of-sale systems, and unified payment orchestration designed for scale.",
    deliverables: ["POS & Invoicing", "Hosted Checkout", "Settlement Routing"],
  },
  {
    id: "design-systems",
    number: "04",
    title: "Design Systems & Brand UX",
    description:
      "Cohesive visual languages, accessible component libraries, and high-craft product interfaces across every screen.",
    deliverables: ["UI Component Kits", "Design Tokens", "Accessibility Audits"],
  },
];

export interface CareerRole {
  readonly id: string;
  readonly title: string;
  readonly team: string;
  readonly location: string;
  readonly type: string;
  readonly summary: string;
}

export const OPEN_ROLES: readonly CareerRole[] = [
  {
    id: "product-engineer",
    title: "Senior Product Engineer",
    team: "Core Products",
    location: "Remote",
    type: "Full-time",
    summary:
      "Own customer-facing features end to end across our business, AI, and identity platforms with a focus on speed and simplicity.",
  },
  {
    id: "product-designer",
    title: "Product & Systems Designer",
    team: "Design",
    location: "Remote",
    type: "Full-time",
    summary:
      "Shape intuitive interfaces, interaction motion, and cohesive visual systems across web and mobile products.",
  },
  {
    id: "ai-engineer",
    title: "Applied AI Engineer",
    team: "AI & Knowledge",
    location: "Remote",
    type: "Full-time",
    summary:
      "Build fast, grounded retrieval and learning workflows that turn dense information into clear, actionable tools.",
  },
];

export const COMPANY_CONTACT = {
  email: "contact@fayso.org",
  founder: {
    id: "faraaz-khan",
    name: "Faraaz Khan",
    role: "Founder & Chief Architect",
    email: "contact@byfaraaz.com",
    linkedin: "https://www.linkedin.com/in/FaraazKhhan",
    linkedinHandle: "FaraazKhhan",
    x: "https://x.com/FaraazKhhan",
    xHandle: "FaraazKhhan",
    githubHandle: "fvrvz",
    bio: "Software engineer and product builder focused on crafting fast, reliable, and thoughtfully designed software products for businesses and teams.",
  },
  socials: [
    {
      name: "LinkedIn",
      handle: "linkedin.com/company/fayso",
      url: "https://www.linkedin.com/company/fayso",
    },
    {
      name: "X",
      handle: "@FaySoLabs",
      url: "https://x.com/FaySoLabs",
    },
    {
      name: "Instagram",
      handle: "@faysolabs",
      url: "https://www.instagram.com/faysolabs",
    },
    {
      name: "Facebook",
      handle: "facebook.com/faysolabs",
      url: "https://www.facebook.com/faysolabs",
    },
  ] as const,
} as const;

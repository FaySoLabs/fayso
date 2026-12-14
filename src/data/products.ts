export type ProductSuite = "business" | "ai" | "developer";

export interface FaysoProduct {
  readonly id: string;
  readonly name: string;
  readonly suite: ProductSuite;
  readonly suiteLabel: string;
  readonly tagline: string;
  readonly capability: string;
  readonly url: string;
  readonly logoLight: string;
  readonly logoDark: string;
  readonly logoMode: "wordmark" | "icon-title";
}

export const FAYSO_PRODUCTS: readonly FaysoProduct[] = [
  {
    id: "billease",
    name: "Billease",
    suite: "business",
    suiteLabel: "Business",
    tagline:
      "Point-of-sale billing, thermal receipt printing, GST invoicing, and multi-store inventory management.",
    capability: "Retail & POS Billing",
    url: "https://billease.byfaraaz.com",
    logoLight: "/products/billease.svg",
    logoDark: "/products/billease-dark.svg",
    logoMode: "wordmark",
  },
  {
    id: "pay-service",
    name: "FaySo Pay",
    suite: "business",
    suiteLabel: "Payments",
    tagline:
      "Unified payment orchestration, hosted checkout links, and multi-provider settlement workflows.",
    capability: "Hosted Checkout & Payments",
    url: "https://pay.byfaraaz.com",
    logoLight: "/products/fayso-labs-light.svg",
    logoDark: "/products/fayso-labs-dark.svg",
    logoMode: "wordmark",
  },
  {
    id: "managease",
    name: "Managease",
    suite: "business",
    suiteLabel: "Operations",
    tagline:
      "Streamlined team operations, visual project delivery, and client workspace management without clutter.",
    capability: "Team & Project Operations",
    url: "https://managease.byfaraaz.com",
    logoLight: "/products/managease.svg",
    logoDark: "/products/managease-dark.svg",
    logoMode: "wordmark",
  },
  {
    id: "profilease",
    name: "Profilease",
    suite: "business",
    suiteLabel: "Healthcare",
    tagline:
      "Practice management, client intake portals, and automated scheduling built for modern practitioners.",
    capability: "Practice & Client Portals",
    url: "https://profilease.byfaraaz.com",
    logoLight: "/products/profilease.svg",
    logoDark: "/products/profilease-dark.svg",
    logoMode: "wordmark",
  },
  {
    id: "edai",
    name: "EdAI",
    suite: "ai",
    suiteLabel: "AI & Education",
    tagline:
      "AI-powered learning workspace turning study materials and lectures into interactive mastery.",
    capability: "Intelligent Study Companion",
    url: "https://edai.byfaraaz.com",
    logoLight: "/products/edai.svg",
    logoDark: "/products/edai-dark.svg",
    logoMode: "wordmark",
  },
  {
    id: "notease",
    name: "Notease",
    suite: "ai",
    suiteLabel: "Productivity",
    tagline:
      "Cross-platform knowledge workspace with fast offline sync, clean typography, and instant capture.",
    capability: "Cross-Platform Knowledge Base",
    url: "https://notease.byfaraaz.com",
    logoLight: "/products/notease.svg",
    logoDark: "/products/notease-dark.svg",
    logoMode: "wordmark",
  },
  {
    id: "authforest",
    name: "AuthForest",
    suite: "developer",
    suiteLabel: "Security",
    tagline:
      "Self-hosted authentication, passkeys, OAuth 2.1, and multi-tenant access control for modern teams.",
    capability: "Identity & Access Platform",
    url: "https://authforest.byfaraaz.com",
    logoLight: "/products/authforest.svg",
    logoDark: "/products/authforest-dark.svg",
    logoMode: "wordmark",
  },
  {
    id: "mockease",
    name: "MockEase",
    suite: "developer",
    suiteLabel: "API Platform",
    tagline:
      "Instant API mocking, realistic response scenarios, and stateful sandboxes for faster product delivery.",
    capability: "API Sandbox & Mocking",
    url: "https://mockease.byfaraaz.com",
    logoLight: "/products/mockease.svg",
    logoDark: "/products/mockease-dark.svg",
    logoMode: "wordmark",
  },
  {
    id: "nostyle-css",
    name: "NoStyle CSS & UIKit",
    suite: "developer",
    suiteLabel: "Design System",
    tagline:
      "Lightweight, accessible design system and cross-framework UI component library built for speed.",
    capability: "Enterprise UI System",
    url: "https://nostylecss.byfaraaz.com",
    logoLight: "/products/nostyle-css.svg",
    logoDark: "/products/nostyle-css.svg",
    logoMode: "icon-title",
  },
  {
    id: "marketplace",
    name: "FaySo Marketplace",
    suite: "developer",
    suiteLabel: "Directory",
    tagline:
      "Curated hub for discovering interactive product previews, templates, and FaySo software releases.",
    capability: "Product & Template Hub",
    url: "https://fvrvz.market",
    logoLight: "/products/marketplace.svg",
    logoDark: "/products/marketplace.svg",
    logoMode: "icon-title",
  },
];

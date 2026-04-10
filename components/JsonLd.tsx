/**
 * JsonLd — Structured Data component
 * Renders JSON-LD scripts for rich search results.
 * Usage: <JsonLd data={schema} />
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: required for JSON-LD
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// ── Pre-built schema helpers ─────────────────────────────────────────────────

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://nexus-admin.vercel.app";

/** SoftwareApplication schema — for the homepage */
export const softwareAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Nexus Admin Dashboard",
  applicationCategory: "DeveloperApplication",
  applicationSubCategory: "Admin Dashboard Template",
  operatingSystem: "Web",
  url: BASE_URL,
  description:
    "Free, open-source admin dashboard and SaaS UI kit built with Next.js 16, Tailwind CSS v4, and shadcn/ui. 30+ pages, 6 auth variants, dark mode, and fully typed with TypeScript.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    description: "Free and open source under the MIT License",
  },
  creator: {
    "@type": "Person",
    name: "Nexus Admin",
    url: BASE_URL,
  },
  license: "https://opensource.org/licenses/MIT",
  keywords: [
    "admin dashboard",
    "next.js dashboard",
    "shadcn ui",
    "tailwind css",
    "free dashboard template",
    "react admin panel",
    "typescript",
    "dark mode",
  ],
  featureList: [
    "30+ Dashboard Pages",
    "6 Auth Page Variants",
    "Dark and Light Mode",
    "Marketplace UI",
    "Chat Messenger",
    "Kanban Board",
    "File Manager",
    "Analytics Charts",
    "Data Tables",
    "Command Palette",
    "Pricing Page",
    "Fully Responsive",
    "TypeScript",
    "MIT License",
  ],
  screenshot: `${BASE_URL}/opengraph-image`,
  softwareVersion: "1.0.0",
  datePublished: "2026-04-01",
  dateModified: "2026-04-11",
};

/** WebSite schema with SearchAction — for the homepage */
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Nexus Admin",
  url: BASE_URL,
  description:
    "Free Next.js + shadcn/ui Admin Dashboard UI Kit",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${BASE_URL}/?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

/** BreadcrumbList schema helper */
export function breadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** FAQPage schema helper */
export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

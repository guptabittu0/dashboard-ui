import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Providers } from "@/components/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://nexus-admin.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: "Nexus Admin — Free Next.js + shadcn/ui Dashboard",
    template: "%s | Nexus Admin — Free Dashboard",
  },

  description:
    "Free, open-source admin dashboard and SaaS UI kit built with Next.js 16, Tailwind CSS v4, and shadcn/ui. 30+ pages, 6 auth variants, dark mode, Marketplace, Chat, Kanban — MIT licensed.",

  keywords: [
    // Primary — high volume
    "free admin dashboard",
    "free next.js dashboard",
    "shadcn dashboard",
    "shadcn ui admin template",
    "free react admin panel",
    "nextjs admin template",
    "tailwind admin dashboard free",
    "free saas template",
    // Long-tail
    "next.js 16 dashboard template",
    "shadcn ui dashboard free",
    "open source admin dashboard",
    "free dashboard ui kit",
    "free login page template react",
    "kanban board template free",
    "free dark mode dashboard",
    "next.js shadcn ui template",
    "admin panel template typescript",
    "free nextjs saas boilerplate",
    "tailwind css admin panel",
    "react admin dashboard free download",
  ],

  authors: [{ name: "Nexus Admin", url: BASE_URL }],
  creator: "Nexus Admin",
  publisher: "Nexus Admin",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Nexus Admin",
    title: "Nexus Admin — Free Next.js + shadcn/ui Dashboard",
    description:
      "Free, open-source admin dashboard UI kit. 30+ pages, dark mode, Marketplace, Chat, Kanban. Built with Next.js 16 + shadcn/ui. MIT License.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Nexus Admin — Free Next.js + shadcn/ui Dashboard UI Kit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Nexus Admin — Free Next.js + shadcn/ui Dashboard",
    description:
      "Free admin dashboard UI kit. 30+ pages, dark mode, Marketplace & Chat. Next.js 16 + shadcn/ui. MIT license.",
    images: ["/opengraph-image"],
  },

  alternates: {
    canonical: BASE_URL,
  },

  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(geistSans.variable, geistMono.variable)}
    >
      <body className="min-h-dvh bg-background font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

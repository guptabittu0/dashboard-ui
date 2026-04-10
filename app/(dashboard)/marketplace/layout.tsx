import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marketplace UI — Free Plugin Store Template",
  description: "Free marketplace UI with product grid, category filters, and cart drawer. Built with Next.js 16 and shadcn/ui.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings — Free SaaS Admin Dashboard Template",
  description: "Settings with general, notifications, security, billing, team, and API key tabs. Free Next.js dashboard.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

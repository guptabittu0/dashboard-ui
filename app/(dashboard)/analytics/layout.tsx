import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Analytics Dashboard — Free Next.js Template",
  description: "Free analytics dashboard with charts, traffic metrics, and user acquisition funnels. Built with Next.js 16 and Recharts.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

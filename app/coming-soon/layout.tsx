import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coming Soon — Free Launch Page Template",
  description: "Free coming soon page with live countdown timer and email capture. Built with Next.js and shadcn/ui.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

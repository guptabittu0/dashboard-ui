import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Split-Screen Login — Free Auth Page Template",
  description: "Free split-screen login with animated brand panel, floating orbs, and testimonial. Next.js + shadcn/ui.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

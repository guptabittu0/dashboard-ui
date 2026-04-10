import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Split-Screen Register — Free Sign Up Template",
  description: "Free split-screen registration page with brand panel and green/teal palette. Next.js template.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "User Profile — Free Admin Dashboard Template",
  description: "User profile page with avatar, bio, and stats. Part of the free Nexus Admin Next.js dashboard.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

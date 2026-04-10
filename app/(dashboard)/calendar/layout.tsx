import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Calendar App — Free Next.js Event Calendar",
  description: "Free interactive calendar with event management and scheduling. Part of the Nexus Admin free dashboard.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

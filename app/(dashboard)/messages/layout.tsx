import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Messages — Free Chat UI Template",
  description: "Inbox and conversation UI. Part of the free Nexus Admin dashboard built with Next.js and shadcn/ui.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

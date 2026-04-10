import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inbox — Free Admin Dashboard Email UI",
  description: "Email inbox UI with preview pane, labels, and search. Part of the free Nexus Admin Next.js dashboard.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

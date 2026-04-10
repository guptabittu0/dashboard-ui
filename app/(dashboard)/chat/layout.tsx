import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chat Messenger — Free Real-time Chat UI Template",
  description: "Free chat messenger UI with contact list, message bubbles, reactions, and file sharing. Built with Next.js 16.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

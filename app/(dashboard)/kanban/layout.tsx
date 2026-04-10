import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kanban Board — Free Next.js Project Management UI",
  description: "Free drag-and-drop Kanban board with swim lanes and task cards. Built with Next.js 16 and @dnd-kit.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

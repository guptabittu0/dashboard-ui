import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coding Agent — Free AI Chat Interface",
  description: "AI coding agent interface with chat, tool calls, and code workspace. Free Next.js dashboard component.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

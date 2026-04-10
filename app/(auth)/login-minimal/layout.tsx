import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login Minimal — Free Auth Page Template",
  description: "Free minimal login page with gradient border card and OAuth buttons. Next.js + shadcn/ui template.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

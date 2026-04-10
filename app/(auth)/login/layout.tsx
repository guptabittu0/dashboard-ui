import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login — Free Glassmorphism Auth Page",
  description: "Free glassmorphism login page template with gradient mesh background. Built with Next.js and shadcn/ui.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

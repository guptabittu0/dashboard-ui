import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forgot Password — Free Auth Page Template",
  description: "Free forgot password page template. Part of the Nexus Admin Next.js + shadcn/ui auth variants.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

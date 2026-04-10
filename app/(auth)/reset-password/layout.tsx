import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Password — Free Auth Page Template",
  description: "Free password reset page with token validation. Part of the Nexus Admin Next.js dashboard.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

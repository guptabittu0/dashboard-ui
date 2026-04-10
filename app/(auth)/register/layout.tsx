import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register — Free Multi-step Sign Up Template",
  description: "Free multi-step registration form with stepper, plan selection, and preferences. Next.js template.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

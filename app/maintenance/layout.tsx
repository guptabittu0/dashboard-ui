import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Maintenance Page — Free Utility Template",
  description: "Free maintenance page with countdown, progress bar, and task checklist. Next.js utility page template.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

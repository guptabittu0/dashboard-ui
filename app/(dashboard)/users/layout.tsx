import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "User Management — Free Admin Dashboard",
  description: "User management with search, role badges, and status indicators. Free Next.js admin template with shadcn/ui.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

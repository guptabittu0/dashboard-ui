import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Orders Management — Free Next.js Dashboard",
  description: "Order management with status tracking, customer info, and sortable table. Part of the free Nexus Admin template.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

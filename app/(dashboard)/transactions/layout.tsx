import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Transactions — Free Finance Dashboard Template",
  description: "Transaction ledger with filters and status badges. Part of the free Nexus shadcn/ui dashboard.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

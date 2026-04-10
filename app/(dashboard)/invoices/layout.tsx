import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Invoices — Free Admin Dashboard Template",
  description: "Invoice management with status tracking and payment status. Free Next.js shadcn/ui admin template.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

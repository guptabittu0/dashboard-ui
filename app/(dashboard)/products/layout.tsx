import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product Management — Free E-commerce Admin",
  description: "Product catalog with sortable data table, inventory tracking, and ratings. Free Next.js + shadcn/ui admin template.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

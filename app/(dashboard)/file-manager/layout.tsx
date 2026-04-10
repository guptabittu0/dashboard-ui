import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "File Manager — Free Next.js Dashboard Template",
  description: "Grid and list file browser with upload and folder management. Free Next.js + shadcn/ui admin template.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

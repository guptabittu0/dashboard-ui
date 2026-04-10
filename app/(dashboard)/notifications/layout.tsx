import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Notifications — Free Admin Dashboard",
  description: "Grouped notification feed with read/unread states. Free Next.js admin dashboard component.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

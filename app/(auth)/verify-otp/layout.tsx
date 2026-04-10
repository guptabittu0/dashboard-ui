import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OTP Verification — Free 2FA Auth Template",
  description: "Free OTP/2FA verification page with 6-digit input, auto-focus, and paste support. Next.js template.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

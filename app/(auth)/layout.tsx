import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="gradient-mesh relative flex min-h-dvh items-center justify-center p-4">
      {/* Floating logo */}
      <div className="absolute left-6 top-6 z-10">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg shadow-primary/25">
            <Sparkles className="h-4.5 w-4.5" />
          </div>
          <span className="text-lg font-semibold tracking-tight text-white">
            Nexus
          </span>
        </Link>
      </div>

      {/* Auth card */}
      <div className="w-full max-w-md">
        {children}
      </div>

      {/* Bottom credits */}
      <div className="absolute bottom-4 text-center text-xs text-white/40">
        © 2026 Nexus Admin. All rights reserved.
      </div>
    </div>
  );
}

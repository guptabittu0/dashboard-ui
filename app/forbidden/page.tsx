import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, ShieldAlert } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "403 — Forbidden",
  description: "You don't have permission to access this resource.",
};

export default function ForbiddenPage() {
  return (
    <div className="gradient-mesh flex min-h-dvh flex-col items-center justify-center px-4">
      <div className="pointer-events-none absolute top-1/3 left-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-destructive/10 blur-[100px]" />

      <div className="animate-fade-in text-center space-y-6 max-w-md">
        <div className="relative">
          <p className="text-[120px] font-black leading-none tracking-tighter text-white/5 select-none">
            403
          </p>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-destructive/10 ring-1 ring-destructive/20">
              <ShieldAlert className="h-8 w-8 text-destructive" />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-white">Access Denied</h1>
          <p className="text-sm text-white/50">
            You don&apos;t have permission to access this resource.
            Contact your administrator if you believe this is a mistake.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button asChild className="gap-1.5">
            <Link href="/dashboard">
              <Home className="h-4 w-4" /> Go to Dashboard
            </Link>
          </Button>
          <Button asChild variant="outline" className="gap-1.5 border-white/10 bg-white/5 text-white hover:bg-white/10">
            <Link href="javascript:history.back()">
              <ArrowLeft className="h-4 w-4" /> Go Back
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

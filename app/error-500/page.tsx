import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, ServerCrash } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "500 — Server Error",
  description: "Something went wrong on our end. Please try again later.",
};

export default function ServerErrorPage() {
  return (
    <div className="gradient-mesh flex min-h-dvh flex-col items-center justify-center px-4">
      <div className="pointer-events-none absolute top-1/3 left-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-warning/10 blur-[100px]" />

      <div className="animate-fade-in text-center space-y-6 max-w-md">
        <div className="relative">
          <p className="text-[120px] font-black leading-none tracking-tighter text-white/5 select-none">
            500
          </p>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-warning/10 ring-1 ring-warning/20">
              <ServerCrash className="h-8 w-8 text-warning" />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-white">Server Error</h1>
          <p className="text-sm text-white/50">
            Something went wrong on our end. Our team has been notified
            and is working on a fix. Please try again in a few minutes.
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

        <p className="text-xs text-white/30">
          Error ID: ERR-{Math.random().toString(36).substring(2, 10).toUpperCase()}
        </p>
      </div>
    </div>
  );
}

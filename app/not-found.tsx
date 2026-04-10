import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="gradient-mesh flex min-h-dvh flex-col items-center justify-center px-4">
      {/* glow */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-primary/10 blur-[100px]" />

      <div className="animate-fade-in text-center space-y-6 max-w-md">
        {/* 404 */}
        <div className="relative">
          <p className="text-[120px] font-black leading-none tracking-tighter text-white/5 select-none">
            404
          </p>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
              <Search className="h-8 w-8 text-primary" />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-white">Page not found</h1>
          <p className="text-sm text-white/50">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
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

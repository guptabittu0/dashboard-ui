"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  ArrowRight,
  Clock,
  Mail,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export default function ComingSoonPage() {
  const [email, setEmail] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [timeLeft, setTimeLeft] = React.useState({
    days: 14,
    hours: 8,
    minutes: 42,
    seconds: 17,
  });

  // Countdown timer
  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; days--; }
        if (days < 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    toast.success("You're on the list!", {
      description: "We'll notify you when we launch.",
    });
  };

  const timeBlocks = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Minutes" },
    { value: timeLeft.seconds, label: "Seconds" },
  ];

  return (
    <div className="gradient-mesh flex min-h-dvh flex-col items-center justify-center px-4">
      {/* Glow orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="animate-float-1 absolute -left-20 top-1/4 h-[400px] w-[400px] rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, oklch(0.627 0.265 293) 0%, transparent 70%)" }}
        />
        <div
          className="animate-float-2 absolute -right-20 bottom-1/4 h-[350px] w-[350px] rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, oklch(0.685 0.196 261) 0%, transparent 70%)" }}
        />
      </div>

      <div className="relative z-10 w-full max-w-lg animate-fade-in text-center">
        {/* Logo */}
        <Link href="/" className="mb-8 inline-flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/30">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white">Nexus</span>
        </Link>

        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary">
          <Clock className="h-3.5 w-3.5" />
          Launching soon
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Something{" "}
          <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
            amazing
          </span>
          <br />
          is coming
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-white/50">
          We&apos;re putting the finishing touches on something special.
          Be the first to know when we launch.
        </p>

        {/* Countdown */}
        <div className="my-10 flex justify-center gap-3 sm:gap-5">
          {timeBlocks.map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm sm:h-20 sm:w-20">
                <span className="text-2xl font-bold tabular-nums text-white sm:text-3xl">
                  {String(value).padStart(2, "0")}
                </span>
              </div>
              <span className="mt-2 text-[11px] font-medium uppercase tracking-widest text-white/30">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Email capture */}
        {submitted ? (
          <div className="mx-auto flex max-w-sm items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-400">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <span>
              <strong>{email}</strong> has been added to the waitlist!
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto flex max-w-sm gap-2"
          >
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-11 rounded-xl border-white/10 bg-white/5 pl-10 text-white placeholder:text-white/30 focus-visible:border-primary focus-visible:ring-primary/30"
              />
            </div>
            <Button type="submit" className="h-11 gap-1.5 rounded-xl px-5">
              Notify me
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        )}

        {/* Footer links */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-xs text-white/30">
          <Link href="/dashboard" className="transition-colors hover:text-white/60">
            Dashboard
          </Link>
          <span>·</span>
          <Link href="/pricing" className="transition-colors hover:text-white/60">
            Pricing
          </Link>
          <span>·</span>
          <Link href="/auth-variants" className="transition-colors hover:text-white/60">
            Auth Variants
          </Link>
        </div>
      </div>

      {/* Bottom credit */}
      <div className="absolute bottom-4 text-xs text-white/20">
        © 2026 Nexus Admin. All rights reserved.
      </div>
    </div>
  );
}

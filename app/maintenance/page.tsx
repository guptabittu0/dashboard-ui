"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Clock,
  Sparkles,
  Wrench,
} from "lucide-react";

export default function MaintenancePage() {
  const [timeLeft, setTimeLeft] = React.useState({
    hours: 2,
    minutes: 15,
    seconds: 30,
  });

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) return { hours: 0, minutes: 0, seconds: 0 };
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="gradient-mesh flex min-h-dvh flex-col items-center justify-center px-4">
      {/* Glow */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-warning/10 blur-[100px]" />

      <div className="animate-fade-in text-center space-y-6 max-w-md">
        {/* Icon */}
        <div className="relative mx-auto">
          <p className="text-[100px] font-black leading-none tracking-tighter text-white/5 select-none">
            &lt;/&gt;
          </p>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-warning/10 ring-1 ring-warning/20">
              <Wrench className="h-8 w-8 text-warning" />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-white">Under Maintenance</h1>
          <p className="text-sm text-white/50">
            We&apos;re performing scheduled maintenance to improve your experience.
            We&apos;ll be back shortly.
          </p>
        </div>

        {/* Countdown */}
        <div className="flex justify-center gap-4">
          {[
            { val: timeLeft.hours, label: "Hours" },
            { val: timeLeft.minutes, label: "Minutes" },
            { val: timeLeft.seconds, label: "Seconds" },
          ].map(({ val, label }) => (
            <div key={label} className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm">
                <span className="text-xl font-bold tabular-nums text-white">
                  {String(val).padStart(2, "0")}
                </span>
              </div>
              <span className="mt-1.5 text-[10px] font-medium uppercase tracking-widest text-white/30">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="mx-auto w-64">
          <div className="mb-1.5 flex items-center justify-between text-[11px] text-white/40">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" /> Estimated progress
            </span>
            <span>85%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-warning to-warning/60 transition-all duration-1000"
              style={{ width: "85%" }}
            />
          </div>
        </div>

        {/* Status updates */}
        <div className="mx-auto max-w-xs space-y-2 text-left">
          {[
            { text: "Database migration", done: true },
            { text: "Server updates", done: true },
            { text: "Cache rebuild", done: false },
            { text: "Health checks", done: false },
          ].map(({ text, done }) => (
            <div key={text} className="flex items-center gap-2.5 text-sm">
              <span
                className={`h-2 w-2 rounded-full ${
                  done ? "bg-emerald-400" : "animate-pulse bg-warning"
                }`}
              />
              <span className={done ? "text-white/50" : "text-white/70"}>
                {text}
              </span>
              {done && (
                <span className="ml-auto text-[10px] text-emerald-400">Done</span>
              )}
            </div>
          ))}
        </div>

        <Button asChild variant="outline" className="gap-1.5 border-white/10 bg-white/5 text-white hover:bg-white/10">
          <Link href="/">
            Check status page
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>

        <p className="text-xs text-white/25">
          Need help? Contact us at{" "}
          <a href="mailto:support@nexusapp.io" className="text-primary transition-colors hover:underline">
            support@nexusapp.io
          </a>
        </p>
      </div>
    </div>
  );
}

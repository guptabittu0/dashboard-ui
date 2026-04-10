"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Mail,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

export default function VerifyOtpPage() {
  const router = useRouter();
  const [otp, setOtp] = React.useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [timeLeft, setTimeLeft] = React.useState(60);
  const [canResend, setCanResend] = React.useState(false);
  const inputRefs = React.useRef<(HTMLInputElement | null)[]>([]);

  /* ── countdown ── */
  React.useEffect(() => {
    if (timeLeft <= 0) { setCanResend(true); return; }
    const t = setInterval(() => setTimeLeft((v) => v - 1), 1000);
    return () => clearInterval(t);
  }, [timeLeft]);

  /* ── auto-focus first input ── */
  React.useEffect(() => { inputRefs.current[0]?.focus(); }, []);

  /* ── handlers ── */
  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const next = [...otp];
    next[index] = value.slice(-1);
    setOtp(next);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0)
      inputRefs.current[index - 1]?.focus();
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const digits = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    const next = [...otp];
    digits.split("").forEach((d, i) => { next[i] = d; });
    setOtp(next);
    inputRefs.current[Math.min(digits.length, 5)]?.focus();
  };

  const handleVerify = async () => {
    if (otp.join("").length < 6) {
      toast.error("Enter all 6 digits");
      return;
    }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsLoading(false);
    setIsSuccess(true);
    toast.success("Email verified!");
    setTimeout(() => router.push("/dashboard"), 2000);
  };

  const handleResend = () => {
    setCanResend(false);
    setTimeLeft(60);
    setOtp(["", "", "", "", "", ""]);
    inputRefs.current[0]?.focus();
    toast.success("New code sent!", { description: "Check your inbox." });
  };

  /* ── success state ── */
  if (isSuccess) {
    return (
      <div className="glass-card rounded-3xl p-10 shadow-2xl text-center animate-scale-in">
        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-success/15 ring-8 ring-success/8">
          <CheckCircle2 className="h-10 w-10 text-success" />
        </div>
        <h1 className="text-xl font-bold text-white">Email Verified!</h1>
        <p className="mt-2 text-sm text-white/50">
          Redirecting you to the dashboard…
        </p>
        <div className="mt-5 flex justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-3xl p-8 shadow-2xl animate-slide-up">
      {/* Back */}
      <Link
        href="/login"
        className="mb-6 inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to login
      </Link>

      {/* Header */}
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15 ring-4 ring-primary/10">
          <Mail className="h-7 w-7 text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-white">Check your email</h1>
        <p className="mt-2 text-sm text-white/50">
          We sent a 6-digit code to{" "}
          <span className="font-medium text-white/80">john@example.com</span>
        </p>
      </div>

      {/* Digit inputs */}
      <div
        className="mb-6 flex justify-center gap-2.5"
        onPaste={handlePaste}
      >
        {otp.map((digit, i) => (
          <input
            key={i}
            ref={(el) => { inputRefs.current[i] = el; }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            aria-label={`OTP digit ${i + 1}`}
            className={`otp-input${digit ? " filled" : ""}`}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div className="mb-6 h-1 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${(otp.filter(Boolean).length / 6) * 100}%` }}
        />
      </div>

      {/* Verify */}
      <Button
        className="w-full gap-2"
        disabled={isLoading || otp.join("").length < 6}
        onClick={handleVerify}
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Verifying…
          </>
        ) : (
          <>
            <ShieldCheck className="h-4 w-4" />
            Verify Email
          </>
        )}
      </Button>

      {/* Resend */}
      <div className="mt-6 text-center">
        {canResend ? (
          <button
            onClick={handleResend}
            aria-label="Resend verification code"
            className="mx-auto flex items-center gap-1.5 text-sm text-primary transition-colors hover:text-primary/80"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Resend code
          </button>
        ) : (
          <p className="text-sm text-white/40">
            Resend in{" "}
            <span className="font-mono font-semibold text-white/70">
              0:{String(timeLeft).padStart(2, "0")}
            </span>
          </p>
        )}
      </div>

      <p className="mt-6 text-center text-xs text-white/30">
        Wrong address?{" "}
        <Link href="/register" className="text-primary transition-colors hover:underline">
          Try another email
        </Link>
      </p>
    </div>
  );
}

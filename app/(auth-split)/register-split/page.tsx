"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerStep1Schema, type RegisterStep1Values } from "@/lib/validators/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Sparkles,
  User,
  Star,
  TrendingUp,
  Shield,
  LayoutDashboard,
} from "lucide-react";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

const PERKS = [
  { icon: LayoutDashboard, text: "15+ pre-built dashboard pages" },
  { icon: TrendingUp,       text: "Real-time analytics & reporting" },
  { icon: Shield,           text: "Role-based access control" },
  { icon: CheckCircle2,     text: "Free forever — no credit card needed" },
];

const AVATARS = ["AC", "JK", "MR", "PL", "SD"];

export default function RegisterSplitPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterStep1Values>({
    resolver: zodResolver(registerStep1Schema),
    defaultValues: { firstName: "", lastName: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = async (data: RegisterStep1Values) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setIsLoading(false);
    toast.success("Account created!", { description: `Welcome, ${data.firstName}!` });
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-dvh flex-row-reverse">
      {/* ══════════════════════════════
          RIGHT — BRAND PANEL
         ══════════════════════════════ */}
      <div
        className="relative hidden overflow-hidden lg:flex lg:w-[48%] xl:w-1/2 flex-col justify-between p-10"
        style={{ background: "oklch(0.118 0.022 285)" }}
      >
        {/* Orbs */}
        <div className="pointer-events-none absolute inset-0">
          <div
            className="animate-float-2 absolute -right-20 -top-20 h-[400px] w-[400px] rounded-full opacity-[0.18]"
            style={{ background: "radial-gradient(circle, oklch(0.696 0.17 162) 0%, transparent 70%)" }}
          />
          <div
            className="animate-float-1 absolute -bottom-20 -left-10 h-[340px] w-[340px] rounded-full opacity-[0.14]"
            style={{ background: "radial-gradient(circle, oklch(0.627 0.265 293) 0%, transparent 70%)" }}
          />
          <div
            className="animate-float-3 absolute left-1/3 top-1/3 h-[240px] w-[240px] rounded-full opacity-[0.08]"
            style={{ background: "radial-gradient(circle, oklch(0.82 0.189 56) 0%, transparent 70%)" }}
          />
        </div>
        <div className="pointer-events-none absolute inset-0 grid-pattern" />

        {/* Logo */}
        <Link href="/" className="relative z-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/30">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white">Nexus</span>
        </Link>

        {/* Content */}
        <div className="relative z-10 space-y-8">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Free to get started · No credit card required
            </div>
            <h2 className="text-4xl font-bold leading-[1.15] text-white">
              Start building
              <br />
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-sky-400 bg-clip-text text-transparent">
                smarter dashboards
              </span>
              <br />
              today
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/50">
              Join thousands of teams who use Nexus to build better products
              faster. Everything you need, right out of the box.
            </p>
          </div>

          {/* Perks */}
          <div className="space-y-3">
            {PERKS.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/8 ring-1 ring-white/10">
                  <Icon className="h-3.5 w-3.5 text-emerald-400" />
                </div>
                <span className="text-sm text-white/70">{text}</span>
              </div>
            ))}
          </div>

          {/* Social proof */}
          <div className="rounded-2xl border border-white/8 bg-white/5 p-5 backdrop-blur-sm">
            {/* Avatars */}
            <div className="mb-3 flex -space-x-2">
              {AVATARS.map((initials, i) => (
                <div
                  key={initials}
                  className="flex h-8 w-8 items-center justify-center rounded-full ring-2 ring-[oklch(0.118_0.022_285)] text-[10px] font-bold text-white"
                  style={{
                    background: [
                      "oklch(0.627 0.265 293)",
                      "oklch(0.696 0.17 162)",
                      "oklch(0.82 0.189 56)",
                      "oklch(0.685 0.196 261)",
                      "oklch(0.712 0.22 17)",
                    ][i],
                  }}
                >
                  {initials}
                </div>
              ))}
            </div>
            <div className="mb-2 flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-sm leading-relaxed text-white/65">
              &ldquo;We went from zero to a fully functional admin dashboard in
              less than a day. Incredible.&rdquo;
            </p>
            <p className="mt-2 text-xs text-white/40">
              — Alex, Engineering Lead @ Orbit SaaS
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="relative z-10">
          <p className="text-xs text-white/30">
            Already have an account?{" "}
            <Link href="/login-split" className="text-primary transition-colors hover:underline">
              Sign in instead
            </Link>
          </p>
        </div>
      </div>

      {/* ══════════════════════════════
          LEFT — FORM PANEL
         ══════════════════════════════ */}
      <div className="flex flex-1 flex-col items-center justify-center bg-background px-6 py-12 sm:px-10">
        {/* Mobile logo */}
        <Link href="/" className="mb-8 flex items-center gap-2.5 lg:hidden">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="text-lg font-bold">Nexus</span>
        </Link>

        <div className="w-full max-w-[400px]">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold tracking-tight">Create your account</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Free forever · No credit card required
            </p>
          </div>

          {/* OAuth */}
          <div className="grid grid-cols-2 gap-3">
            <Button
              id="btn-google-reg-split"
              variant="outline"
              className="h-11 gap-2 rounded-xl"
              type="button"
            >
              <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Google
            </Button>
            <Button
              id="btn-github-reg-split"
              variant="outline"
              className="h-11 gap-2 rounded-xl"
              type="button"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </Button>
          </div>

          {/* Divider */}
          <div className="relative my-6 flex items-center">
            <div className="h-px flex-1 bg-border" />
            <span className="mx-4 text-xs text-muted-foreground">or sign up with email</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Name row */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="reg-first">First Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="reg-first"
                    type="text"
                    placeholder="John"
                    className="h-11 rounded-xl pl-10"
                    aria-invalid={!!errors.firstName}
                    {...register("firstName")}
                  />
                </div>
                {errors.firstName && (
                  <p className="text-xs text-destructive">{errors.firstName.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="reg-last">Last Name</Label>
                <Input
                  id="reg-last"
                  type="text"
                  placeholder="Doe"
                  className="h-11 rounded-xl"
                  aria-invalid={!!errors.lastName}
                  {...register("lastName")}
                />
                {errors.lastName && (
                  <p className="text-xs text-destructive">{errors.lastName.message}</p>
                )}
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <Label htmlFor="reg-email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="reg-email"
                  type="email"
                  placeholder="name@example.com"
                  className="h-11 rounded-xl pl-10"
                  aria-invalid={!!errors.email}
                  {...register("email")}
                />
              </div>
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <Label htmlFor="reg-password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="reg-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="At least 8 characters"
                  className="h-11 rounded-xl pl-10 pr-11"
                  aria-invalid={!!errors.password}
                  {...register("password")}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-destructive">{errors.password.message}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-1.5">
              <Label htmlFor="reg-confirm">Confirm Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="reg-confirm"
                  type={showPassword ? "text" : "password"}
                  placeholder="Repeat your password"
                  className="h-11 rounded-xl pl-10"
                  aria-invalid={!!errors.confirmPassword}
                  {...register("confirmPassword")}
                />
              </div>
              {errors.confirmPassword && (
                <p className="text-xs text-destructive">{errors.confirmPassword.message}</p>
              )}
            </div>

            {/* Submit */}
            <Button
              id="btn-create-account-split"
              type="submit"
              className="h-11 w-full gap-2 rounded-xl"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating account…
                </>
              ) : (
                <>
                  Create free account
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>

            <p className="text-center text-[11px] text-muted-foreground/60">
              By signing up you agree to our{" "}
              <Link href="#" className="underline hover:text-primary">Terms</Link>{" "}
              and{" "}
              <Link href="#" className="underline hover:text-primary">Privacy Policy</Link>.
            </p>
          </form>

          {/* Sign in link */}
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/login-split"
              className="font-semibold text-primary transition-colors hover:underline"
            >
              Sign in
            </Link>
          </p>

          {/* Variant switcher */}
          <p className="mt-3 text-center text-[11px] text-muted-foreground/50">
            Other designs:{" "}
            <Link href="/register" className="transition-colors hover:text-primary">
              Multi-step
            </Link>{" "}·{" "}
            <Link href="/login-minimal" className="transition-colors hover:text-primary">
              Minimal
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

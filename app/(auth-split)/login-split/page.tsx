"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormValues } from "@/lib/validators/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import {
  ArrowRight,
  BarChart3,
  Eye,
  EyeOff,
  Lock,
  Loader2,
  Mail,
  Sparkles,
  Star,
  Users,
  Zap,
} from "lucide-react";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

const FEATURES = [
  {
    icon: BarChart3,
    title: "Real-time Analytics",
    desc: "Monitor KPIs with live-updating charts and dashboards",
  },
  {
    icon: Users,
    title: "Team Management",
    desc: "Manage roles, permissions, and collaborate seamlessly",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    desc: "Sub-second loads with intelligent data caching",
  },
];

const STATS = [
  { value: "50K+", label: "Active users" },
  { value: "99.9%", label: "Uptime" },
  { value: "4.9★", label: "Avg rating" },
];

export default function LoginSplitPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<LoginFormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(loginSchema) as any,
    defaultValues: { email: "", password: "", rememberMe: false },
  });

  const rememberMe = watch("rememberMe");

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsLoading(false);
    toast.success("Welcome back!", { description: `Signed in as ${data.email}` });
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-dvh">
      {/* ══════════════════════════════
          LEFT — BRAND PANEL
         ══════════════════════════════ */}
      <div
        className="relative hidden overflow-hidden lg:flex lg:w-[52%] xl:w-1/2 flex-col justify-between p-10"
        style={{ background: "oklch(0.118 0.022 285)" }}
      >
        {/* Floating orbs */}
        <div className="pointer-events-none absolute inset-0">
          <div
            className="animate-float-1 absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full opacity-[0.18]"
            style={{ background: "radial-gradient(circle, oklch(0.627 0.265 293) 0%, transparent 70%)" }}
          />
          <div
            className="animate-float-2 absolute -bottom-16 -right-16 h-[360px] w-[360px] rounded-full opacity-[0.14]"
            style={{ background: "radial-gradient(circle, oklch(0.685 0.196 261) 0%, transparent 70%)" }}
          />
          <div
            className="animate-float-3 absolute left-1/2 top-1/2 h-[280px] w-[280px] rounded-full opacity-[0.09]"
            style={{ background: "radial-gradient(circle, oklch(0.712 0.22 17) 0%, transparent 70%)" }}
          />
        </div>

        {/* Grid overlay */}
        <div className="pointer-events-none absolute inset-0 grid-pattern" />

        {/* Decorative ring */}
        <div
          className="animate-spin-slow pointer-events-none absolute right-10 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full opacity-[0.07]"
          style={{
            border: "1px dashed oklch(0.627 0.265 293)",
            boxShadow: "inset 0 0 60px oklch(0.627 0.265 293 / 10%)",
          }}
        />

        {/* Logo */}
        <Link href="/" className="relative z-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/30">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white">Nexus</span>
        </Link>

        {/* Main copy */}
        <div className="relative z-10 space-y-8">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs text-primary">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              Trusted by 50,000+ teams worldwide
            </div>
            <h2 className="text-4xl font-bold leading-[1.15] text-white">
              The all-in-one
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
                admin platform
              </span>
              <br />
              for modern teams
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/50">
              Streamline operations with powerful dashboards, beautiful
              analytics, and seamless collaboration — all in one place.
            </p>
          </div>

          {/* Feature list */}
          <div className="space-y-3.5">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/8 ring-1 ring-white/10">
                  <Icon className="h-4 w-4 text-violet-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{title}</p>
                  <p className="text-xs text-white/40">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="rounded-2xl border border-white/8 bg-white/5 p-5 backdrop-blur-sm">
            <div className="mb-3 flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-sm italic leading-relaxed text-white/65">
              &ldquo;Nexus transformed how our team works. The analytics alone
              saved us 10+ hours every week — it&apos;s indispensable.&rdquo;
            </p>
            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 text-xs font-bold text-white">
                SC
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Sarah Chen</p>
                <p className="text-xs text-white/40">CTO at Dropship Inc.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats footer */}
        <div className="relative z-10 flex gap-8">
          {STATS.map(({ value, label }) => (
            <div key={label}>
              <p className="text-lg font-bold text-white">{value}</p>
              <p className="text-xs text-white/40">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════
          RIGHT — FORM PANEL
         ══════════════════════════════ */}
      <div className="flex flex-1 flex-col items-center justify-center bg-background px-6 py-12 sm:px-10">
        {/* Mobile logo */}
        <Link href="/" className="mb-8 flex items-center gap-2.5 lg:hidden">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="text-lg font-bold">Nexus</span>
        </Link>

        <div className="w-full max-w-[380px]">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Sign in to your account to continue
            </p>
          </div>

          {/* OAuth */}
          <div className="grid grid-cols-2 gap-3">
            <Button
              id="btn-google-split"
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
              id="btn-github-split"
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
            <span className="mx-4 text-xs text-muted-foreground">or email</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <div className="space-y-1.5">
              <Label htmlFor="split-email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="split-email"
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
              <div className="flex items-center justify-between">
                <Label htmlFor="split-password">Password</Label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-primary transition-colors hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="split-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="h-11 rounded-xl pl-10 pr-11"
                  aria-invalid={!!errors.password}
                  {...register("password")}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-destructive">{errors.password.message}</p>
              )}
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-2">
              <Checkbox
                id="split-remember"
                checked={rememberMe}
                onCheckedChange={(c) => setValue("rememberMe", !!c)}
              />
              <Label
                htmlFor="split-remember"
                className="cursor-pointer text-sm text-muted-foreground"
              >
                Remember me for 30 days
              </Label>
            </div>

            {/* Submit */}
            <Button
              id="btn-signin-split"
              type="submit"
              className="h-11 w-full gap-2 rounded-xl"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in…
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>

          {/* Register link */}
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              href="/register-split"
              className="font-semibold text-primary transition-colors hover:underline"
            >
              Create one free
            </Link>
          </p>

          {/* Variant switcher */}
          <p className="mt-3 text-center text-[11px] text-muted-foreground/50">
            Other designs:{" "}
            <Link href="/login" className="transition-colors hover:text-primary">
              Glassmorphism
            </Link>{" "}·{" "}
            <Link href="/login-minimal" className="transition-colors hover:text-primary">
              Minimal
            </Link>{" "}·{" "}
            <Link href="/verify-otp" className="transition-colors hover:text-primary">
              OTP / 2FA
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

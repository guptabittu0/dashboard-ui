"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  registerStep1Schema,
  registerStep2Schema,
  type RegisterStep1Values,
  type RegisterStep2Values,
} from "@/lib/validators/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { StepperWithLabels } from "@/components/ui/Stepper";
import { toast } from "sonner";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Loader2,
  Check,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Zap,
  Building2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  { title: "Account" },
  { title: "Plan" },
  { title: "Confirm" },
];

const plans = [
  {
    id: "free" as const,
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for trying out Nexus",
    icon: Sparkles,
    features: ["5 projects", "1GB storage", "Basic analytics", "Email support"],
  },
  {
    id: "pro" as const,
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "Best for growing teams",
    icon: Zap,
    popular: true,
    features: ["Unlimited projects", "50GB storage", "Advanced analytics", "Priority support", "Custom domains", "API access"],
  },
  {
    id: "enterprise" as const,
    name: "Enterprise",
    price: "$99",
    period: "/month",
    description: "For large organizations",
    icon: Building2,
    features: ["Everything in Pro", "500GB storage", "SSO & SAML", "24/7 phone support", "SLA guarantee", "Dedicated manager"],
  },
];

export default function RegisterPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = React.useState(0);
  const [showPassword, setShowPassword] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [selectedPlan, setSelectedPlan] = React.useState<"free" | "pro" | "enterprise">("pro");
  const [step1Data, setStep1Data] = React.useState<RegisterStep1Values | null>(null);

  // Step 1 form
  const step1Form = useForm<RegisterStep1Values>({
    resolver: zodResolver(registerStep1Schema),
    defaultValues: { firstName: "", lastName: "", email: "", password: "", confirmPassword: "" },
  });

  // Step 2 form
  const step2Form = useForm<RegisterStep2Values>({
    resolver: zodResolver(registerStep2Schema),
    defaultValues: { plan: "pro" },
  });

  const handleStep1Submit = (data: RegisterStep1Values) => {
    setStep1Data(data);
    setCurrentStep(1);
  };

  const handleStep2Submit = () => {
    step2Form.setValue("plan", selectedPlan);
    setCurrentStep(2);
  };

  const handleFinalSubmit = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsLoading(false);
    toast.success("Account created!", {
      description: "Welcome to Nexus. Redirecting to dashboard...",
    });
    router.push("/dashboard");
  };

  return (
    <div className="glass-card rounded-3xl p-8 shadow-2xl">
      {/* Header */}
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Create your account
        </h1>
        <p className="mt-2 text-sm text-white/60">
          Get started with Nexus in just a few steps
        </p>
      </div>

      {/* Stepper */}
      <div className="mb-8">
        <StepperWithLabels steps={steps} currentStep={currentStep} />
      </div>

      {/* Step 1: Account Details */}
      {currentStep === 0 && (
        <form onSubmit={step1Form.handleSubmit(handleStep1Submit)} className="space-y-4">
          {/* Google OAuth */}
          <Button
            variant="outline"
            className="w-full gap-2 border-white/10 bg-white/5 text-white hover:bg-white/10"
            type="button"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Continue with Google
          </Button>

          <div className="relative my-4">
            <Separator className="bg-white/10" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-transparent px-3 text-xs text-white/40">
              or
            </span>
          </div>

          {/* Name fields */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="firstName" className="text-white/80">First name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                <Input
                  id="firstName"
                  placeholder="John"
                  className="border-white/10 bg-white/5 pl-10 text-white placeholder:text-white/30 focus-visible:border-primary focus-visible:ring-primary/30"
                  aria-invalid={!!step1Form.formState.errors.firstName}
                  {...step1Form.register("firstName")}
                />
              </div>
              {step1Form.formState.errors.firstName && (
                <p className="text-xs text-red-400">{step1Form.formState.errors.firstName.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName" className="text-white/80">Last name</Label>
              <Input
                id="lastName"
                placeholder="Doe"
                className="border-white/10 bg-white/5 text-white placeholder:text-white/30 focus-visible:border-primary focus-visible:ring-primary/30"
                aria-invalid={!!step1Form.formState.errors.lastName}
                {...step1Form.register("lastName")}
              />
              {step1Form.formState.errors.lastName && (
                <p className="text-xs text-red-400">{step1Form.formState.errors.lastName.message}</p>
              )}
            </div>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="reg-email" className="text-white/80">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
              <Input
                id="reg-email"
                type="email"
                placeholder="name@example.com"
                className="border-white/10 bg-white/5 pl-10 text-white placeholder:text-white/30 focus-visible:border-primary focus-visible:ring-primary/30"
                aria-invalid={!!step1Form.formState.errors.email}
                {...step1Form.register("email")}
              />
            </div>
            {step1Form.formState.errors.email && (
              <p className="text-xs text-red-400">{step1Form.formState.errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label htmlFor="reg-password" className="text-white/80">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
              <Input
                id="reg-password"
                type={showPassword ? "text" : "password"}
                placeholder="Min 8 characters"
                className="border-white/10 bg-white/5 pl-10 pr-10 text-white placeholder:text-white/30 focus-visible:border-primary focus-visible:ring-primary/30"
                aria-invalid={!!step1Form.formState.errors.password}
                {...step1Form.register("password")}
              />
              <button
                type="button"
                aria-label="Toggle password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {step1Form.formState.errors.password && (
              <p className="text-xs text-red-400">{step1Form.formState.errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-white/80">Confirm password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Repeat your password"
                className="border-white/10 bg-white/5 pl-10 text-white placeholder:text-white/30 focus-visible:border-primary focus-visible:ring-primary/30"
                aria-invalid={!!step1Form.formState.errors.confirmPassword}
                {...step1Form.register("confirmPassword")}
              />
            </div>
            {step1Form.formState.errors.confirmPassword && (
              <p className="text-xs text-red-400">{step1Form.formState.errors.confirmPassword.message}</p>
            )}
          </div>

          <Button type="submit" className="w-full gap-1.5">
            Continue <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      )}

      {/* Step 2: Plan Selection */}
      {currentStep === 1 && (
        <div className="space-y-4">
          <div className="space-y-3">
            {plans.map((plan) => {
              const Icon = plan.icon;
              const isSelected = selectedPlan === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedPlan(plan.id)}
                  className={cn(
                    "relative w-full rounded-2xl border p-4 text-left transition-all",
                    isSelected
                      ? "border-primary bg-primary/10 ring-1 ring-primary/30"
                      : "border-white/10 bg-white/5 hover:border-white/20"
                  )}
                >
                  {plan.popular && (
                    <span className="absolute -top-2.5 right-4 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-semibold text-primary-foreground">
                      Popular
                    </span>
                  )}
                  <div className="flex items-start gap-3">
                    <div className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-xl",
                      isSelected ? "bg-primary/20 text-primary" : "bg-white/10 text-white/60"
                    )}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-baseline gap-2">
                        <span className="font-semibold text-white">{plan.name}</span>
                        <span className="text-lg font-bold text-white">{plan.price}</span>
                        <span className="text-xs text-white/40">{plan.period}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-white/50">{plan.description}</p>
                      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                        {plan.features.slice(0, 3).map((f) => (
                          <span key={f} className="flex items-center gap-1 text-[11px] text-white/50">
                            <Check className="h-3 w-3 text-primary" />
                            {f}
                          </span>
                        ))}
                        {plan.features.length > 3 && (
                          <span className="text-[11px] text-white/30">
                            +{plan.features.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                    {/* Radio indicator */}
                    <div className={cn(
                      "mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2",
                      isSelected ? "border-primary bg-primary" : "border-white/20"
                    )}>
                      {isSelected && <Check className="h-3 w-3 text-primary-foreground" />}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex gap-2 pt-2">
            <Button
              variant="outline"
              className="border-white/10 bg-white/5 text-white hover:bg-white/10"
              onClick={() => setCurrentStep(0)}
            >
              <ArrowLeft className="mr-1.5 h-4 w-4" />
              Back
            </Button>
            <Button className="flex-1 gap-1.5" onClick={handleStep2Submit}>
              Continue <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Confirmation */}
      {currentStep === 2 && step1Data && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-3">
            <h3 className="text-sm font-semibold text-white">Account Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-white/50">Name</span>
                <span className="text-white">{step1Data.firstName} {step1Data.lastName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Email</span>
                <span className="text-white">{step1Data.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Plan</span>
                <span className="font-medium text-primary capitalize">{selectedPlan}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Price</span>
                <span className="text-white">
                  {plans.find((p) => p.id === selectedPlan)?.price}
                  {selectedPlan !== "free" && "/month"}
                </span>
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-white/40">
            By creating an account, you agree to our{" "}
            <Link href="#" className="text-primary hover:underline">Terms of Service</Link>{" "}
            and{" "}
            <Link href="#" className="text-primary hover:underline">Privacy Policy</Link>.
          </p>

          <div className="flex gap-2">
            <Button
              variant="outline"
              className="border-white/10 bg-white/5 text-white hover:bg-white/10"
              onClick={() => setCurrentStep(1)}
            >
              <ArrowLeft className="mr-1.5 h-4 w-4" />
              Back
            </Button>
            <Button
              className="flex-1"
              onClick={handleFinalSubmit}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                "Create account"
              )}
            </Button>
          </div>
        </div>
      )}

      {/* Footer */}
      <p className="mt-6 text-center text-sm text-white/50">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-primary hover:text-primary/80 transition-colors">
          Sign in
        </Link>
      </p>
    </div>
  );
}

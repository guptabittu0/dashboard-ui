"use client";

import React from "react";
import { useTheme } from "next-themes";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { toast } from "sonner";
import {
  Palette,
  Copy,
  Download,
  RotateCcw,
  CheckCircle2,
  Sun,
  Moon,
  Sparkles,
  TrendingUp,
  Users,
  ShoppingCart,
  FileJson,
} from "lucide-react";
import {
  useThemeEditor,
  PRESETS,
  DEFAULT_THEME,
  exportCSS,
  exportJSON,
  type ThemeConfig,
} from "@/lib/hooks/use-theme-editor";

// ── Slider Row ──────────────────────────────────────────────────
function SliderRow({
  label,
  value,
  min,
  max,
  step,
  onChange,
  suffix = "",
  preview,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  suffix?: string;
  preview?: string;
}) {
  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-3">
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-muted-foreground">{label}</label>
          <span className="font-mono text-[11px] text-muted-foreground/60">
            {value.toFixed(step < 1 ? 3 : 0)}{suffix}
          </span>
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-muted accent-primary"
        />
      </div>
      {preview && (
        <div
          className="h-8 w-8 rounded-lg border border-border/60 shadow-sm"
          style={{ background: preview }}
        />
      )}
    </div>
  );
}

// ── Color Dot ───────────────────────────────────────────────────
function ColorDot({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="h-4 w-4 rounded-full border border-border/60 shadow-sm"
        style={{ background: color }}
      />
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

export default function ThemeEditorPage() {
  const { config, setConfig, updateConfig, applyTheme, resetTheme } = useThemeEditor();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  // Apply live as sliders move
  React.useEffect(() => {
    applyTheme(config, isDark);
  }, [config, isDark, applyTheme]);

  // Cleanup: reset when leaving the page
  React.useEffect(() => {
    return () => {
      // Remove inline overrides on unmount
      const root = document.documentElement;
      const vars = [
        "--primary", "--primary-foreground", "--ring",
        "--background", "--foreground",
        "--card", "--card-foreground",
        "--popover", "--popover-foreground",
        "--muted", "--muted-foreground",
        "--secondary", "--secondary-foreground",
        "--accent", "--accent-foreground",
        "--border", "--input",
        "--success", "--warning", "--info", "--destructive",
        "--sidebar", "--sidebar-foreground", "--sidebar-primary",
        "--sidebar-primary-foreground", "--sidebar-accent",
        "--sidebar-accent-foreground", "--sidebar-border", "--sidebar-ring",
        "--radius",
        "--chart-1", "--chart-2", "--chart-3", "--chart-4",
        "--chart-5", "--chart-6", "--chart-7", "--chart-8",
      ];
      for (const v of vars) root.style.removeProperty(v);
    };
  }, []);

  const handleCopyCSS = () => {
    navigator.clipboard.writeText(exportCSS(config));
    toast.success("CSS copied to clipboard!");
  };

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(exportJSON(config));
    toast.success("JSON copied to clipboard!");
  };

  const handleDownload = () => {
    const blob = new Blob([exportCSS(config)], { type: "text/css" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nexus-theme-${config.name.toLowerCase().replace(/\s/g, "-")}.css`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CSS file downloaded!");
  };

  const handleReset = () => {
    resetTheme();
    toast("Theme reset to default");
  };

  const handlePreset = (preset: ThemeConfig) => {
    setConfig({ ...preset });
    toast.success(`Applied "${preset.name}" theme`);
  };

  const primaryOklch = `oklch(${config.primaryLightness.toFixed(3)} ${config.primaryChroma.toFixed(3)} ${config.primaryHue.toFixed(0)})`;

  return (
    <PageWrapper>
      <SectionHeader
        title="Theme Editor"
        subtitle="Customize the design system with live preview"
        action={
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="gap-1 text-xs">
              {isDark ? <Moon className="h-3 w-3" /> : <Sun className="h-3 w-3" />}
              {isDark ? "Dark" : "Light"} mode
            </Badge>
          </div>
        }
      />

      {/* ── Presets ── */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-medium text-muted-foreground">Presets:</span>
        {PRESETS.map((preset) => (
          <button
            key={preset.name}
            onClick={() => handlePreset(preset)}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all hover:shadow-md ${
              config.name === preset.name
                ? "border-primary bg-primary/10 text-primary shadow-sm"
                : "border-border/60 bg-card text-muted-foreground hover:border-primary/40"
            }`}
          >
            <div
              className="h-3 w-3 rounded-full"
              style={{
                background: `oklch(0.6 ${preset.primaryChroma.toFixed(3)} ${preset.primaryHue})`,
              }}
            />
            {preset.name}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        {/* ── LEFT: Controls ── */}
        <div className="space-y-4">
          {/* Primary Color */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-sm">
                <Palette className="h-4 w-4 text-primary" />
                Primary Color
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <SliderRow
                label="Hue"
                value={config.primaryHue}
                min={0} max={360} step={1}
                onChange={(v) => updateConfig({ primaryHue: v, name: "Custom" })}
                suffix="°"
                preview={primaryOklch}
              />
              <SliderRow
                label="Chroma"
                value={config.primaryChroma}
                min={0} max={0.4} step={0.005}
                onChange={(v) => updateConfig({ primaryChroma: v, name: "Custom" })}
              />
              <SliderRow
                label="Lightness"
                value={config.primaryLightness}
                min={0.3} max={0.9} step={0.005}
                onChange={(v) => updateConfig({ primaryLightness: v, name: "Custom" })}
              />

              {/* Hue spectrum bar */}
              <div
                className="h-3 w-full rounded-full"
                style={{
                  background:
                    "linear-gradient(to right, oklch(0.65 0.25 0), oklch(0.65 0.25 60), oklch(0.65 0.25 120), oklch(0.65 0.25 180), oklch(0.65 0.25 240), oklch(0.65 0.25 300), oklch(0.65 0.25 360))",
                }}
              />
            </CardContent>
          </Card>

          {/* Radius */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Border Radius</CardTitle>
            </CardHeader>
            <CardContent>
              <SliderRow
                label="Radius"
                value={config.radius}
                min={0} max={1.5} step={0.025}
                onChange={(v) => updateConfig({ radius: v, name: "Custom" })}
                suffix="rem"
              />
              <div className="mt-3 flex gap-2">
                {[0, 0.25, 0.5, 0.625, 1.0, 1.5].map((r) => (
                  <button
                    key={r}
                    onClick={() => updateConfig({ radius: r, name: "Custom" })}
                    className={`h-8 w-8 border transition-all ${
                      config.radius === r ? "border-primary bg-primary/10" : "border-border/60 bg-muted/30"
                    }`}
                    style={{ borderRadius: `${r}rem` }}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Semantic Colors */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Semantic Colors</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {([
                { key: "successHue" as const, label: "Success", defaultChroma: 0.17 },
                { key: "warningHue" as const, label: "Warning", defaultChroma: 0.19 },
                { key: "infoHue" as const, label: "Info", defaultChroma: 0.20 },
                { key: "destructiveHue" as const, label: "Destructive", defaultChroma: 0.22 },
              ] as const).map(({ key, label, defaultChroma }) => (
                <SliderRow
                  key={key}
                  label={label}
                  value={config[key]}
                  min={0} max={360} step={1}
                  onChange={(v) => updateConfig({ [key]: v, name: "Custom" })}
                  suffix="°"
                  preview={`oklch(0.65 ${defaultChroma} ${config[key]})`}
                />
              ))}
            </CardContent>
          </Card>

          {/* Chart Palette */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Chart Palette (8 colors)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex gap-1.5">
                {config.chartHues.map((h, i) => (
                  <div
                    key={i}
                    className="h-6 flex-1 rounded"
                    style={{ background: `oklch(0.65 0.2 ${h})` }}
                  />
                ))}
              </div>
              {config.chartHues.map((h, i) => (
                <SliderRow
                  key={i}
                  label={`Chart ${i + 1}`}
                  value={h}
                  min={0} max={360} step={1}
                  onChange={(v) => {
                    const newHues = [...config.chartHues];
                    newHues[i] = v;
                    updateConfig({ chartHues: newHues, name: "Custom" });
                  }}
                  suffix="°"
                />
              ))}
            </CardContent>
          </Card>
        </div>

        {/* ── RIGHT: Live Preview ── */}
        <div className="space-y-4">
          {/* Mini stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Revenue", value: "$48.2K", icon: TrendingUp, change: "+12.5%" },
              { label: "Users", value: "3,621", icon: Users, change: "+8.2%" },
              { label: "Orders", value: "198", icon: ShoppingCart, change: "+5.1%" },
            ].map(({ label, value, icon: Icon, change }) => (
              <Card key={label}>
                <CardContent className="pt-4">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-[10px] text-success">{change}</Badge>
                  </div>
                  <p className="text-lg font-bold">{value}</p>
                  <p className="text-[11px] text-muted-foreground">{label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Buttons */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Buttons</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Button size="sm">Primary</Button>
              <Button size="sm" variant="secondary">Secondary</Button>
              <Button size="sm" variant="outline">Outline</Button>
              <Button size="sm" variant="ghost">Ghost</Button>
              <Button size="sm" variant="destructive">Destructive</Button>
            </CardContent>
          </Card>

          {/* Status Badges */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Status Badges</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <StatusBadge variant="active" />
              <StatusBadge variant="pending" />
              <StatusBadge variant="processing" />
              <StatusBadge variant="failed" />
              <StatusBadge variant="inactive" />
              <StatusBadge variant="success" />
              <StatusBadge variant="warning" />
              <StatusBadge variant="info" />
            </CardContent>
          </Card>

          {/* Inputs */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Inputs & Cards</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Input placeholder="Search anything..." />
              <div className="flex gap-2">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="destructive">Destructive</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Color swatches */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Active Color Palette</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <ColorDot color="var(--primary)" label="Primary" />
                <ColorDot color="var(--background)" label="Background" />
                <ColorDot color="var(--card)" label="Card" />
                <ColorDot color="var(--muted)" label="Muted" />
                <ColorDot color="var(--success)" label="Success" />
                <ColorDot color="var(--warning)" label="Warning" />
                <ColorDot color="var(--info)" label="Info" />
                <ColorDot color="var(--destructive)" label="Destructive" />
              </div>
              <Separator />
              <div className="flex gap-1">
                {config.chartHues.map((h, i) => (
                  <div
                    key={i}
                    className="h-5 flex-1 rounded-sm"
                    style={{ background: `var(--chart-${i + 1})` }}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* ── Actions Bar ── */}
      <div className="sticky bottom-4 z-40 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/60 bg-card/95 p-4 shadow-xl backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <Sparkles className="h-4 w-4 text-primary" />
          <div>
            <p className="text-sm font-semibold">
              {config.name === "Custom" ? "Custom Theme" : `"${config.name}" Theme`}
            </p>
            <p className="text-[11px] text-muted-foreground">
              Primary: {config.primaryHue}° · Radius: {config.radius}rem
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleReset} className="gap-1.5">
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </Button>
          <Button variant="outline" size="sm" onClick={handleCopyJSON} className="gap-1.5">
            <FileJson className="h-3.5 w-3.5" />
            JSON
          </Button>
          <Button variant="outline" size="sm" onClick={handleCopyCSS} className="gap-1.5">
            <Copy className="h-3.5 w-3.5" />
            CSS
          </Button>
          <Button size="sm" onClick={handleDownload} className="gap-1.5">
            <Download className="h-3.5 w-3.5" />
            Download
          </Button>
        </div>
      </div>
    </PageWrapper>
  );
}

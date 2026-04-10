import { useCallback, useState } from "react";

// ── Theme Config ────────────────────────────────────────────────
export interface ThemeConfig {
  name: string;
  primaryHue: number;
  primaryChroma: number;
  primaryLightness: number;
  radius: number;
  successHue: number;
  warningHue: number;
  infoHue: number;
  destructiveHue: number;
  chartHues: number[];
}

// ── Preset Themes ───────────────────────────────────────────────
export const PRESETS: ThemeConfig[] = [
  {
    name: "Violet",
    primaryHue: 293,
    primaryChroma: 0.265,
    primaryLightness: 0.627,
    radius: 0.625,
    successHue: 162,
    warningHue: 56,
    infoHue: 260,
    destructiveHue: 22,
    chartHues: [293, 162, 56, 260, 17, 217, 48, 278],
  },
  {
    name: "Ocean Blue",
    primaryHue: 235,
    primaryChroma: 0.22,
    primaryLightness: 0.60,
    radius: 0.625,
    successHue: 162,
    warningHue: 56,
    infoHue: 210,
    destructiveHue: 22,
    chartHues: [235, 162, 56, 210, 17, 190, 48, 255],
  },
  {
    name: "Emerald",
    primaryHue: 160,
    primaryChroma: 0.20,
    primaryLightness: 0.60,
    radius: 0.625,
    successHue: 145,
    warningHue: 56,
    infoHue: 210,
    destructiveHue: 22,
    chartHues: [160, 200, 56, 260, 17, 120, 48, 280],
  },
  {
    name: "Rose",
    primaryHue: 350,
    primaryChroma: 0.24,
    primaryLightness: 0.62,
    radius: 0.625,
    successHue: 162,
    warningHue: 56,
    infoHue: 260,
    destructiveHue: 15,
    chartHues: [350, 162, 56, 260, 290, 210, 48, 320],
  },
  {
    name: "Amber",
    primaryHue: 56,
    primaryChroma: 0.19,
    primaryLightness: 0.70,
    radius: 0.625,
    successHue: 162,
    warningHue: 40,
    infoHue: 210,
    destructiveHue: 22,
    chartHues: [56, 162, 293, 210, 17, 120, 350, 280],
  },
  {
    name: "Slate Mono",
    primaryHue: 285,
    primaryChroma: 0.008,
    primaryLightness: 0.55,
    radius: 0.5,
    successHue: 162,
    warningHue: 56,
    infoHue: 260,
    destructiveHue: 22,
    chartHues: [285, 162, 56, 260, 17, 210, 48, 330],
  },
];

export const DEFAULT_THEME = PRESETS[0];

// ── OKLCH Helpers ───────────────────────────────────────────────
function oklch(l: number, c: number, h: number): string {
  return `oklch(${l.toFixed(3)} ${c.toFixed(3)} ${h.toFixed(1)})`;
}

// ── CSS Variable Mapping ────────────────────────────────────────
function configToCSSVars(config: ThemeConfig, isDark: boolean): Record<string, string> {
  const { primaryHue: h, primaryChroma: c, primaryLightness: pl } = config;

  // Adjust lightness for light vs dark mode
  const lightPrimary = isDark ? pl : pl - 0.1;
  const bgL = isDark ? 0.141 : 0.985;
  const cardL = isDark ? 0.192 : 1.0;
  const mutedL = isDark ? 0.274 : 0.967;
  const borderL = isDark ? 1.0 : 0.92;
  const borderAlpha = isDark ? "10%" : "100%";
  const fgL = isDark ? 0.985 : 0.145;

  const vars: Record<string, string> = {
    // Primary
    "--primary": oklch(lightPrimary, c, h),
    "--primary-foreground": oklch(fgL > 0.5 ? 0.985 : 0.145, 0, 0),
    "--ring": oklch(lightPrimary, c, h),

    // Background / Card / Popover
    "--background": oklch(bgL, 0.005, h),
    "--foreground": oklch(fgL, 0, 0),
    "--card": oklch(cardL, isDark ? 0.006 : 0, h),
    "--card-foreground": oklch(fgL, 0, 0),
    "--popover": oklch(isDark ? 0.21 : 1.0, isDark ? 0.006 : 0, h),
    "--popover-foreground": oklch(fgL, 0, 0),

    // Muted / Secondary / Accent
    "--muted": oklch(mutedL, isDark ? 0.006 : 0.001, h),
    "--muted-foreground": oklch(isDark ? 0.705 : 0.552, 0.016, h),
    "--secondary": oklch(mutedL, isDark ? 0.006 : 0.001, h),
    "--secondary-foreground": oklch(fgL, isDark ? 0 : 0.006, h),
    "--accent": oklch(mutedL, isDark ? 0.006 : 0.001, h),
    "--accent-foreground": oklch(fgL, isDark ? 0 : 0.006, h),

    // Border
    "--border": isDark ? `oklch(${borderL} 0 0 / ${borderAlpha})` : oklch(borderL, 0.004, h),
    "--input": isDark ? `oklch(1 0 0 / 12%)` : oklch(borderL, 0.004, h),

    // Semantic
    "--success": oklch(isDark ? 0.696 : 0.648, isDark ? 0.17 : 0.15, config.successHue),
    "--warning": oklch(isDark ? 0.82 : 0.75, 0.189, config.warningHue),
    "--info": oklch(isDark ? 0.685 : 0.623, isDark ? 0.196 : 0.214, config.infoHue),
    "--destructive": oklch(isDark ? 0.704 : 0.577, isDark ? 0.191 : 0.245, config.destructiveHue),

    // Sidebar
    "--sidebar": oklch(isDark ? 0.17 : 0.985, 0.005, h),
    "--sidebar-foreground": oklch(isDark ? 0.705 : 0.395, 0.014, h),
    "--sidebar-primary": oklch(lightPrimary, c, h),
    "--sidebar-primary-foreground": oklch(0.985, 0, 0),
    "--sidebar-accent": oklch(isDark ? 0.274 : 0.95, isDark ? 0.006 : 0.01, h),
    "--sidebar-accent-foreground": oklch(isDark ? 0.985 : 0.37, isDark ? 0 : 0.013, h),
    "--sidebar-border": isDark ? "oklch(1 0 0 / 8%)" : oklch(0.92, 0.004, h),
    "--sidebar-ring": oklch(lightPrimary, c, h),

    // Radius
    "--radius": `${config.radius}rem`,
  };

  // Chart palette
  config.chartHues.forEach((ch, i) => {
    const cl = isDark ? 0.65 + (i % 3) * 0.04 : 0.55 + (i % 3) * 0.06;
    const cc = 0.18 + (i % 4) * 0.02;
    vars[`--chart-${i + 1}`] = oklch(cl, cc, ch);
  });

  return vars;
}

// ── Generate exportable CSS ─────────────────────────────────────
export function exportCSS(config: ThemeConfig): string {
  const lightVars = configToCSSVars(config, false);
  const darkVars = configToCSSVars(config, true);

  let css = `/* Theme: ${config.name} — Generated by Nexus Theme Editor */\n\n`;
  css += `:root {\n`;
  for (const [k, v] of Object.entries(lightVars)) {
    css += `  ${k}: ${v};\n`;
  }
  css += `}\n\n.dark {\n`;
  for (const [k, v] of Object.entries(darkVars)) {
    css += `  ${k}: ${v};\n`;
  }
  css += `}\n`;
  return css;
}

export function exportJSON(config: ThemeConfig): string {
  return JSON.stringify(config, null, 2);
}

// ── Hook ────────────────────────────────────────────────────────
export function useThemeEditor() {
  const [config, setConfig] = useState<ThemeConfig>({ ...DEFAULT_THEME });

  const applyTheme = useCallback((cfg: ThemeConfig, isDark: boolean) => {
    const vars = configToCSSVars(cfg, isDark);
    const root = document.documentElement;
    for (const [key, value] of Object.entries(vars)) {
      root.style.setProperty(key, value);
    }
  }, []);

  const resetTheme = useCallback(() => {
    const root = document.documentElement;
    // Remove all inline overrides
    const varsToRemove = [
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
    for (const v of varsToRemove) {
      root.style.removeProperty(v);
    }
    setConfig({ ...DEFAULT_THEME });
  }, []);

  const updateConfig = useCallback((partial: Partial<ThemeConfig>) => {
    setConfig((prev) => ({ ...prev, ...partial }));
  }, []);

  return { config, setConfig, updateConfig, applyTheme, resetTheme };
}

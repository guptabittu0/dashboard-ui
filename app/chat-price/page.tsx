"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Upload,
  FileText,
  DollarSign,
  Hash,
  ArrowRight,
  RotateCcw,
  Sparkles,
  User,
  Bot,
  ChevronDown,
  ChevronUp,
  Info,
  Clipboard,
  CheckCircle2,
} from "lucide-react";

// ── Pricing (April 2025) ─────────────────────────────────────────
const MODELS = {
  "claude-sonnet-4-6": {
    label: "Claude Sonnet 4.6",
    inputPer1M: 3.0,
    outputPer1M: 15.0,
    color: "text-sky-400",
    gradientFrom: "from-sky-500/20",
    ring: "ring-sky-500/30",
    badge: "Fast · Balanced",
  },
  "claude-opus-4-6": {
    label: "Claude Opus 4.6",
    inputPer1M: 15.0,
    outputPer1M: 75.0,
    color: "text-violet-400",
    gradientFrom: "from-violet-500/20",
    ring: "ring-violet-500/30",
    badge: "Most Capable",
  },
} as const;

type ModelKey = keyof typeof MODELS;

// ── Token estimation (~4 chars = 1 token) ───────────────────────
function approxTokens(text: string): number {
  return Math.ceil(text.length / 4);
}

interface Turn {
  role: "human" | "assistant";
  content: string;
  tokens: number;
  /** summarised line count for tool calls etc */
  hasActions?: boolean;
}

interface ParsedChat {
  turns: Turn[];
  totalHumanTokens: number;
  totalAssistantTokens: number;
  totalInputTokens: number;
  totalOutputTokens: number;
  charCount: number;
  detectedFormat: string;
}

// ── Parser ───────────────────────────────────────────────────────
// Handles the Antigravity / Gemini chat export format:
//   ### User Input\n\n<content>
//   ### Planner Response\n\n<content>
// Also handles classic Human:/Assistant: format as fallback.
function parseChat(raw: string): ParsedChat {
  const turns: Turn[] = [];
  let detectedFormat = "unknown";

  // ── Format 1: Antigravity / Gemini export ──
  // Sections separated by "### User Input" or "### Planner Response"
  const antigravityPattern = /### (User Input|Planner Response)\s*\n/g;
  const antigravityMatches = [...raw.matchAll(antigravityPattern)];

  if (antigravityMatches.length > 0) {
    detectedFormat = "Antigravity / Gemini Export";
    for (let i = 0; i < antigravityMatches.length; i++) {
      const match = antigravityMatches[i];
      const nextMatch = antigravityMatches[i + 1];
      const role = match[1] === "User Input" ? "human" : "assistant";
      const start = (match.index ?? 0) + match[0].length;
      const end = nextMatch ? (nextMatch.index ?? raw.length) : raw.length;
      const raw_content = raw.slice(start, end).trim();

      // Strip action lines like *Viewed ...*, *Edited ...*, *User accepted ...*
      const content = raw_content
        .split("\n")
        .filter((line) => !line.match(/^\*(?:Viewed|Listed|Edited|Grep|User accepted|Ran command)/i))
        .join("\n")
        .trim();

      // Check if there were action lines (tool calls stripped)
      const hasActions = raw_content !== content;

      if (content) {
        turns.push({ role, content, tokens: approxTokens(content), hasActions });
      }
    }
  }

  // ── Format 2: Classic Claude export ──
  // Human: ... \n\n Assistant: ...
  if (turns.length === 0) {
    detectedFormat = "Classic Claude Export";
    const lines = raw.split("\n");
    let currentRole: "human" | "assistant" | null = null;
    let currentContent: string[] = [];

    const flush = () => {
      if (currentRole && currentContent.join("").trim()) {
        const content = currentContent.join("\n").trim();
        turns.push({ role: currentRole, content, tokens: approxTokens(content) });
      }
      currentContent = [];
    };

    for (const line of lines) {
      if (line.match(/^(\*\*)?Human(\*\*)?:?\s*/i)) {
        flush();
        currentRole = "human";
        currentContent.push(line.replace(/^(\*\*)?Human(\*\*)?:?\s*/i, ""));
      } else if (line.match(/^(\*\*)?Assistant(\*\*)?:?\s*/i)) {
        flush();
        currentRole = "assistant";
        currentContent.push(line.replace(/^(\*\*)?Assistant(\*\*)?:?\s*/i, ""));
      } else if (currentRole) {
        currentContent.push(line);
      }
    }
    flush();
  }

  // ── Format 3: Fallback — split on separators ──
  if (turns.length === 0) {
    detectedFormat = "Plain text (alternating)";
    const parts = raw.split(/\n---+\n|\n\n\n+/).filter(Boolean);
    parts.forEach((part, i) => {
      const role = i % 2 === 0 ? "human" : "assistant";
      const content = part.trim();
      if (content) turns.push({ role, content, tokens: approxTokens(content) });
    });
  }

  // ── Calculate billing-accurate tokens ───────────────────────
  // Each API call sends the FULL prior conversation as input context.
  let cumulativeContext = 0;
  let totalInputTokens = 0;
  let totalOutputTokens = 0;

  for (const turn of turns) {
    if (turn.role === "human") {
      cumulativeContext += turn.tokens;
    } else {
      totalInputTokens += cumulativeContext; // model receives all prior text
      totalOutputTokens += turn.tokens;
      cumulativeContext += turn.tokens; // response becomes context for next turn
    }
  }

  const totalHumanTokens = turns
    .filter((t) => t.role === "human")
    .reduce((s, t) => s + t.tokens, 0);
  const totalAssistantTokens = turns
    .filter((t) => t.role === "assistant")
    .reduce((s, t) => s + t.tokens, 0);

  return {
    turns,
    totalHumanTokens,
    totalAssistantTokens,
    totalInputTokens,
    totalOutputTokens,
    charCount: raw.length,
    detectedFormat,
  };
}

function calcCost(parsed: ParsedChat, model: ModelKey) {
  const m = MODELS[model];
  const inputCost = (parsed.totalInputTokens / 1_000_000) * m.inputPer1M;
  const outputCost = (parsed.totalOutputTokens / 1_000_000) * m.outputPer1M;
  return { inputCost, outputCost, total: inputCost + outputCost };
}

function fmtUSD(n: number): string {
  if (n === 0) return "$0.0000";
  if (n < 0.0001) return "< $0.0001";
  return `$${n.toFixed(4)}`;
}
function fmtTokens(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return n.toString();
}
function costLabel(n: number): string {
  if (n < 0.001) return "Essentially free 🎉";
  if (n < 0.05) return "Very affordable";
  if (n < 0.50) return "Reasonable cost";
  if (n < 2.0) return "Moderate usage";
  return "Significant usage";
}

export default function ChatPricePage() {
  const [raw, setRaw] = React.useState("");
  const [parsed, setParsed] = React.useState<ParsedChat | null>(null);
  const [dragging, setDragging] = React.useState(false);
  const [showTurns, setShowTurns] = React.useState(false);
  const [activeModel, setActiveModel] = React.useState<ModelKey>("claude-sonnet-4-6");
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      setRaw(content);
      setParsed(parseChat(content));
    };
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleReset = () => {
    setRaw("");
    setParsed(null);
    setShowTurns(false);
  };

  const costs = parsed
    ? {
        "claude-sonnet-4-6": calcCost(parsed, "claude-sonnet-4-6"),
        "claude-opus-4-6": calcCost(parsed, "claude-opus-4-6"),
      }
    : null;

  const activeCost = costs?.[activeModel];
  const activeModelMeta = MODELS[activeModel];

  return (
    <div className="min-h-dvh bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary shadow-md shadow-primary/25">
              <DollarSign className="h-4 w-4 text-white" />
            </div>
            <div>
              <span className="font-semibold">Claude Chat Cost Calculator</span>
              <span className="ml-2 text-xs text-muted-foreground">Sonnet 4.6 · Opus 4.6</span>
            </div>
          </div>
          {parsed && (
            <Button variant="ghost" size="sm" onClick={handleReset} className="gap-1.5">
              <RotateCcw className="h-3.5 w-3.5" />
              New file
            </Button>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-8 px-6 py-10">
        {!parsed ? (
          <>
            {/* Hero */}
            <div className="space-y-3 text-center">
              <Badge variant="outline" className="gap-1.5 rounded-full border-primary/30 bg-primary/10 px-3 py-1 text-primary">
                <Sparkles className="h-3 w-3" />
                Paste or drop your exported chat
              </Badge>
              <h1 className="text-3xl font-bold tracking-tight">
                How much did your Claude conversation cost?
              </h1>
              <p className="mx-auto max-w-lg text-sm text-muted-foreground">
                Export your chat as <code className="rounded bg-muted px-1 py-0.5 text-xs font-mono">.md</code> and
                drop it here. Supports <strong>Antigravity / Gemini</strong> exports (
                <code className="text-xs font-mono">### User Input / ### Planner Response</code>)
                and classic <strong>Claude</strong> exports (
                <code className="text-xs font-mono">Human: / Assistant:</code>).
              </p>
            </div>

            {/* Drop zone */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`flex cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed p-14 transition-all ${
                dragging
                  ? "border-primary bg-primary/10"
                  : "border-border/60 bg-muted/20 hover:border-primary/50 hover:bg-primary/5"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".md,.txt,.text"
                className="hidden"
                onChange={(e) => { if (e.target.files?.[0]) handleFile(e.target.files[0]); }}
              />
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border/60 bg-card shadow-sm">
                <Upload className={`h-7 w-7 ${dragging ? "text-primary" : "text-muted-foreground"}`} />
              </div>
              <div className="text-center">
                <p className="font-semibold">{dragging ? "Drop to upload" : "Drop your chat export here"}</p>
                <p className="mt-1 text-sm text-muted-foreground">or click to browse · .md and .txt</p>
              </div>
            </div>

            {/* OR paste */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border/60" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-background px-3 text-xs text-muted-foreground">or paste content below</span>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border/60 bg-card">
              <div className="flex items-center justify-between border-b border-border/60 px-4 py-2.5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clipboard className="h-3.5 w-3.5" />
                  Paste chat content
                </div>
                <Button
                  size="sm"
                  disabled={!raw.trim()}
                  onClick={() => setParsed(parseChat(raw))}
                  className="h-7 gap-1 text-xs"
                >
                  Calculate <ArrowRight className="h-3 w-3" />
                </Button>
              </div>
              <textarea
                value={raw}
                onChange={(e) => setRaw(e.target.value)}
                placeholder={"### User Input\n\nadd some login / signup auth variants\n\n### Planner Response\n\nLet me first check the existing project structure...\n\n// or classic format:\n// Human: Hello Claude!\n// Assistant: Hello! How can I help?"}
                className="w-full resize-none bg-transparent p-4 font-mono text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none"
                rows={12}
              />
            </div>

            {/* Pricing cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              {(Object.entries(MODELS) as [ModelKey, typeof MODELS[ModelKey]][]).map(([key, m]) => (
                <div key={key} className="rounded-xl border border-border/60 bg-card p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <div className={`h-2 w-2 rounded-full ${key === "claude-sonnet-4-6" ? "bg-sky-400" : "bg-violet-400"}`} />
                    <span className="font-semibold text-sm">{m.label}</span>
                    <Badge variant="secondary" className="text-[10px]">{m.badge}</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-xs text-muted-foreground">Input tokens</p>
                      <p className="font-bold">${m.inputPer1M}<span className="text-xs font-normal text-muted-foreground"> /1M</span></p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Output tokens</p>
                      <p className="font-bold">${m.outputPer1M}<span className="text-xs font-normal text-muted-foreground"> /1M</span></p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Detected format badge */}
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span className="text-sm text-muted-foreground">
                Detected format: <strong className="text-foreground">{parsed.detectedFormat}</strong>
              </span>
              <span className="text-muted-foreground/40">·</span>
              <span className="text-sm text-muted-foreground">
                {parsed.turns.length} turns · {parsed.charCount.toLocaleString()} chars
              </span>
            </div>

            {/* Model tabs */}
            <Tabs value={activeModel} onValueChange={(v) => setActiveModel(v as ModelKey)}>
              <TabsList className="w-full rounded-xl">
                {(Object.entries(MODELS) as [ModelKey, typeof MODELS[ModelKey]][]).map(([key, m]) => (
                  <TabsTrigger key={key} value={key} className="flex-1 rounded-lg">{m.label}</TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            {/* Big cost hero */}
            {activeCost && (
              <div
                className={`relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-b ${activeModelMeta.gradientFrom} to-transparent p-10 text-center ring-1 ${activeModelMeta.ring}`}
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {activeModelMeta.label} — Estimated Total Cost
                </p>
                <p className={`mt-4 text-7xl font-black tracking-tight ${activeModelMeta.color}`}>
                  {fmtUSD(activeCost.total)}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{costLabel(activeCost.total)}</p>

                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-border/40 pt-6">
                  <div>
                    <p className="text-xs text-muted-foreground">Input cost</p>
                    <p className="font-bold">{fmtUSD(activeCost.inputCost)}</p>
                    <p className="text-[11px] text-muted-foreground">{fmtTokens(parsed.totalInputTokens)} tokens</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Output cost</p>
                    <p className="font-bold">{fmtUSD(activeCost.outputCost)}</p>
                    <p className="text-[11px] text-muted-foreground">{fmtTokens(parsed.totalOutputTokens)} tokens</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Total tokens</p>
                    <p className="font-bold">{fmtTokens(parsed.totalInputTokens + parsed.totalOutputTokens)}</p>
                    <p className="text-[11px] text-muted-foreground">billed</p>
                  </div>
                </div>
              </div>
            )}

            {/* Side-by-side compare */}
            <div className="grid gap-4 sm:grid-cols-2">
              {costs && (Object.entries(MODELS) as [ModelKey, typeof MODELS[ModelKey]][]).map(([key, m]) => {
                const cost = costs[key];
                return (
                  <div key={key} className={`rounded-xl border bg-card p-5 transition-all ${activeModel === key ? `border-border ring-1 ${m.ring}` : "border-border/60"}`}>
                    <div className="mb-4 flex items-center gap-2">
                      <div className={`h-2 w-2 rounded-full ${key === "claude-sonnet-4-6" ? "bg-sky-400" : "bg-violet-400"}`} />
                      <span className="font-semibold text-sm">{m.label}</span>
                    </div>
                    <table className="w-full text-sm">
                      <tbody className="divide-y divide-border/40">
                        {[
                          { label: "Input", value: fmtUSD(cost.inputCost), tokens: fmtTokens(parsed.totalInputTokens) },
                          { label: "Output", value: fmtUSD(cost.outputCost), tokens: fmtTokens(parsed.totalOutputTokens) },
                          { label: "Total", value: fmtUSD(cost.total), bold: true },
                        ].map(({ label, value, tokens, bold }) => (
                          <tr key={label} className="py-2">
                            <td className={`py-2 ${bold ? "font-semibold" : "text-muted-foreground"}`}>{label}</td>
                            <td className={`py-2 text-right ${bold ? "font-bold" : ""}`}>{value}</td>
                            {tokens && <td className="py-2 pl-3 text-right text-[11px] text-muted-foreground">{tokens} tok</td>}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </div>

            {/* Token breakdown */}
            <div className="space-y-4 rounded-xl border border-border/60 bg-card p-5">
              <h2 className="flex items-center gap-2 font-semibold">
                <Hash className="h-4 w-4 text-muted-foreground" />
                Token breakdown
              </h2>
              <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                {[
                  { label: "Your messages", value: fmtTokens(parsed.totalHumanTokens), icon: User, color: "text-sky-400" },
                  { label: "AI responses", value: fmtTokens(parsed.totalAssistantTokens), icon: Bot, color: "text-violet-400" },
                  { label: "Billed input", value: fmtTokens(parsed.totalInputTokens), icon: ArrowRight, color: "text-amber-400" },
                  { label: "Billed output", value: fmtTokens(parsed.totalOutputTokens), icon: ArrowRight, color: "text-emerald-400" },
                ].map(({ label, value, icon: Icon, color }) => (
                  <div key={label} className="rounded-lg bg-muted/30 p-3">
                    <Icon className={`mb-1.5 h-4 w-4 ${color}`} />
                    <p className="text-xl font-bold">{value}</p>
                    <p className="text-[11px] text-muted-foreground">{label}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-start gap-2 rounded-lg bg-muted/30 p-3 text-xs text-muted-foreground">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <p>
                  <strong>Billed input</strong> is larger than your raw messages because every API call re-sends
                  the full conversation history as context. Token count is approximated at ~4 characters per token.
                  Actual costs may vary slightly based on exact tokenization.
                </p>
              </div>
            </div>

            {/* Chat stats */}
            <div className="rounded-xl border border-border/60 bg-card p-5">
              <h2 className="mb-4 flex items-center gap-2 font-semibold">
                <FileText className="h-4 w-4 text-muted-foreground" />
                Chat stats
              </h2>
              <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
                {[
                  { label: "Total turns", value: parsed.turns.length },
                  { label: "Your turns", value: parsed.turns.filter((t) => t.role === "human").length },
                  { label: "AI turns", value: parsed.turns.filter((t) => t.role === "assistant").length },
                  { label: "Characters", value: parsed.charCount.toLocaleString() },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <p className="text-2xl font-bold">{value}</p>
                    <p className="text-xs text-muted-foreground">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Turn-by-turn */}
            <div className="overflow-hidden rounded-xl border border-border/60 bg-card">
              <button
                onClick={() => setShowTurns((v) => !v)}
                className="flex w-full items-center justify-between px-5 py-4 text-sm font-semibold transition-colors hover:bg-muted/30"
              >
                <span className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  Turn-by-turn breakdown
                  <Badge variant="secondary" className="text-[10px]">{parsed.turns.length}</Badge>
                </span>
                {showTurns ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
              {showTurns && (
                <div className="max-h-96 divide-y divide-border/40 overflow-y-auto border-t border-border/60">
                  {parsed.turns.map((turn, i) => (
                    <div key={i} className="flex items-start gap-3 px-5 py-3 text-sm">
                      <div className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                        turn.role === "human"
                          ? "bg-sky-500/15 text-sky-400"
                          : "bg-violet-500/15 text-violet-400"
                      }`}>
                        {turn.role === "human" ? "H" : "A"}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-muted-foreground">
                          {turn.content.slice(0, 140)}{turn.content.length > 140 ? "…" : ""}
                        </p>
                        {turn.hasActions && (
                          <p className="mt-0.5 text-[10px] text-muted-foreground/40">+ tool actions stripped</p>
                        )}
                      </div>
                      <span className="shrink-0 text-[11px] text-muted-foreground">{fmtTokens(turn.tokens)} tok</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

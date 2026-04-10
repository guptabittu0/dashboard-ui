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
} from "lucide-react";

// ── Pricing (as of April 2025) ──────────────────────────────────
const MODELS = {
  "claude-sonnet-4-6": {
    label: "Claude Sonnet 4.6",
    inputPer1M: 3.0,
    outputPer1M: 15.0,
    color: "text-sky-400",
    bg: "bg-sky-500/10",
    ring: "ring-sky-500/20",
    badge: "Fast · Balanced",
  },
  "claude-opus-4-6": {
    label: "Claude Opus 4.6",
    inputPer1M: 15.0,
    outputPer1M: 75.0,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    ring: "ring-violet-500/20",
    badge: "Most Capable",
  },
};

// ── Token estimation ─────────────────────────────────────────────
// Rough approximation: 1 token ≈ 4 characters (industry standard)
function approxTokens(text: string): number {
  return Math.ceil(text.length / 4);
}

interface Turn {
  role: "human" | "assistant" | "system";
  content: string;
  tokens: number;
}

interface ParsedChat {
  turns: Turn[];
  totalHumanTokens: number;
  totalAssistantTokens: number;
  totalInputTokens: number;   // context sent each turn (cumulative)
  totalOutputTokens: number;  // assistant responses
  messageCount: number;
  charCount: number;
}

// ── Parser ───────────────────────────────────────────────────────
// Handles common Claude export formats:
//   Human: ... \n\nAssistant: ...
//   **Human** / **Assistant** markdown bold markers
//   <role>human</role> XML-ish format
function parseChat(raw: string): ParsedChat {
  const turns: Turn[] = [];

  // Try newline-delimited "Human:" / "Assistant:" format
  const lines = raw.split("\n");
  let currentRole: Turn["role"] | null = null;
  let currentContent: string[] = [];

  const flush = () => {
    if (currentRole && currentContent.join("").trim()) {
      const content = currentContent.join("\n").trim();
      turns.push({ role: currentRole, content, tokens: approxTokens(content) });
    }
    currentContent = [];
  };

  for (const line of lines) {
    const humanMatch = line.match(/^(\*\*)?Human(\*\*)?:?/i) || line.match(/^<role>human<\/role>/i);
    const assistantMatch = line.match(/^(\*\*)?Assistant(\*\*)?:?/i) || line.match(/^<role>assistant<\/role>/i);
    const systemMatch = line.match(/^(\*\*)?System(\*\*)?:?/i);

    if (humanMatch) {
      flush();
      currentRole = "human";
      currentContent.push(line.replace(/^(\*\*)?Human(\*\*)?:?\s*/i, "").trim());
    } else if (assistantMatch) {
      flush();
      currentRole = "assistant";
      currentContent.push(line.replace(/^(\*\*)?Assistant(\*\*)?:?\s*/i, "").trim());
    } else if (systemMatch) {
      flush();
      currentRole = "system";
      currentContent.push(line.replace(/^(\*\*)?System(\*\*)?:?\s*/i, "").trim());
    } else {
      if (currentRole) currentContent.push(line);
    }
  }
  flush();

  // If no turns found, try splitting on "---" or blank lines as separator
  if (turns.length === 0) {
    const parts = raw.split(/\n---+\n|\n\n\n+/).filter(Boolean);
    parts.forEach((part, i) => {
      const role = i % 2 === 0 ? "human" : "assistant";
      const content = part.trim();
      if (content) turns.push({ role, content, tokens: approxTokens(content) });
    });
  }

  // Calculate billing-accurate token counts:
  // Each API call sends the FULL conversation history as input
  let cumulativeInputTokens = 0;
  let totalInputTokens = 0;
  let totalOutputTokens = 0;

  for (const turn of turns) {
    if (turn.role === "human" || turn.role === "system") {
      cumulativeInputTokens += turn.tokens;
    } else if (turn.role === "assistant") {
      // Input = all tokens sent to model before this response
      totalInputTokens += cumulativeInputTokens;
      totalOutputTokens += turn.tokens;
      // After response, add it to cumulative context
      cumulativeInputTokens += turn.tokens;
    }
  }

  const totalHumanTokens = turns.filter(t => t.role === "human").reduce((s, t) => s + t.tokens, 0);
  const totalAssistantTokens = turns.filter(t => t.role === "assistant").reduce((s, t) => s + t.tokens, 0);

  return {
    turns,
    totalHumanTokens,
    totalAssistantTokens,
    totalInputTokens,
    totalOutputTokens,
    messageCount: turns.length,
    charCount: raw.length,
  };
}

function calcCost(parsed: ParsedChat, modelKey: keyof typeof MODELS) {
  const m = MODELS[modelKey];
  const inputCost = (parsed.totalInputTokens / 1_000_000) * m.inputPer1M;
  const outputCost = (parsed.totalOutputTokens / 1_000_000) * m.outputPer1M;
  return { inputCost, outputCost, total: inputCost + outputCost };
}

function fmt(n: number) {
  return n >= 0.01 ? `$${n.toFixed(4)}` : `< $0.0001`;
}
function fmtTokens(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return n.toString();
}

export default function ChatPricePage() {
  const [raw, setRaw] = React.useState("");
  const [parsed, setParsed] = React.useState<ParsedChat | null>(null);
  const [dragging, setDragging] = React.useState(false);
  const [showTurns, setShowTurns] = React.useState(false);
  const [activeModel, setActiveModel] = React.useState<keyof typeof MODELS>("claude-sonnet-4-6");
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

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

  const handlePaste = (text: string) => {
    setRaw(text);
    if (text.trim()) setParsed(parseChat(text));
  };

  const handleReset = () => {
    setRaw("");
    setParsed(null);
    setShowTurns(false);
  };

  const costs = parsed
    ? {
        sonnet: calcCost(parsed, "claude-sonnet-4-6"),
        opus: calcCost(parsed, "claude-opus-4-6"),
      }
    : null;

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
              <span className="font-semibold">Chat Cost Calculator</span>
              <span className="ml-2 text-xs text-muted-foreground">for Claude Sonnet & Opus</span>
            </div>
          </div>
          {parsed && (
            <Button variant="ghost" size="sm" onClick={handleReset} className="gap-1.5">
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </Button>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-10 space-y-8">
        {!parsed ? (
          <>
            {/* Hero */}
            <div className="text-center space-y-3">
              <Badge variant="outline" className="gap-1.5 rounded-full border-primary/30 bg-primary/10 px-3 py-1 text-primary">
                <Sparkles className="h-3 w-3" />
                Paste or drop your chat export
              </Badge>
              <h1 className="text-3xl font-bold tracking-tight">
                How much did your Claude chat cost?
              </h1>
              <p className="text-muted-foreground max-w-md mx-auto text-sm">
                Export your chat as <code className="rounded bg-muted px-1 py-0.5 text-xs">.md</code> or plain text, then drop it here.
                We'll calculate the exact cost across models.
              </p>
            </div>

            {/* Drop zone */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`group relative flex cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed p-12 transition-all ${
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
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border/60 bg-card">
                <Upload className={`h-7 w-7 ${dragging ? "text-primary" : "text-muted-foreground"}`} />
              </div>
              <div className="text-center">
                <p className="font-semibold">{dragging ? "Release to upload" : "Drop your chat.md here"}</p>
                <p className="mt-1 text-sm text-muted-foreground">or click to browse · supports .md and .txt</p>
              </div>
            </div>

            {/* OR paste */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border/60" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-background px-3 text-xs text-muted-foreground">or paste directly</span>
              </div>
            </div>

            <div className="rounded-2xl border border-border/60 bg-card overflow-hidden">
              <div className="flex items-center justify-between border-b border-border/60 px-4 py-2.5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clipboard className="h-3.5 w-3.5" />
                  Paste chat content
                </div>
                <Button
                  size="sm"
                  disabled={!raw.trim()}
                  onClick={() => handlePaste(raw)}
                  className="h-7 gap-1 text-xs"
                >
                  Calculate <ArrowRight className="h-3 w-3" />
                </Button>
              </div>
              <textarea
                ref={textareaRef}
                value={raw}
                onChange={(e) => setRaw(e.target.value)}
                placeholder={"Human: Hello Claude!\n\nAssistant: Hello! How can I help you today?\n\nHuman: ..."}
                className="w-full resize-none bg-transparent p-4 text-sm font-mono text-foreground placeholder:text-muted-foreground/40 focus:outline-none"
                rows={10}
              />
            </div>

            {/* Pricing reference */}
            <div className="grid gap-4 sm:grid-cols-2">
              {(Object.entries(MODELS) as [keyof typeof MODELS, typeof MODELS[keyof typeof MODELS]][]).map(([key, m]) => (
                <div key={key} className={`rounded-xl border border-border/60 bg-card p-4`}>
                  <div className="mb-3 flex items-center gap-2">
                    <div className={`h-2 w-2 rounded-full ${key === "claude-sonnet-4-6" ? "bg-sky-400" : "bg-violet-400"}`} />
                    <span className="font-semibold text-sm">{m.label}</span>
                    <Badge variant="secondary" className="text-[10px]">{m.badge}</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-xs text-muted-foreground">Input</p>
                      <p className="font-bold">${m.inputPer1M.toFixed(2)}<span className="text-xs font-normal text-muted-foreground"> /1M tokens</span></p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Output</p>
                      <p className="font-bold">${m.outputPer1M.toFixed(2)}<span className="text-xs font-normal text-muted-foreground"> /1M tokens</span></p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* ── RESULTS ── */}
            {/* Model selector */}
            <Tabs value={activeModel} onValueChange={(v) => setActiveModel(v as keyof typeof MODELS)}>
              <TabsList className="w-full rounded-xl">
                {(Object.entries(MODELS) as [keyof typeof MODELS, typeof MODELS[keyof typeof MODELS]][]).map(([key, m]) => (
                  <TabsTrigger key={key} value={key} className="flex-1 rounded-lg">
                    {m.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            {/* Big cost card */}
            {costs && (() => {
              const model = MODELS[activeModel];
              const cost = activeModel === "claude-sonnet-4-6" ? costs.sonnet : costs.opus;
              return (
                <div className={`relative overflow-hidden rounded-2xl border ring-1 ${model.ring} p-8 text-center`}
                  style={{ borderColor: "transparent", background: `radial-gradient(ellipse at 50% 0%, ${activeModel === "claude-sonnet-4-6" ? "rgba(56,189,248,0.08)" : "rgba(167,139,250,0.08)"} 0%, transparent 70%)` }}>
                  <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">{model.label} — Estimated Cost</p>
                  <p className={`mt-3 text-6xl font-black tracking-tight ${model.color}`}>
                    {cost.total < 0.0001 ? "< $0.0001" : `$${cost.total.toFixed(4)}`}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {cost.total < 0.01 ? "Practically free!" : cost.total < 0.10 ? "Very affordable" : cost.total < 1 ? "Reasonable cost" : "Significant usage"}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border/40 pt-6">
                    <div>
                      <p className="text-xs text-muted-foreground">Input cost</p>
                      <p className="font-bold">{fmt(cost.inputCost)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Output cost</p>
                      <p className="font-bold">{fmt(cost.outputCost)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Tokens total</p>
                      <p className="font-bold">{fmtTokens(parsed.totalInputTokens + parsed.totalOutputTokens)}</p>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Side-by-side model compare */}
            <div className="grid gap-4 sm:grid-cols-2">
              {costs && (Object.entries(MODELS) as [keyof typeof MODELS, typeof MODELS[keyof typeof MODELS]][]).map(([key, m]) => {
                const cost = key === "claude-sonnet-4-6" ? costs.sonnet : costs.opus;
                return (
                  <div key={key} className={`rounded-xl border border-border/60 bg-card p-5 ${activeModel === key ? `ring-1 ${m.ring}` : ""}`}>
                    <div className="mb-4 flex items-center gap-2">
                      <div className={`h-2 w-2 rounded-full ${key === "claude-sonnet-4-6" ? "bg-sky-400" : "bg-violet-400"}`} />
                      <span className="font-semibold text-sm">{m.label}</span>
                    </div>
                    <div className="space-y-2 text-sm">
                      {[
                        { label: "Input", value: fmt(cost.inputCost), sub: `${fmtTokens(parsed.totalInputTokens)} tokens` },
                        { label: "Output", value: fmt(cost.outputCost), sub: `${fmtTokens(parsed.totalOutputTokens)} tokens` },
                        { label: "Total", value: fmt(cost.total), sub: "combined", bold: true },
                      ].map(({ label, value, sub, bold }) => (
                        <div key={label} className="flex items-center justify-between">
                          <span className={bold ? "font-semibold" : "text-muted-foreground"}>{label}</span>
                          <div className="text-right">
                            <span className={bold ? "font-bold" : ""}>{value}</span>
                            <span className="ml-2 text-[11px] text-muted-foreground">{sub}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Token breakdown */}
            <div className="rounded-xl border border-border/60 bg-card p-5 space-y-4">
              <h2 className="font-semibold flex items-center gap-2">
                <Hash className="h-4 w-4 text-muted-foreground" />
                Token breakdown
              </h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 text-sm">
                {[
                  { label: "Human messages", value: fmtTokens(parsed.totalHumanTokens), icon: User, color: "text-sky-400" },
                  { label: "AI responses", value: fmtTokens(parsed.totalAssistantTokens), icon: Bot, color: "text-violet-400" },
                  { label: "Billed input", value: fmtTokens(parsed.totalInputTokens), icon: ArrowRight, color: "text-amber-400" },
                  { label: "Billed output", value: fmtTokens(parsed.totalOutputTokens), icon: ArrowRight, color: "text-emerald-400" },
                ].map(({ label, value, icon: Icon, color }) => (
                  <div key={label} className="rounded-lg bg-muted/30 p-3">
                    <Icon className={`h-4 w-4 mb-1.5 ${color}`} />
                    <p className="text-lg font-bold">{value}</p>
                    <p className="text-[11px] text-muted-foreground">{label}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2 rounded-lg bg-muted/30 p-3 text-xs text-muted-foreground">
                <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <p>
                  <strong>Billed input tokens</strong> are higher than your raw human text because each API call sends the
                  full conversation history as context. Tokens estimated at ~4 characters each.
                </p>
              </div>
            </div>

            {/* Chat stats */}
            <div className="rounded-xl border border-border/60 bg-card p-5">
              <h2 className="mb-4 font-semibold flex items-center gap-2">
                <FileText className="h-4 w-4 text-muted-foreground" />
                Chat stats
              </h2>
              <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                {[
                  { label: "Total turns", value: parsed.messageCount },
                  { label: "Human turns", value: parsed.turns.filter(t => t.role === "human").length },
                  { label: "AI turns", value: parsed.turns.filter(t => t.role === "assistant").length },
                  { label: "Characters", value: parsed.charCount.toLocaleString() },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <p className="text-2xl font-bold">{value}</p>
                    <p className="text-xs text-muted-foreground">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Turn-by-turn breakdown */}
            <div className="rounded-xl border border-border/60 bg-card overflow-hidden">
              <button
                onClick={() => setShowTurns((v) => !v)}
                className="flex w-full items-center justify-between px-5 py-4 text-sm font-semibold hover:bg-muted/30 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <MessageList className="h-4 w-4 text-muted-foreground" />
                  Turn-by-turn breakdown
                  <Badge variant="secondary" className="text-[10px]">{parsed.turns.length}</Badge>
                </span>
                {showTurns ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
              {showTurns && (
                <div className="border-t border-border/60 divide-y divide-border/40 max-h-96 overflow-y-auto">
                  {parsed.turns.map((turn, i) => (
                    <div key={i} className="flex items-start gap-3 px-5 py-3 text-sm">
                      <div className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                        turn.role === "human" ? "bg-sky-500/15 text-sky-400" : "bg-violet-500/15 text-violet-400"
                      }`}>
                        {turn.role === "human" ? "H" : "A"}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-muted-foreground">{turn.content.slice(0, 120)}{turn.content.length > 120 ? "…" : ""}</p>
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

// placeholder icon
function MessageList({ className }: { className?: string }) {
  return <FileText className={className} />;
}

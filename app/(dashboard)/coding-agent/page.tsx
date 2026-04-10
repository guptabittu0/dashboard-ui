"use client";

import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Bot,
  Send,
  Sparkles,
  Copy,
  Check,
  Plus,
  Trash2,
  Code2,
  MessageSquare,
  Loader2,
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  codeBlocks?: { language: string; code: string }[];
  timestamp: Date;
}

const MODELS = [
  { id: "nexus-4o", name: "Nexus-4o", badge: "Fast" },
  { id: "nexus-pro", name: "Nexus Pro", badge: "Smart" },
  { id: "nexus-code", name: "Nexus Code", badge: "Code" },
];

const SAMPLE_CONVERSATIONS = [
  { id: "1", title: "React Hook Form setup", messages: 4 },
  { id: "2", title: "Tailwind dark mode config", messages: 8 },
  { id: "3", title: "Zod schema validation", messages: 3 },
  { id: "4", title: "Next.js API routes", messages: 6 },
];

const INITIAL_MESSAGES: Message[] = [
  {
    id: "1",
    role: "assistant",
    content:
      "Hello! I'm Nexus Code Agent — your AI pair-programming assistant. I can help you with:\n\n• **Writing code** in any language\n• **Debugging** errors and issues\n• **Explaining** complex concepts\n• **Refactoring** existing code\n\nWhat would you like to build today?",
    timestamp: new Date(),
  },
];

function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-border/60 bg-muted/30">
      <div className="flex items-center justify-between border-b border-border/60 bg-muted/50 px-4 py-2">
        <span className="text-xs font-medium text-muted-foreground">{language}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-400" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function CodingAgentPage() {
  const [messages, setMessages] = React.useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [selectedModel, setSelectedModel] = React.useState("nexus-4o");
  const [activeConvo, setActiveConvo] = React.useState<string | null>(null);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    await new Promise((r) => setTimeout(r, 1500));

    const isCodeQuestion =
      /code|function|component|hook|api|create|build|write|implement|make/i.test(input);

    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: isCodeQuestion
        ? "Here's a clean, type-safe implementation with proper error handling:"
        : "Great question! Here's what you need to know:\n\nThis is a common pattern in modern web development. The key considerations are:\n\n1. **Performance** — Ensure minimal re-renders\n2. **Type safety** — Leverage TypeScript's type system\n3. **Reusability** — Build composable building blocks\n\nWould you like me to elaborate or provide a code example?",
      codeBlocks: isCodeQuestion
        ? [
            {
              language: "typescript",
              code: `import { useState, useCallback } from "react";\n\ninterface UseToggleReturn {\n  isOpen: boolean;\n  toggle: () => void;\n  open: () => void;\n  close: () => void;\n}\n\nexport function useToggle(initial = false): UseToggleReturn {\n  const [isOpen, setIsOpen] = useState(initial);\n\n  const toggle = useCallback(() => setIsOpen((v) => !v), []);\n  const open = useCallback(() => setIsOpen(true), []);\n  const close = useCallback(() => setIsOpen(false), []);\n\n  return { isOpen, toggle, open, close };\n}`,
            },
          ]
        : undefined,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, aiMsg]);
    setIsLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <PageWrapper>
      <SectionHeader
        title="Coding Agent"
        subtitle="AI-powered pair programming assistant"
        action={
          <Select value={selectedModel} onValueChange={setSelectedModel}>
            <SelectTrigger className="w-[170px] rounded-xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {MODELS.map((m) => (
                <SelectItem key={m.id} value={m.id}>
                  <div className="flex items-center gap-2">
                    {m.name}
                    <Badge variant="secondary" className="h-4 px-1.5 text-[9px]">
                      {m.badge}
                    </Badge>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        }
      />

      <div className="grid h-[calc(100dvh-13rem)] grid-cols-1 gap-4 lg:grid-cols-[260px_1fr]">
        {/* ── Sidebar: Conversations ── */}
        <div className="hidden flex-col rounded-2xl border border-border/60 bg-card lg:flex">
          <div className="flex items-center justify-between border-b border-border/60 p-3">
            <span className="text-sm font-semibold">Conversations</span>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => {
                setMessages(INITIAL_MESSAGES);
                setActiveConvo(null);
              }}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <ScrollArea className="flex-1 p-2">
            <div className="space-y-1">
              {SAMPLE_CONVERSATIONS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveConvo(c.id)}
                  className={`flex w-full items-start gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                    activeConvo === c.id
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted"
                  }`}
                >
                  <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{c.title}</p>
                    <p className="text-[11px] text-muted-foreground/60">{c.messages} messages</p>
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
          <div className="border-t border-border/60 p-2">
            <Button variant="ghost" size="sm" className="w-full justify-start gap-2 text-muted-foreground">
              <Trash2 className="h-3.5 w-3.5" />
              Clear all
            </Button>
          </div>
        </div>

        {/* ── Main Chat ── */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card">
          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4">
            <div className="mx-auto max-w-3xl space-y-6">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                  <Avatar className="h-8 w-8 shrink-0">
                    <AvatarFallback
                      className={`text-xs font-bold ${
                        msg.role === "assistant"
                          ? "bg-primary/15 text-primary"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {msg.role === "assistant" ? <Bot className="h-4 w-4" /> : "ER"}
                    </AvatarFallback>
                  </Avatar>

                  <div
                    className={`min-w-0 max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted/50 text-foreground"
                    }`}
                  >
                    {msg.content.split("\n").map((line, i) => (
                      <p key={i} className={line === "" ? "h-2" : ""}>
                        {line.split(/(\*\*.*?\*\*)/g).map((part, j) =>
                          part.startsWith("**") && part.endsWith("**") ? (
                            <strong key={j}>{part.slice(2, -2)}</strong>
                          ) : (
                            <span key={j}>{part}</span>
                          )
                        )}
                      </p>
                    ))}
                    {msg.codeBlocks?.map((cb, i) => (
                      <CodeBlock key={i} language={cb.language} code={cb.code} />
                    ))}
                    <p className="mt-1.5 text-[10px] opacity-40">
                      {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-3">
                  <Avatar className="h-8 w-8 shrink-0">
                    <AvatarFallback className="bg-primary/15 text-primary">
                      <Bot className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex items-center gap-2 rounded-2xl bg-muted/50 px-4 py-3">
                    <Loader2 className="h-4 w-4 animate-spin text-primary" />
                    <span className="text-sm text-muted-foreground">Thinking…</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Input */}
          <div className="border-t border-border/60 p-4">
            <div className="mx-auto max-w-3xl">
              <div className="flex items-end gap-2">
                <div className="relative flex-1">
                  <Code2 className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask me anything about code..."
                    className="min-h-[44px] rounded-xl pl-10 pr-4"
                    disabled={isLoading}
                  />
                </div>
                <Button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="h-[44px] gap-1.5 rounded-xl px-5"
                >
                  <Send className="h-4 w-4" />
                  <span className="hidden sm:inline">Send</span>
                </Button>
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground/40">
                <span className="flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  Powered by {MODELS.find((m) => m.id === selectedModel)?.name}
                </span>
                <span>Enter to send · Shift+Enter for new line</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}

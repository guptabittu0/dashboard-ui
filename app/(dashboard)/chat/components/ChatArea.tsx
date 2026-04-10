"use client";

import React from "react";
import {
  Send,
  Paperclip,
  Smile,
  Phone,
  Video,
  MoreVertical,
  Check,
  CheckCheck,
  Reply,
  FileText,
  Download,
  Image as ImageIcon,
  Info,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { ChatContact, ChatMessage } from "@/lib/chat-data";
import { cn } from "@/lib/utils";

const statusColors: Record<ChatContact["status"], string> = {
  online: "bg-success",
  away: "bg-warning",
  busy: "bg-destructive",
  offline: "bg-muted-foreground/40",
};

const statusLabels: Record<ChatContact["status"], string> = {
  online: "Online",
  away: "Away",
  busy: "Do not disturb",
  offline: "Offline",
};

interface ChatAreaProps {
  contact: ChatContact | null;
  messages: ChatMessage[];
  onSend: (text: string) => void;
  onToggleInfo: () => void;
  showInfo: boolean;
}

export function ChatArea({
  contact,
  messages,
  onSend,
  onToggleInfo,
  showInfo,
}: ChatAreaProps) {
  const [input, setInput] = React.useState("");
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Auto scroll to bottom on new messages
  React.useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages]);

  function handleSend() {
    const text = input.trim();
    if (!text) return;
    onSend(text);
    setInput("");
    inputRef.current?.focus();
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  if (!contact) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 bg-muted/20 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-muted">
          <Send className="h-8 w-8 text-muted-foreground" />
        </div>
        <div>
          <p className="text-lg font-semibold text-foreground">
            Welcome to Chat
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Select a conversation to start messaging
          </p>
        </div>
      </div>
    );
  }

  // Group messages by date
  const grouped = React.useMemo(() => {
    const groups: { date: string; messages: ChatMessage[] }[] = [];
    messages.forEach((msg) => {
      const last = groups[groups.length - 1];
      if (last && last.date === msg.date) {
        last.messages.push(msg);
      } else {
        groups.push({ date: msg.date, messages: [msg] });
      }
    });
    return groups;
  }, [messages]);

  return (
    <div className="flex flex-1 flex-col">
      {/* Chat Header */}
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar className="h-9 w-9">
              <AvatarImage src={contact.avatar} alt={contact.name} />
              <AvatarFallback className="text-xs">
                {contact.name[0]}
              </AvatarFallback>
            </Avatar>
            {!contact.isGroup && (
              <span
                className={cn(
                  "absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-card",
                  statusColors[contact.status]
                )}
              />
            )}
          </div>
          <div>
            <p className="text-sm font-semibold">{contact.name}</p>
            <p className="text-[11px] text-muted-foreground">
              {contact.isGroup
                ? `${contact.members?.length} members`
                : contact.statusText || statusLabels[contact.status]}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-0.5">
          {!contact.isGroup && (
            <>
              <Button id="chat-call-btn" variant="ghost" size="icon-sm" aria-label="Voice call">
                <Phone className="h-4 w-4" />
              </Button>
              <Button id="chat-video-btn" variant="ghost" size="icon-sm" aria-label="Video call">
                <Video className="h-4 w-4" />
              </Button>
            </>
          )}
          <Button
            id="chat-info-btn"
            variant="ghost"
            size="icon-sm"
            onClick={onToggleInfo}
            className={cn(showInfo && "bg-muted text-foreground")}
            aria-label="Toggle contact info"
            aria-pressed={showInfo}
          >
            <Info className="h-4 w-4" />
          </Button>
          <Button id="chat-more-btn" variant="ghost" size="icon-sm" aria-label="More options">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-5 py-4"
        role="log"
        aria-label="Chat messages"
      >
        <div className="mx-auto flex max-w-3xl flex-col gap-1">
          {grouped.map((group) => (
            <React.Fragment key={group.date}>
              {/* Date separator */}
              <div className="my-4 flex items-center justify-center">
                <span className="rounded-full bg-muted px-3 py-1 text-[10px] font-medium text-muted-foreground">
                  {group.date}
                </span>
              </div>

              {group.messages.map((msg, idx) => {
                const isMe = msg.sender === "me";
                const showAvatar =
                  !isMe &&
                  (idx === 0 ||
                    group.messages[idx - 1].sender !== msg.sender);

                return (
                  <div
                    key={msg.id}
                    className={cn(
                      "group flex gap-2",
                      isMe ? "flex-row-reverse" : "flex-row",
                      !showAvatar && !isMe && "pl-10"
                    )}
                  >
                    {/* Sender avatar (group/other) */}
                    {showAvatar && !isMe && (
                      <Avatar className="mt-1 h-8 w-8 shrink-0">
                        <AvatarImage
                          src={msg.senderAvatar || contact.avatar}
                          alt={msg.senderName || contact.name}
                        />
                        <AvatarFallback className="text-[10px]">
                          {(msg.senderName || contact.name)[0]}
                        </AvatarFallback>
                      </Avatar>
                    )}

                    {/* Bubble */}
                    <div
                      className={cn(
                        "relative max-w-[70%] animate-fade-in",
                        isMe ? "items-end" : "items-start"
                      )}
                    >
                      {/* Sender name (groups) */}
                      {showAvatar && !isMe && contact.isGroup && (
                        <p className="mb-0.5 px-1 text-[10px] font-semibold text-primary">
                          {msg.senderName}
                        </p>
                      )}

                      {/* Reply quote */}
                      {msg.replyTo && (
                        <div
                          className={cn(
                            "mb-1 flex items-center gap-1.5 rounded-lg border-l-2 px-2.5 py-1.5 text-[11px]",
                            isMe
                              ? "border-primary-foreground/30 bg-primary/20 text-primary-foreground/80"
                              : "border-primary/40 bg-primary/5 text-muted-foreground"
                          )}
                        >
                          <Reply className="h-3 w-3 shrink-0" />
                          <div className="min-w-0">
                            <span className="font-semibold">
                              {msg.replyTo.senderName}
                            </span>
                            <p className="truncate">{msg.replyTo.content}</p>
                          </div>
                        </div>
                      )}

                      {/* Message content */}
                      <div
                        className={cn(
                          "rounded-2xl px-3.5 py-2.5",
                          isMe
                            ? "rounded-br-md bg-primary text-primary-foreground"
                            : "rounded-bl-md bg-muted"
                        )}
                      >
                        {msg.type === "text" && (
                          <p className="text-sm leading-relaxed whitespace-pre-wrap">
                            {msg.content}
                          </p>
                        )}

                        {msg.type === "image" && (
                          <div className="overflow-hidden rounded-xl">
                            <img
                              src={msg.imageUrl}
                              alt="Shared image"
                              className="h-48 w-64 object-cover"
                            />
                          </div>
                        )}

                        {msg.type === "file" && (
                          <div className="flex items-center gap-3">
                            <div
                              className={cn(
                                "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                                isMe ? "bg-white/15" : "bg-primary/10"
                              )}
                            >
                              <FileText
                                className={cn(
                                  "h-5 w-5",
                                  isMe ? "text-primary-foreground" : "text-primary"
                                )}
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-medium">
                                {msg.fileName}
                              </p>
                              <p
                                className={cn(
                                  "text-[11px]",
                                  isMe
                                    ? "text-primary-foreground/60"
                                    : "text-muted-foreground"
                                )}
                              >
                                {msg.fileSize}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon-sm"
                              className={cn(
                                "shrink-0",
                                isMe
                                  ? "text-primary-foreground/70 hover:text-primary-foreground"
                                  : ""
                              )}
                              aria-label={`Download ${msg.fileName}`}
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        )}

                        {/* Timestamp + read status */}
                        <div
                          className={cn(
                            "mt-1 flex items-center justify-end gap-1 text-[10px]",
                            isMe
                              ? "text-primary-foreground/50"
                              : "text-muted-foreground"
                          )}
                        >
                          <span>{msg.time}</span>
                          {isMe &&
                            (msg.read ? (
                              <CheckCheck className="h-3 w-3 text-info" />
                            ) : (
                              <Check className="h-3 w-3" />
                            ))}
                        </div>
                      </div>

                      {/* Reactions */}
                      {msg.reactions && msg.reactions.length > 0 && (
                        <div className="mt-1 flex gap-1">
                          {msg.reactions.map((r) => (
                            <button
                              key={r.emoji}
                              className={cn(
                                "flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs transition-colors",
                                r.reacted
                                  ? "border-primary/30 bg-primary/10 text-foreground"
                                  : "border-border bg-background text-muted-foreground hover:bg-muted"
                              )}
                            >
                              <span>{r.emoji}</span>
                              <span className="text-[10px] font-medium">
                                {r.count}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Message Input */}
      <div className="border-t border-border px-5 py-3">
        <div className="mx-auto flex max-w-3xl items-center gap-2">
          <Button
            variant="ghost"
            size="icon-sm"
            className="shrink-0 text-muted-foreground hover:text-foreground"
            aria-label="Attach file"
          >
            <Paperclip className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="shrink-0 text-muted-foreground hover:text-foreground"
            aria-label="Attach image"
          >
            <ImageIcon className="h-4 w-4" />
          </Button>
          <div className="relative flex-1">
            <input
              ref={inputRef}
              id="chat-message-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a message…"
              className="h-10 w-full rounded-xl border border-border bg-muted/50 px-4 pr-10 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/50 focus:bg-background focus:ring-1 focus:ring-primary/30"
              aria-label="Type a message"
            />
            <Button
              variant="ghost"
              size="icon-sm"
              className="absolute right-1 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Emoji picker"
            >
              <Smile className="h-4 w-4" />
            </Button>
          </div>
          <Button
            id="chat-send-btn"
            size="icon-sm"
            disabled={!input.trim()}
            onClick={handleSend}
            className="shrink-0 rounded-xl transition-transform active:scale-95"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

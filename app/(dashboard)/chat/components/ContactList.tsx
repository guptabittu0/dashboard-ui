"use client";

import React from "react";
import { Search, Plus, Pin, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import type { ChatContact, ChatConversation } from "@/lib/chat-data";
import { cn } from "@/lib/utils";

const statusColors: Record<ChatContact["status"], string> = {
  online: "bg-success",
  away: "bg-warning",
  busy: "bg-destructive",
  offline: "bg-muted-foreground/40",
};

interface ContactListProps {
  contacts: ChatContact[];
  conversations: ChatConversation[];
  activeContactId: string | null;
  onSelect: (id: string) => void;
  search: string;
  onSearch: (v: string) => void;
}

export function ContactList({
  contacts,
  conversations,
  activeContactId,
  onSelect,
  search,
  onSearch,
}: ContactListProps) {
  // Build conversation lookup
  const convMap = React.useMemo(() => {
    const map = new Map<string, ChatConversation>();
    conversations.forEach((c) => map.set(c.contactId, c));
    return map;
  }, [conversations]);

  // Filter contacts
  const filtered = React.useMemo(() => {
    if (!search.trim()) return contacts;
    const q = search.toLowerCase();
    return contacts.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.role?.toLowerCase().includes(q) ||
        c.members?.some((m) => m.toLowerCase().includes(q))
    );
  }, [contacts, search]);

  // Separate pinned vs unpinned
  const pinned = filtered.filter((c) => c.pinned);
  const unpinned = filtered.filter((c) => !c.pinned);

  const totalUnread = conversations.reduce((s, c) => s + c.unread, 0);

  return (
    <div className="flex h-full w-80 shrink-0 flex-col border-r border-border bg-card/50">
      {/* Header */}
      <div className="border-b border-border px-4 py-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold">Chats</h2>
            {totalUnread > 0 && (
              <Badge className="h-5 min-w-5 justify-center rounded-full px-1.5 text-[10px]">
                {totalUnread}
              </Badge>
            )}
          </div>
          <Button
            id="new-chat-btn"
            variant="ghost"
            size="icon-sm"
            className="text-muted-foreground hover:text-foreground"
            aria-label="New chat"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="chat-search"
            placeholder="Search contacts..."
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            className="h-8 rounded-lg pl-9 text-xs"
            aria-label="Search contacts"
          />
        </div>
      </div>

      {/* Contact List */}
      <ScrollArea className="flex-1">
        <div className="p-2">
          {/* Pinned section */}
          {pinned.length > 0 && (
            <div className="mb-1">
              <div className="mb-1 flex items-center gap-1.5 px-3 pt-2 pb-1">
                <Pin className="h-3 w-3 text-muted-foreground" />
                <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Pinned
                </span>
              </div>
              {pinned.map((contact) => (
                <ContactItem
                  key={contact.id}
                  contact={contact}
                  conv={convMap.get(contact.id)}
                  isActive={activeContactId === contact.id}
                  onSelect={onSelect}
                />
              ))}
            </div>
          )}

          {/* All conversations */}
          {unpinned.length > 0 && (
            <div>
              <div className="mb-1 px-3 pt-3 pb-1">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  All Messages
                </span>
              </div>
              {unpinned.map((contact) => (
                <ContactItem
                  key={contact.id}
                  contact={contact}
                  conv={convMap.get(contact.id)}
                  isActive={activeContactId === contact.id}
                  onSelect={onSelect}
                />
              ))}
            </div>
          )}

          {filtered.length === 0 && (
            <p className="py-8 text-center text-xs text-muted-foreground">
              No contacts found
            </p>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

function ContactItem({
  contact,
  conv,
  isActive,
  onSelect,
}: {
  contact: ChatContact;
  conv?: ChatConversation;
  isActive: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      id={`contact-${contact.id}`}
      onClick={() => onSelect(contact.id)}
      className={cn(
        "flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition-all duration-150",
        isActive
          ? "bg-primary/10 shadow-sm"
          : "hover:bg-muted/60"
      )}
      aria-selected={isActive}
    >
      {/* Avatar */}
      <div className="relative shrink-0">
        <Avatar className="h-10 w-10">
          <AvatarImage src={contact.avatar} alt={contact.name} />
          <AvatarFallback className="text-xs">
            {contact.isGroup ? (
              <Users className="h-4 w-4" />
            ) : (
              contact.name.split(" ").map((n) => n[0]).join("")
            )}
          </AvatarFallback>
        </Avatar>
        {!contact.isGroup && (
          <span
            className={cn(
              "absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card",
              statusColors[contact.status]
            )}
            aria-label={contact.status}
          />
        )}
        {contact.isGroup && (
          <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[8px] font-bold text-primary-foreground">
            {contact.members?.length}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-1">
          <span
            className={cn(
              "truncate text-sm",
              conv?.unread ? "font-semibold text-foreground" : "font-medium text-foreground"
            )}
          >
            {contact.name}
          </span>
          {conv && (
            <span className="shrink-0 text-[10px] text-muted-foreground">
              {conv.lastTime}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {conv?.typing ? (
            <span className="flex items-center gap-1 text-xs text-primary">
              <span className="flex gap-0.5">
                <span className="h-1 w-1 animate-bounce rounded-full bg-primary [animation-delay:0ms]" />
                <span className="h-1 w-1 animate-bounce rounded-full bg-primary [animation-delay:150ms]" />
                <span className="h-1 w-1 animate-bounce rounded-full bg-primary [animation-delay:300ms]" />
              </span>
              typing…
            </span>
          ) : (
            <p
              className={cn(
                "flex-1 truncate text-xs",
                conv?.unread ? "font-medium text-foreground" : "text-muted-foreground"
              )}
            >
              {conv?.lastMessage || (contact.role ?? "")}
            </p>
          )}
          {conv && conv.unread > 0 && (
            <Badge className="h-4 min-w-4 shrink-0 justify-center rounded-full px-1 text-[9px]">
              {conv.unread}
            </Badge>
          )}
        </div>
      </div>
    </button>
  );
}

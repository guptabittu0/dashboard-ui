"use client";

import React from "react";
import {
  X,
  Mail,
  Phone,
  MapPin,
  FileText,
  Image as ImageIcon,
  Link as LinkIcon,
  Bell,
  BellOff,
  Trash2,
  Users,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { ChatContact } from "@/lib/chat-data";
import { sharedMedia } from "@/lib/chat-data";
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

interface ContactInfoProps {
  contact: ChatContact;
  onClose: () => void;
}

export function ContactInfo({ contact, onClose }: ContactInfoProps) {
  const [activeTab, setActiveTab] = React.useState<"media" | "files" | "links">("media");
  const [muted, setMuted] = React.useState(false);

  return (
    <div className="flex h-full w-80 shrink-0 flex-col border-l border-border bg-card/50">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-sm font-semibold">
          {contact.isGroup ? "Group Info" : "Contact Info"}
        </span>
        <Button
          id="info-close-btn"
          variant="ghost"
          size="icon-sm"
          onClick={onClose}
          aria-label="Close info panel"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="flex flex-col items-center gap-4 p-6">
          {/* Profile card */}
          <div className="relative">
            <Avatar className="h-20 w-20">
              <AvatarImage src={contact.avatar} alt={contact.name} />
              <AvatarFallback className="text-lg">
                {contact.isGroup ? (
                  <Users className="h-8 w-8" />
                ) : (
                  contact.name[0]
                )}
              </AvatarFallback>
            </Avatar>
            {!contact.isGroup && (
              <span
                className={cn(
                  "absolute bottom-1 right-1 h-4 w-4 rounded-full border-[3px] border-card",
                  statusColors[contact.status]
                )}
              />
            )}
          </div>

          <div className="text-center">
            <h3 className="text-base font-semibold">{contact.name}</h3>
            {contact.role && (
              <p className="mt-0.5 text-xs text-muted-foreground">
                {contact.role}
              </p>
            )}
            {!contact.isGroup && (
              <Badge
                variant="secondary"
                className={cn(
                  "mt-2 gap-1 rounded-full text-[10px]",
                  contact.status === "online" && "bg-success/15 text-success",
                  contact.status === "away" && "bg-warning/15 text-warning",
                  contact.status === "busy" && "bg-destructive/15 text-destructive",
                  contact.status === "offline" && "bg-muted text-muted-foreground"
                )}
              >
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    statusColors[contact.status]
                  )}
                />
                {contact.statusText || statusLabels[contact.status]}
              </Badge>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex gap-2">
            {!contact.isGroup && (
              <>
                <Button variant="outline" size="sm" className="h-8 gap-1.5 rounded-xl text-xs">
                  <Phone className="h-3.5 w-3.5" /> Call
                </Button>
                <Button variant="outline" size="sm" className="h-8 gap-1.5 rounded-xl text-xs">
                  <Mail className="h-3.5 w-3.5" /> Email
                </Button>
              </>
            )}
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-1.5 rounded-xl text-xs"
              onClick={() => setMuted(!muted)}
            >
              {muted ? (
                <><BellOff className="h-3.5 w-3.5" /> Unmute</>
              ) : (
                <><Bell className="h-3.5 w-3.5" /> Mute</>
              )}
            </Button>
          </div>

          {/* Bio */}
          {contact.bio && (
            <div className="w-full rounded-xl bg-muted/50 p-3">
              <p className="text-xs leading-relaxed text-muted-foreground">
                {contact.bio}
              </p>
            </div>
          )}

          {/* Contact details */}
          {!contact.isGroup && (
            <div className="w-full space-y-2">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Details
              </p>
              {contact.email && (
                <div className="flex items-center gap-2.5 rounded-lg px-1 py-1">
                  <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-xs">{contact.email}</span>
                </div>
              )}
              {contact.phone && (
                <div className="flex items-center gap-2.5 rounded-lg px-1 py-1">
                  <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-xs">{contact.phone}</span>
                </div>
              )}
              {contact.location && (
                <div className="flex items-center gap-2.5 rounded-lg px-1 py-1">
                  <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-xs">{contact.location}</span>
                </div>
              )}
            </div>
          )}

          {/* Group members */}
          {contact.isGroup && contact.members && (
            <div className="w-full space-y-2">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Members ({contact.members.length})
              </p>
              <div className="space-y-1">
                {contact.members.map((member) => (
                  <div
                    key={member}
                    className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-muted/50"
                  >
                    <Avatar className="h-6 w-6">
                      <AvatarImage
                        src={`https://api.dicebear.com/9.x/notionists/svg?seed=${member.split(" ")[0].toLowerCase()}`}
                        alt={member}
                      />
                      <AvatarFallback className="text-[9px]">
                        {member[0]}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs font-medium">{member}</span>
                    {member === "You" && (
                      <Badge variant="secondary" className="ml-auto rounded-full px-1.5 py-0 text-[9px]">
                        You
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Shared media / files / links tabs */}
          <div className="w-full">
            <div className="mb-3 flex gap-1 rounded-xl bg-muted/50 p-1">
              {(["media", "files", "links"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "flex-1 rounded-lg py-1.5 text-[11px] font-medium capitalize transition-all",
                    activeTab === tab
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === "media" && (
              <div className="grid grid-cols-3 gap-1.5">
                {sharedMedia.map((url, i) => (
                  <div
                    key={i}
                    className="aspect-square cursor-pointer overflow-hidden rounded-lg bg-muted transition-transform hover:scale-105"
                  >
                    <img
                      src={url}
                      alt={`Shared media ${i + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}

            {activeTab === "files" && (
              <div className="space-y-1.5">
                {[
                  { name: "design-system-v3.pdf", size: "2.4 MB" },
                  { name: "color-tokens-v3.json", size: "18 KB" },
                  { name: "Q1-analytics-report.xlsx", size: "4.8 MB" },
                ].map((file) => (
                  <div
                    key={file.name}
                    className="flex items-center gap-2.5 rounded-lg border border-border bg-background/50 px-3 py-2"
                  >
                    <FileText className="h-4 w-4 shrink-0 text-primary" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium">
                        {file.name}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {file.size}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "links" && (
              <div className="space-y-1.5">
                {[
                  { title: "Figma Design File", url: "figma.com/file/..." },
                  { title: "Project Board", url: "github.com/nexus/..." },
                ].map((link) => (
                  <div
                    key={link.url}
                    className="flex items-center gap-2.5 rounded-lg border border-border bg-background/50 px-3 py-2"
                  >
                    <LinkIcon className="h-4 w-4 shrink-0 text-info" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium">
                        {link.title}
                      </p>
                      <p className="truncate text-[10px] text-muted-foreground">
                        {link.url}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Danger zone */}
          <Button
            variant="outline"
            size="sm"
            className="w-full gap-1.5 rounded-xl border-destructive/30 text-xs text-destructive hover:bg-destructive/10"
          >
            <Trash2 className="h-3.5 w-3.5" />
            {contact.isGroup ? "Leave Group" : "Delete Chat"}
          </Button>
        </div>
      </ScrollArea>
    </div>
  );
}

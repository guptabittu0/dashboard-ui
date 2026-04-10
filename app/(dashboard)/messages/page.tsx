"use client";

import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Send,
  Paperclip,
  Smile,
  Search,
  Phone,
  Video,
  MoreVertical,
  Check,
  CheckCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Conversation {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
}

interface Message {
  id: string;
  sender: "me" | "them";
  content: string;
  time: string;
  read: boolean;
}

const conversations: Conversation[] = [
  { id: "1", name: "Marcus Chen", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=marcus", lastMessage: "The new dashboard looks amazing! 🎉", time: "2 min", unread: 3, online: true },
  { id: "2", name: "Aisha Patel", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=aisha", lastMessage: "I've sent the analytics report.", time: "15 min", unread: 0, online: true },
  { id: "3", name: "James O'Brien", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=james", lastMessage: "Can we schedule a call tomorrow?", time: "1 hr", unread: 1, online: false },
  { id: "4", name: "Sophia Nakamura", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=sophia", lastMessage: "Here are the updated illustrations", time: "3 hr", unread: 0, online: false },
  { id: "5", name: "David Müller", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=david", lastMessage: "PR merged successfully 🚀", time: "5 hr", unread: 0, online: true },
  { id: "6", name: "Ana Castillo", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=ana", lastMessage: "The SEO improvements are live now", time: "1 day", unread: 0, online: false },
  { id: "7", name: "Noah Kim", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=noah", lastMessage: "Payment gateway is now integrated", time: "1 day", unread: 0, online: true },
];

const messages: Message[] = [
  { id: "m1", sender: "them", content: "Hey Elena! How's the dashboard redesign going?", time: "10:15 AM", read: true },
  { id: "m2", sender: "me", content: "Going great! Just finished the chart components and data tables.", time: "10:18 AM", read: true },
  { id: "m3", sender: "them", content: "That's awesome! Can I see a preview? 👀", time: "10:19 AM", read: true },
  { id: "m4", sender: "me", content: "Sure! Let me deploy to staging real quick. The revenue chart now has gradient fills and custom tooltips.", time: "10:22 AM", read: true },
  { id: "m5", sender: "them", content: "The new dashboard looks amazing! 🎉", time: "10:25 AM", read: true },
  { id: "m6", sender: "them", content: "The glassmorphic cards and the sparkline charts are so clean. Love the color palette too!", time: "10:26 AM", read: true },
  { id: "m7", sender: "me", content: "Thanks! We're using a custom CSS variable system so the whole theme is easy to customize.", time: "10:28 AM", read: false },
];

export default function MessagesPage() {
  const [activeConv, setActiveConv] = React.useState(conversations[0]);

  return (
    <PageWrapper fullWidth>
      <Card className="overflow-hidden">
        <div className="flex h-[calc(100dvh-180px)] min-h-[500px]">
          {/* Sidebar: Conversation List */}
          <div className="flex w-80 shrink-0 flex-col border-r">
            {/* Search header */}
            <div className="p-4 space-y-3">
              <h2 className="text-lg font-semibold">Messages</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search messages..." className="pl-9 h-9" />
              </div>
            </div>

            {/* Conversations */}
            <ScrollArea className="flex-1">
              <div className="space-y-0.5 px-2">
                {conversations.map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => setActiveConv(conv)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors",
                      activeConv.id === conv.id
                        ? "bg-primary/10"
                        : "hover:bg-muted/50"
                    )}
                  >
                    <div className="relative shrink-0">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={conv.avatar} alt={conv.name} />
                        <AvatarFallback>{conv.name[0]}</AvatarFallback>
                      </Avatar>
                      {conv.online && (
                        <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card bg-success" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium truncate">{conv.name}</span>
                        <span className="text-[10px] text-muted-foreground shrink-0">{conv.time}</span>
                      </div>
                      <p className="truncate text-xs text-muted-foreground">{conv.lastMessage}</p>
                    </div>
                    {conv.unread > 0 && (
                      <Badge className="h-5 w-5 items-center justify-center rounded-full p-0 text-[10px]">
                        {conv.unread}
                      </Badge>
                    )}
                  </button>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Chat Area */}
          <div className="flex flex-1 flex-col">
            {/* Chat Header */}
            <div className="flex items-center justify-between border-b px-6 py-3">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={activeConv.avatar} alt={activeConv.name} />
                    <AvatarFallback>{activeConv.name[0]}</AvatarFallback>
                  </Avatar>
                  {activeConv.online && (
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-card bg-success" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium">{activeConv.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {activeConv.online ? "Online" : "Offline"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon-sm"><Phone className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon-sm"><Video className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon-sm"><MoreVertical className="h-4 w-4" /></Button>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 px-6 py-4">
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex",
                      msg.sender === "me" ? "justify-end" : "justify-start"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[70%] rounded-2xl px-4 py-2.5",
                        msg.sender === "me"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      )}
                    >
                      <p className="text-sm">{msg.content}</p>
                      <div
                        className={cn(
                          "mt-1 flex items-center justify-end gap-1 text-[10px]",
                          msg.sender === "me" ? "text-primary-foreground/60" : "text-muted-foreground"
                        )}
                      >
                        <span>{msg.time}</span>
                        {msg.sender === "me" && (
                          msg.read
                            ? <CheckCheck className="h-3 w-3" />
                            : <Check className="h-3 w-3" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="border-t px-6 py-3">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon-sm" className="shrink-0">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Input
                  placeholder="Type a message..."
                  className="flex-1"
                />
                <Button variant="ghost" size="icon-sm" className="shrink-0">
                  <Smile className="h-4 w-4" />
                </Button>
                <Button size="icon-sm" className="shrink-0">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </PageWrapper>
  );
}

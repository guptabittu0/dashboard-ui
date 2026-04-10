"use client";

import React, { useState, useCallback, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ContactList } from "./components/ContactList";
import { ChatArea } from "./components/ChatArea";
import { ContactInfo } from "./components/ContactInfo";
import {

  chatContacts,
  chatConversations,
  chatMessages,
  type ChatMessage,
} from "@/lib/chat-data";

export default function ChatPage() {
  const [activeContactId, setActiveContactId] = useState<string | null>("c1");
  const [showInfo, setShowInfo] = useState(false);
  const [search, setSearch] = useState("");
  const [localMessages, setLocalMessages] = useState<
    Record<string, ChatMessage[]>
  >(chatMessages);

  const activeContact = useMemo(
    () => chatContacts.find((c) => c.id === activeContactId) ?? null,
    [activeContactId]
  );

  const currentMessages = useMemo(
    () => (activeContactId ? localMessages[activeContactId] ?? [] : []),
    [activeContactId, localMessages]
  );

  const handleSend = useCallback(
    (text: string) => {
      if (!activeContactId) return;

      const newMsg: ChatMessage = {
        id: `sent-${Date.now()}`,
        contactId: activeContactId,
        sender: "me",
        content: text,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        date: "Today",
        read: false,
        type: "text",
      };

      setLocalMessages((prev) => ({
        ...prev,
        [activeContactId]: [...(prev[activeContactId] ?? []), newMsg],
      }));
    },
    [activeContactId]
  );

  const handleSelectContact = useCallback((id: string) => {
    setActiveContactId(id);
    // Optionally close info panel on mobile when switching contacts
  }, []);

  return (
    <PageWrapper fullWidth className="!py-4 !px-3 lg:!px-4">
      <Card className="overflow-hidden">
        <div className="flex h-[calc(100dvh-140px)] min-h-[520px]">
          {/* Contact sidebar */}
          <ContactList
            contacts={chatContacts}
            conversations={chatConversations}
            activeContactId={activeContactId}
            onSelect={handleSelectContact}
            search={search}
            onSearch={setSearch}
          />

          {/* Chat area */}
          <ChatArea
            contact={activeContact}
            messages={currentMessages}
            onSend={handleSend}
            onToggleInfo={() => setShowInfo((v) => !v)}
            showInfo={showInfo}
          />

          {/* Contact info panel */}
          {showInfo && activeContact && (
            <ContactInfo
              contact={activeContact}
              onClose={() => setShowInfo(false)}
            />
          )}
        </div>
      </Card>
    </PageWrapper>
  );
}

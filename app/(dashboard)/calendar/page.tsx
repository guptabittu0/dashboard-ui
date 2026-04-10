"use client";

import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {

  ChevronLeft,
  ChevronRight,
  Plus,
} from "lucide-react";

interface CalendarEvent {
  id: string;
  title: string;
  time: string;
  color: string;
  day: number;
}

const MONTH = "April";
const YEAR = 2026;
const DAYS_IN_MONTH = 30;
const START_DAY = 3; // Wednesday (0=Sun)
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const events: CalendarEvent[] = [
  { id: "e1", title: "Team Standup", time: "9:00 AM", color: "bg-primary", day: 10 },
  { id: "e2", title: "Design Review", time: "11:00 AM", color: "bg-info", day: 10 },
  { id: "e3", title: "Sprint Planning", time: "2:00 PM", color: "bg-warning", day: 14 },
  { id: "e4", title: "Client Call — Acme Corp", time: "10:30 AM", color: "bg-success", day: 15 },
  { id: "e5", title: "Product Launch Prep", time: "3:00 PM", color: "bg-destructive", day: 18 },
  { id: "e6", title: "1:1 with Marcus", time: "11:00 AM", color: "bg-primary", day: 7 },
  { id: "e7", title: "Board Meeting", time: "9:00 AM", color: "bg-destructive", day: 22 },
  { id: "e8", title: "Quarterly Review", time: "2:00 PM", color: "bg-warning", day: 25 },
  { id: "e9", title: "Hackathon Kickoff", time: "10:00 AM", color: "bg-success", day: 28 },
  { id: "e10", title: "Release v3.0", time: "4:00 PM", color: "bg-primary", day: 30 },
  { id: "e11", title: "Team Lunch", time: "12:00 PM", color: "bg-info", day: 11 },
  { id: "e12", title: "Performance Reviews", time: "1:00 PM", color: "bg-warning", day: 3 },
];

export default function CalendarPage() {
  const today = 10; // April 10
  const days = Array.from({ length: DAYS_IN_MONTH }, (_, i) => i + 1);
  const blanks = Array.from({ length: START_DAY }, (_, i) => i);

  return (
    <PageWrapper>
      <SectionHeader
        title="Calendar"
        subtitle="Manage your schedule and upcoming events."
        action={
          <Button size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" /> Add Event
          </Button>
        }
      />

      <Card>
        <CardContent className="pt-6">
          {/* Month navigation */}
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold">
              {MONTH} {YEAR}
            </h2>
            <div className="flex items-center gap-1">
              <Button variant="outline" size="icon-sm">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">Today</Button>
              <Button variant="outline" size="icon-sm">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Weekday headers */}
          <div className="grid grid-cols-7 gap-px">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="py-2 text-center text-xs font-semibold text-muted-foreground"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-px rounded-xl border overflow-hidden">
            {/* Blank cells for offset */}
            {blanks.map((i) => (
              <div key={`blank-${i}`} className="min-h-24 bg-muted/30 p-2" />
            ))}

            {/* Day cells */}
            {days.map((day) => {
              const dayEvents = events.filter((e) => e.day === day);
              const isToday = day === today;

              return (
                <div
                  key={day}
                  className={cn(
                    "min-h-24 p-2 transition-colors hover:bg-muted/30",
                    isToday && "bg-primary/5"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-7 w-7 items-center justify-center rounded-full text-sm",
                      isToday
                        ? "bg-primary text-primary-foreground font-bold"
                        : "text-foreground"
                    )}
                  >
                    {day}
                  </span>
                  <div className="mt-1 space-y-1">
                    {dayEvents.slice(0, 2).map((event) => (
                      <button
                        key={event.id}
                        aria-label={`Event: ${event.title} at ${event.time}`}
                        className={cn(
                          "flex w-full items-center gap-1.5 rounded-md px-1.5 py-0.5 text-left text-[11px] font-medium transition-opacity hover:opacity-80",
                          event.color,
                          "text-white"
                        )}
                      >
                        <span className="truncate">{event.title}</span>
                      </button>
                    ))}
                    {dayEvents.length > 2 && (
                      <p className="px-1 text-[10px] text-muted-foreground">
                        +{dayEvents.length - 2} more
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Today's Events Sidebar */}
          <div className="mt-6">
            <h3 className="mb-3 text-sm font-semibold">Today&apos;s Events — Apr {today}</h3>
            <div className="space-y-2">
              {events
                .filter((e) => e.day === today)
                .map((event) => (
                  <div
                    key={event.id}
                    className="flex items-center gap-3 rounded-xl border p-3 transition-colors hover:bg-muted/30"
                  >
                    <div className={cn("h-2 w-2 rounded-full shrink-0", event.color)} />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{event.title}</p>
                      <p className="text-xs text-muted-foreground">{event.time}</p>
                    </div>
                    <Badge variant="secondary" className="text-[10px]">
                      {event.time}
                    </Badge>
                  </div>
                ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </PageWrapper>
  );
}

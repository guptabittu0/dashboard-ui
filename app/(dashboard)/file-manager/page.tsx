"use client";

import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Folder, FileText, FileImage, FileCode, Archive, Film, Music2,
  MoreHorizontal, Upload, Plus, Search, Grid3x3, List,
  Download, Pencil, Trash2, Share2, FolderPlus, ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

type FileType = "folder" | "image" | "document" | "code" | "video" | "audio" | "archive";

interface FileItem {
  id: string;
  name: string;
  type: FileType;
  size?: string;
  modified: string;
  items?: number; // for folders
}

const fileIconMap: Record<FileType, { icon: React.ElementType; color: string; bg: string }> = {
  folder:   { icon: Folder,    color: "text-warning",     bg: "bg-warning/10" },
  image:    { icon: FileImage, color: "text-pink-500",    bg: "bg-pink-500/10" },
  document: { icon: FileText,  color: "text-primary",     bg: "bg-primary/10" },
  code:     { icon: FileCode,  color: "text-success",     bg: "bg-success/10" },
  video:    { icon: Film,      color: "text-chart-6",     bg: "bg-chart-6/10" },
  audio:    { icon: Music2,    color: "text-info",        bg: "bg-info/10" },
  archive:  { icon: Archive,   color: "text-muted-foreground", bg: "bg-muted" },
};

const files: FileItem[] = [
  { id: "f1",  name: "Design Assets",         type: "folder",   modified: "Apr 10, 2026", items: 48 },
  { id: "f2",  name: "Source Code",           type: "folder",   modified: "Apr 9, 2026",  items: 234 },
  { id: "f3",  name: "Documentation",         type: "folder",   modified: "Apr 8, 2026",  items: 17 },
  { id: "f4",  name: "Marketing",             type: "folder",   modified: "Apr 5, 2026",  items: 62 },
  { id: "f5",  name: "dashboard-mockup.figma",type: "image",    size: "14.2 MB", modified: "Apr 10, 2026" },
  { id: "f6",  name: "Q1-report-2026.pdf",    type: "document", size: "3.8 MB",  modified: "Apr 1, 2026" },
  { id: "f7",  name: "app-main.tsx",          type: "code",     size: "24 KB",   modified: "Apr 9, 2026" },
  { id: "f8",  name: "demo-video.mp4",        type: "video",    size: "248 MB",  modified: "Mar 28, 2026" },
  { id: "f9",  name: "brand-assets.zip",      type: "archive",  size: "92.4 MB", modified: "Mar 15, 2026" },
  { id: "f10", name: "pitch-deck.pdf",        type: "document", size: "8.1 MB",  modified: "Apr 3, 2026" },
  { id: "f11", name: "product-hero.png",      type: "image",    size: "2.6 MB",  modified: "Apr 7, 2026" },
  { id: "f12", name: "background-music.mp3",  type: "audio",    size: "8.4 MB",  modified: "Feb 20, 2026" },
];

const breadcrumbs = ["My Drive", "Projects", "Nexus Dashboard"];

const storageUsed = 68; // percent

export default function FileManagerPage() {
  const [view, setView] = React.useState<"grid" | "list">("grid");
  const [search, setSearch] = React.useState("");

  const filtered = files.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );
  const folders = filtered.filter((f) => f.type === "folder");
  const fileItems = filtered.filter((f) => f.type !== "folder");

  return (
    <PageWrapper fullWidth>
      <SectionHeader
        title="File Manager"
        subtitle="Organize, upload, and manage your files."
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-1.5">
              <FolderPlus className="h-4 w-4" /> New Folder
            </Button>
            <Button size="sm" className="gap-1.5">
              <Upload className="h-4 w-4" /> Upload
            </Button>
          </div>
        }
      />

      {/* Storage bar + breadcrumb + toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1 text-sm">
          {breadcrumbs.map((crumb, i) => (
            <React.Fragment key={crumb}>
              <button className={cn(
                "hover:text-foreground transition-colors",
                i === breadcrumbs.length - 1 ? "font-medium text-foreground" : "text-muted-foreground"
              )}>
                {crumb}
              </button>
              {i < breadcrumbs.length - 1 && <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />}
            </React.Fragment>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search files..."
              className="h-8 pl-8 w-48"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {/* View toggle */}
          <div className="flex rounded-lg border overflow-hidden">
            <Button
              variant={view === "grid" ? "default" : "ghost"}
              size="icon-sm"
              className="rounded-none"
              onClick={() => setView("grid")}
            >
              <Grid3x3 className="h-4 w-4" />
            </Button>
            <Button
              variant={view === "list" ? "default" : "ghost"}
              size="icon-sm"
              className="rounded-none"
              onClick={() => setView("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Storage usage */}
      <Card>
        <CardContent className="flex items-center gap-4 py-4">
          <div className="flex-1">
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Storage used</span>
              <span className="font-medium">{storageUsed}% of 500 GB</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all duration-1000"
                style={{ width: `${storageUsed}%` }}
              />
            </div>
          </div>
          <Button variant="outline" size="sm">Upgrade Storage</Button>
        </CardContent>
      </Card>

      {/* Folders */}
      {folders.length > 0 && (
        <div>
          <h3 className="mb-3 text-sm font-semibold text-muted-foreground">Folders</h3>
          <div className={cn(
            view === "grid"
              ? "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
              : "flex flex-col gap-1"
          )}>
            {folders.map((item) => {
              const cfg = fileIconMap[item.type];
              const Icon = cfg.icon;
              return (
                <div
                  key={item.id}
                  className={cn(
                    "group flex cursor-pointer rounded-xl border transition-all hover:border-primary/40 hover:shadow-sm",
                    view === "grid" ? "flex-col items-center gap-2 p-4 text-center" : "flex-row items-center gap-3 p-3"
                  )}
                >
                  <div className={cn("flex items-center justify-center rounded-xl", cfg.bg, view === "grid" ? "h-14 w-14" : "h-9 w-9 shrink-0")}>
                    <Icon className={cn("h-6 w-6", cfg.color)} />
                  </div>
                  <div className={cn(view === "list" && "flex flex-1 items-center justify-between")}>
                    <div>
                      <p className="truncate text-sm font-medium">{item.name}</p>
                      {view === "grid" && <p className="text-xs text-muted-foreground">{item.items} items</p>}
                    </div>
                    {view === "list" && (
                      <div className="flex items-center gap-6 text-xs text-muted-foreground">
                        <span>{item.items} items</span>
                        <span>{item.modified}</span>
                        <FileActionMenu />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Files */}
      {fileItems.length > 0 && (
        <div>
          <h3 className="mb-3 text-sm font-semibold text-muted-foreground">Files</h3>
          <div className={cn(
            view === "grid"
              ? "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
              : "flex flex-col gap-1"
          )}>
            {fileItems.map((item) => {
              const cfg = fileIconMap[item.type];
              const Icon = cfg.icon;
              return (
                <div
                  key={item.id}
                  className={cn(
                    "group flex cursor-pointer rounded-xl border transition-all hover:border-primary/40 hover:shadow-sm",
                    view === "grid" ? "flex-col items-center gap-2 p-4 text-center" : "flex-row items-center gap-3 p-3"
                  )}
                >
                  <div className={cn("flex items-center justify-center rounded-xl", cfg.bg, view === "grid" ? "h-14 w-14" : "h-9 w-9 shrink-0")}>
                    <Icon className={cn("h-6 w-6", cfg.color)} />
                  </div>
                  <div className={cn(view === "list" && "flex flex-1 items-center justify-between")}>
                    <div>
                      <p className="truncate text-sm font-medium">{item.name}</p>
                      {view === "grid" && <p className="text-xs text-muted-foreground">{item.size}</p>}
                    </div>
                    {view === "list" && (
                      <div className="flex items-center gap-6 text-xs text-muted-foreground">
                        <Badge variant="secondary" className="capitalize">{item.type}</Badge>
                        <span>{item.size}</span>
                        <span>{item.modified}</span>
                        <FileActionMenu />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="flex flex-col items-center gap-3 py-16 text-center">
          <Search className="h-12 w-12 text-muted-foreground/30" />
          <p className="text-lg font-medium">No files found</p>
          <p className="text-sm text-muted-foreground">Try a different search term</p>
        </div>
      )}
    </PageWrapper>
  );
}

function FileActionMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" className="h-6 w-6">
          <MoreHorizontal className="h-3.5 w-3.5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem><Download className="h-4 w-4" /> Download</DropdownMenuItem>
        <DropdownMenuItem><Share2 className="h-4 w-4" /> Share</DropdownMenuItem>
        <DropdownMenuItem><Pencil className="h-4 w-4" /> Rename</DropdownMenuItem>
        <DropdownMenuItem><Plus className="h-4 w-4" /> Duplicate</DropdownMenuItem>
        <DropdownMenuItem variant="destructive"><Trash2 className="h-4 w-4" /> Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

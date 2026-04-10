"use client";

import { type ColumnDef } from "@tanstack/react-table";
import type { User } from "@/types";
import { users } from "@/lib/mock-data";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { DataTable, SortableHeader, getSelectionColumn } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Plus, MoreHorizontal, Pencil, Trash2, Eye, Mail } from "lucide-react";
import { formatDistanceToNow } from "date-fns";


const roleColors: Record<string, string> = {
  admin: "bg-primary/10 text-primary",
  editor: "bg-info/10 text-info",
  viewer: "bg-muted text-muted-foreground",
  moderator: "bg-warning/10 text-warning",
  billing: "bg-success/10 text-success",
};

const columns: ColumnDef<User>[] = [
  getSelectionColumn<User>(),
  {
    accessorKey: "name",
    header: ({ column }) => <SortableHeader column={column} title="User" />,
    cell: ({ row }) => {
      const user = row.original;
      return (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback className="text-xs">
              {user.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium leading-none">{user.name}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{user.email}</p>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "role",
    header: ({ column }) => <SortableHeader column={column} title="Role" />,
    cell: ({ row }) => {
      const role = row.original.role;
      return (
        <Badge variant="secondary" className={`${roleColors[role] || ""} capitalize`}>
          {role}
        </Badge>
      );
    },
    filterFn: (row, id, value) => value.includes(row.getValue(id)),
  },
  {
    accessorKey: "status",
    header: ({ column }) => <SortableHeader column={column} title="Status" />,
    cell: ({ row }) => {
      const s = row.original.status as "active" | "inactive" | "suspended";
      return <StatusBadge variant={s} />;
    },
    filterFn: (row, id, value) => value.includes(row.getValue(id)),
  },
  {
    accessorKey: "company",
    header: ({ column }) => <SortableHeader column={column} title="Company" />,
    cell: ({ row }) => (
      <span className="text-muted-foreground">{row.original.company || "—"}</span>
    ),
  },
  {
    accessorKey: "location",
    header: "Location",
    cell: ({ row }) => (
      <span className="text-muted-foreground">{row.original.location || "—"}</span>
    ),
  },
  {
    accessorKey: "lastActiveAt",
    header: ({ column }) => <SortableHeader column={column} title="Last Active" />,
    cell: ({ row }) => (
      <span className="text-xs text-muted-foreground">
        {row.original.lastActiveAt
          ? formatDistanceToNow(new Date(row.original.lastActiveAt), { addSuffix: true })
          : "Never"}
      </span>
    ),
  },
  {
    id: "actions",
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label="Row actions">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>
            <Eye className="h-4 w-4" /> View Profile
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Pencil className="h-4 w-4" /> Edit User
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Mail className="h-4 w-4" /> Send Email
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <Trash2 className="h-4 w-4" /> Delete User
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
    enableHiding: false,
  },
];

export default function UsersPage() {
  return (
    <PageWrapper>
      <SectionHeader
        title="Users"
        subtitle="Manage your team members and their roles."
        action={
          <Button size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" /> Add User
          </Button>
        }
      />
      <DataTable
        columns={columns}
        data={users}
        searchKey="name"
        searchPlaceholder="Search users..."
        enableSelection
      />
    </PageWrapper>
  );
}

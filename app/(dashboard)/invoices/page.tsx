"use client";

import { type ColumnDef } from "@tanstack/react-table";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { DataTable, SortableHeader, getSelectionColumn } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/CopyButton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Plus, MoreHorizontal, Eye, Download, Printer, Send, Trash2 } from "lucide-react";
import { format } from "date-fns";


interface Invoice {
  id: string;
  number: string;
  client: string;
  email: string;
  amount: number;
  status: "draft" | "sent" | "paid" | "overdue";
  issueDate: string;
  dueDate: string;
}

const invoices: Invoice[] = [
  { id: "inv_01", number: "INV-2026-0042", client: "Orbit Labs", email: "billing@orbitlabs.co", amount: 4250.00, status: "paid", issueDate: "2026-04-01T00:00:00Z", dueDate: "2026-04-15T00:00:00Z" },
  { id: "inv_02", number: "INV-2026-0041", client: "TechForge GmbH", email: "finance@techforge.de", amount: 12800.00, status: "sent", issueDate: "2026-03-28T00:00:00Z", dueDate: "2026-04-28T00:00:00Z" },
  { id: "inv_03", number: "INV-2026-0040", client: "StartupVault", email: "ap@startupvault.io", amount: 890.00, status: "overdue", issueDate: "2026-03-01T00:00:00Z", dueDate: "2026-03-31T00:00:00Z" },
  { id: "inv_04", number: "INV-2026-0039", client: "InnovateHub", email: "billing@innovatehub.ae", amount: 6750.00, status: "paid", issueDate: "2026-03-15T00:00:00Z", dueDate: "2026-04-15T00:00:00Z" },
  { id: "inv_05", number: "INV-2026-0038", client: "NordicTech", email: "finance@nordictech.se", amount: 3200.00, status: "paid", issueDate: "2026-03-10T00:00:00Z", dueDate: "2026-04-10T00:00:00Z" },
  { id: "inv_06", number: "INV-2026-0037", client: "PixelCraft Design", email: "pay@pixelcraft.design", amount: 1450.00, status: "draft", issueDate: "2026-04-08T00:00:00Z", dueDate: "2026-05-08T00:00:00Z" },
  { id: "inv_07", number: "INV-2026-0036", client: "CloudNine Tech", email: "billing@cloudnine.tech", amount: 9800.00, status: "sent", issueDate: "2026-04-05T00:00:00Z", dueDate: "2026-05-05T00:00:00Z" },
  { id: "inv_08", number: "INV-2026-0035", client: "BlueWave Data", email: "accounts@bluewavedata.com", amount: 2100.00, status: "overdue", issueDate: "2026-02-15T00:00:00Z", dueDate: "2026-03-15T00:00:00Z" },
  { id: "inv_09", number: "INV-2026-0034", client: "TropicalSaaS", email: "finance@tropicalsaas.com.br", amount: 5600.00, status: "paid", issueDate: "2026-03-01T00:00:00Z", dueDate: "2026-04-01T00:00:00Z" },
  { id: "inv_10", number: "INV-2026-0033", client: "QuantumDev", email: "billing@quantumdev.io", amount: 7350.00, status: "paid", issueDate: "2026-02-20T00:00:00Z", dueDate: "2026-03-20T00:00:00Z" },
];

const columns: ColumnDef<Invoice>[] = [
  getSelectionColumn<Invoice>(),
  {
    accessorKey: "number",
    header: ({ column }) => <SortableHeader column={column} title="Invoice #" />,
    cell: ({ row }) => (
      <div className="flex items-center gap-1.5">
        <span className="font-mono text-sm font-semibold">{row.original.number}</span>
        <CopyButton value={row.original.number} />
      </div>
    ),
  },
  {
    accessorKey: "client",
    header: ({ column }) => <SortableHeader column={column} title="Client" />,
    cell: ({ row }) => (
      <div>
        <p className="font-medium">{row.original.client}</p>
        <p className="text-xs text-muted-foreground">{row.original.email}</p>
      </div>
    ),
  },
  {
    accessorKey: "amount",
    header: ({ column }) => <SortableHeader column={column} title="Amount" className="justify-end" />,
    cell: ({ row }) => (
      <span className="text-right font-semibold tabular-nums">
        ${row.original.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
      </span>
    ),
  },
  {
    accessorKey: "status",
    header: ({ column }) => <SortableHeader column={column} title="Status" />,
    cell: ({ row }) => <StatusBadge variant={row.original.status} />,
  },
  {
    accessorKey: "issueDate",
    header: ({ column }) => <SortableHeader column={column} title="Issue Date" />,
    cell: ({ row }) => (
      <span className="text-sm text-muted-foreground">
        {format(new Date(row.original.issueDate), "MMM d, yyyy")}
      </span>
    ),
  },
  {
    accessorKey: "dueDate",
    header: ({ column }) => <SortableHeader column={column} title="Due Date" />,
    cell: ({ row }) => {
      const due = new Date(row.original.dueDate);
      const isOverdue = row.original.status === "overdue";
      return (
        <span className={`text-sm ${isOverdue ? "text-destructive font-medium" : "text-muted-foreground"}`}>
          {format(due, "MMM d, yyyy")}
        </span>
      );
    },
  },
  {
    id: "actions",
    cell: () => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label="Row actions">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem><Eye className="h-4 w-4" /> View Invoice</DropdownMenuItem>
          <DropdownMenuItem><Download className="h-4 w-4" /> Download PDF</DropdownMenuItem>
          <DropdownMenuItem><Printer className="h-4 w-4" /> Print</DropdownMenuItem>
          <DropdownMenuItem><Send className="h-4 w-4" /> Send to Client</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive"><Trash2 className="h-4 w-4" /> Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
    enableHiding: false,
  },
];

export default function InvoicesPage() {
  return (
    <PageWrapper>
      <SectionHeader
        title="Invoices"
        subtitle="Create and manage invoices for your clients."
        action={
          <Button size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" /> New Invoice
          </Button>
        }
      />
      <DataTable
        columns={columns}
        data={invoices}
        searchKey="client"
        searchPlaceholder="Search by client..."
        enableSelection
      />
    </PageWrapper>
  );
}

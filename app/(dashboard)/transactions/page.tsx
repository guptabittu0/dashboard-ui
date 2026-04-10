"use client";

import { type ColumnDef } from "@tanstack/react-table";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { DataTable, SortableHeader, getSelectionColumn } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Download, TrendingUp, TrendingDown, ArrowLeftRight, MoreHorizontal, Eye, Copy, Flag } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";


interface Transaction {
  id: string;
  description: string;
  type: "credit" | "debit";
  amount: number;
  method: string;
  category: string;
  status: "completed" | "pending" | "failed" | "refunded";
  date: string;
  reference: string;
}

const transactions: Transaction[] = [
  { id: "tx_01", description: "Order #NX-2026-0003 — Cloud IDE License", type: "credit",  amount: 2499.00, method: "credit_card",    category: "Software",    status: "completed", date: "2026-04-08T12:00:00Z", reference: "REF-8A2F9C" },
  { id: "tx_02", description: "Order #NX-2026-0004 — Merino Wool + Matcha Kit", type: "credit",  amount: 598.43,  method: "bank_transfer", category: "Retail",      status: "pending",   date: "2026-04-09T18:00:00Z", reference: "REF-3D7E1B" },
  { id: "tx_03", description: "Stripe fees — March 2026", type: "debit",   amount: 142.80,  method: "auto_debit",     category: "Fees",        status: "completed", date: "2026-04-01T00:00:00Z", reference: "REF-5C4A8D" },
  { id: "tx_04", description: "Order #NX-2026-0002 — Standing Desks ×2", type: "credit",  amount: 1851.94, method: "paypal",          category: "Furniture",   status: "completed", date: "2026-04-02T15:00:00Z", reference: "REF-2E6F0A" },
  { id: "tx_05", description: "Refund — Order #NX-2026-0006", type: "debit",   amount: 407.86,  method: "credit_card",    category: "Refund",      status: "refunded",  date: "2026-03-29T10:00:00Z", reference: "REF-9B1C3E" },
  { id: "tx_06", description: "AWS infrastructure — March 2026", type: "debit",   amount: 1890.00, method: "auto_debit",     category: "Cloud",       status: "completed", date: "2026-04-01T06:00:00Z", reference: "REF-7F2D4A" },
  { id: "tx_07", description: "Order #NX-2026-0007 — Desk Shelf + Running Tees", type: "credit",  amount: 413.74,  method: "paypal",          category: "Mixed",       status: "completed", date: "2026-04-05T10:00:00Z", reference: "REF-4A8E2C" },
  { id: "tx_08", description: "Failed payment — Order #NX-2026-0010", type: "debit",   amount: 432.97,  method: "credit_card",    category: "Failed",      status: "failed",    date: "2026-04-01T06:30:00Z", reference: "REF-1D5B7F" },
  { id: "tx_09", description: "INV-2026-0042 — Orbit Labs payment", type: "credit",  amount: 4250.00, method: "bank_transfer", category: "Invoice",     status: "completed", date: "2026-04-10T09:00:00Z", reference: "REF-6C3A9D" },
  { id: "tx_10", description: "Vercel hosting — March 2026", type: "debit",   amount: 400.00,  method: "auto_debit",     category: "Hosting",     status: "completed", date: "2026-04-01T00:00:00Z", reference: "REF-0E4F8B" },
];

const methodEmoji: Record<string, string> = {
  credit_card: "💳", paypal: "🅿️", bank_transfer: "🏦", auto_debit: "🔄",
};

const columns: ColumnDef<Transaction>[] = [
  getSelectionColumn<Transaction>(),
  {
    accessorKey: "description",
    header: "Description",
    cell: ({ row }) => {
      const tx = row.original;
      return (
        <div className="flex items-center gap-3">
          <div className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
            tx.type === "credit" ? "bg-success/10" : "bg-destructive/10"
          )}>
            {tx.type === "credit"
              ? <TrendingUp className="h-4 w-4 text-success" />
              : <TrendingDown className="h-4 w-4 text-destructive" />}
          </div>
          <div>
            <p className="text-sm font-medium leading-snug">{tx.description}</p>
            <p className="text-xs text-muted-foreground">{tx.reference}</p>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "category",
    header: "Category",
    cell: ({ row }) => <Badge variant="secondary">{row.original.category}</Badge>,
  },
  {
    accessorKey: "method",
    header: "Method",
    cell: ({ row }) => (
      <span className="flex items-center gap-1.5 text-sm">
        <span>{methodEmoji[row.original.method] ?? "💳"}</span>
        <span className="capitalize text-muted-foreground">{row.original.method.replace("_", " ")}</span>
      </span>
    ),
  },
  {
    accessorKey: "amount",
    header: ({ column }) => <SortableHeader column={column} title="Amount" className="justify-end" />,
    cell: ({ row }) => {
      const tx = row.original;
      return (
        <span className={cn(
          "text-right font-semibold tabular-nums",
          tx.type === "credit" ? "text-success" : "text-destructive"
        )}>
          {tx.type === "credit" ? "+" : "−"}${tx.amount.toFixed(2)}
        </span>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const statusMap = {
        completed: "success",
        pending: "pending",
        failed: "failed",
        refunded: "refunded",
      } as const;
      return <StatusBadge variant={statusMap[row.original.status]} />;
    },
  },
  {
    accessorKey: "date",
    header: ({ column }) => <SortableHeader column={column} title="Date" />,
    cell: ({ row }) => (
      <span className="text-xs text-muted-foreground">
        {format(new Date(row.original.date), "MMM d, yyyy")}
      </span>
    ),
  },
  {
    id: "actions",
    cell: () => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon-sm"><MoreHorizontal className="h-4 w-4" /></Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem><Eye className="h-4 w-4" /> View Details</DropdownMenuItem>
          <DropdownMenuItem><Copy className="h-4 w-4" /> Copy Reference</DropdownMenuItem>
          <DropdownMenuItem><Flag className="h-4 w-4" /> Flag Transaction</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
    enableHiding: false,
  },
];

export default function TransactionsPage() {
  const totalIn  = transactions.filter((t) => t.type === "credit").reduce((s, t) => s + t.amount, 0);
  const totalOut = transactions.filter((t) => t.type === "debit").reduce((s, t) => s + t.amount, 0);

  return (
    <PageWrapper>
      <SectionHeader
        title="Transactions"
        subtitle="View and reconcile all financial transactions."
        action={
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download className="h-4 w-4" /> Export CSV
          </Button>
        }
      />

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="flex items-center gap-4 pt-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-success/10">
              <TrendingUp className="h-5 w-5 text-success" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total In</p>
              <p className="text-xl font-bold text-success">+${totalIn.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 pt-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-destructive/10">
              <TrendingDown className="h-5 w-5 text-destructive" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Out</p>
              <p className="text-xl font-bold text-destructive">−${totalOut.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 pt-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
              <ArrowLeftRight className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Net Balance</p>
              <p className="text-xl font-bold">${(totalIn - totalOut).toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <DataTable
        columns={columns}
        data={transactions}
        searchKey="description"
        searchPlaceholder="Search transactions..."
        enableSelection
      />
    </PageWrapper>
  );
}

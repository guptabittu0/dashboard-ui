"use client";

import { type ColumnDef } from "@tanstack/react-table";
import type { Order } from "@/types";
import { orders } from "@/lib/mock-data";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { DataTable, SortableHeader, getSelectionColumn } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/CopyButton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Plus,
  MoreHorizontal,
  Eye,
  Printer,
  Package,
  RotateCcw,
  CreditCard,
} from "lucide-react";
import { format } from "date-fns";


const paymentIcons: Record<string, string> = {
  credit_card: "💳",
  paypal: "🅿️",
  bank_transfer: "🏦",
};

const columns: ColumnDef<Order>[] = [
  getSelectionColumn<Order>(),
  {
    accessorKey: "orderNumber",
    header: ({ column }) => <SortableHeader column={column} title="Order" />,
    cell: ({ row }) => {
      const order = row.original;
      return (
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-sm font-semibold">{order.orderNumber}</span>
          <CopyButton value={order.orderNumber} />
        </div>
      );
    },
  },
  {
    accessorKey: "customer",
    header: "Customer",
    cell: ({ row }) => {
      const customer = row.original.customer;
      return (
        <div className="flex items-center gap-2.5">
          <Avatar className="h-7 w-7">
            <AvatarImage src={customer.avatar} alt={customer.name} />
            <AvatarFallback className="text-[10px]">
              {customer.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium leading-none">{customer.name}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{customer.email}</p>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: ({ column }) => <SortableHeader column={column} title="Status" />,
    cell: ({ row }) => {
      const s = row.original.status as "pending" | "processing" | "shipped" | "delivered" | "cancelled";
      return <StatusBadge variant={s} />;
    },
    filterFn: (row, id, value) => value.includes(row.getValue(id)),
  },
  {
    accessorKey: "paymentStatus",
    header: "Payment",
    cell: ({ row }) => {
      const order = row.original;
      const ps = order.paymentStatus as "paid" | "pending" | "failed" | "refunded";
      return (
        <div className="flex items-center gap-2">
          <span className="text-base">{paymentIcons[order.paymentMethod] || "💳"}</span>
          <StatusBadge variant={ps} />
        </div>
      );
    },
  },
  {
    accessorKey: "items",
    header: "Items",
    cell: ({ row }) => {
      const items = row.original.items;
      const count = items.reduce((sum, i) => sum + i.quantity, 0);
      return (
        <Badge variant="secondary" className="tabular-nums">
          {count} {count === 1 ? "item" : "items"}
        </Badge>
      );
    },
  },
  {
    accessorKey: "total",
    header: ({ column }) => <SortableHeader column={column} title="Total" className="justify-end" />,
    cell: ({ row }) => (
      <span className="text-right font-semibold tabular-nums">
        ${row.original.total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
      </span>
    ),
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => <SortableHeader column={column} title="Date" />,
    cell: ({ row }) => (
      <span className="text-xs text-muted-foreground">
        {format(new Date(row.original.createdAt), "MMM d, yyyy")}
      </span>
    ),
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
          <DropdownMenuItem>
            <Eye className="h-4 w-4" /> View Order
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Printer className="h-4 w-4" /> Print Invoice
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Package className="h-4 w-4" /> Track Shipment
          </DropdownMenuItem>
          <DropdownMenuItem>
            <CreditCard className="h-4 w-4" /> Payment Details
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <RotateCcw className="h-4 w-4" /> Refund Order
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
    enableHiding: false,
  },
];

export default function OrdersPage() {
  return (
    <PageWrapper>
      <SectionHeader
        title="Orders"
        subtitle="Track and manage customer orders."
        action={
          <Button size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" /> Create Order
          </Button>
        }
      />
      <DataTable
        columns={columns}
        data={orders}
        searchKey="orderNumber"
        searchPlaceholder="Search orders..."
        enableSelection
      />
    </PageWrapper>
  );
}

"use client";

import { type ColumnDef } from "@tanstack/react-table";
import type { Product } from "@/types";
import { products } from "@/lib/mock-data";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { DataTable, SortableHeader, getSelectionColumn } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Plus, MoreHorizontal, Pencil, Trash2, Eye, Copy, Star } from "lucide-react";


const categoryColors: Record<string, string> = {
  electronics: "bg-info/10 text-info",
  software: "bg-primary/10 text-primary",
  furniture: "bg-warning/10 text-warning",
  clothing: "bg-chart-6/10 text-chart-6",
  accessories: "bg-chart-7/10 text-chart-7",
  food: "bg-success/10 text-success",
};

const columns: ColumnDef<Product>[] = [
  getSelectionColumn<Product>(),
  {
    accessorKey: "name",
    header: ({ column }) => <SortableHeader column={column} title="Product" />,
    cell: ({ row }) => {
      const product = row.original;
      return (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-muted">
            <img
              src={product.image}
              alt={product.name}
              className="h-8 w-8 object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate font-medium leading-none">{product.name}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{product.sku}</p>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "category",
    header: ({ column }) => <SortableHeader column={column} title="Category" />,
    cell: ({ row }) => {
      const cat = row.original.category;
      return (
        <Badge variant="secondary" className={`${categoryColors[cat] || ""} capitalize`}>
          {cat}
        </Badge>
      );
    },
    filterFn: (row, id, value) => value.includes(row.getValue(id)),
  },
  {
    accessorKey: "price",
    header: ({ column }) => <SortableHeader column={column} title="Price" className="justify-end" />,
    cell: ({ row }) => {
      const product = row.original;
      return (
        <div className="text-right">
          <span className="font-semibold tabular-nums">${product.price.toFixed(2)}</span>
          {product.compareAtPrice && (
            <span className="ml-1.5 text-xs text-muted-foreground line-through tabular-nums">
              ${product.compareAtPrice.toFixed(2)}
            </span>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "stock",
    header: ({ column }) => <SortableHeader column={column} title="Stock" />,
    cell: ({ row }) => (
      <span className="tabular-nums text-muted-foreground">{row.original.stock}</span>
    ),
  },
  {
    accessorKey: "status",
    header: ({ column }) => <SortableHeader column={column} title="Status" />,
    cell: ({ row }) => {
      const s = row.original.status as "in_stock" | "low_stock" | "out_of_stock" | "discontinued";
      return <StatusBadge variant={s} />;
    },
  },
  {
    accessorKey: "rating",
    header: ({ column }) => <SortableHeader column={column} title="Rating" />,
    cell: ({ row }) => {
      const product = row.original;
      return (
        <div className="flex items-center gap-1">
          <Star className="h-3.5 w-3.5 fill-warning text-warning" />
          <span className="text-sm font-medium tabular-nums">{product.rating}</span>
          <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
        </div>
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
          <DropdownMenuItem>
            <Eye className="h-4 w-4" /> View Product
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Pencil className="h-4 w-4" /> Edit Product
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Copy className="h-4 w-4" /> Duplicate
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">
            <Trash2 className="h-4 w-4" /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
    enableHiding: false,
  },
];

export default function ProductsPage() {
  return (
    <PageWrapper>
      <SectionHeader
        title="Products"
        subtitle="Manage your product catalog and inventory."
        action={
          <Button size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" /> Add Product
          </Button>
        }
      />
      <DataTable
        columns={columns}
        data={products}
        searchKey="name"
        searchPlaceholder="Search products..."
        enableSelection
      />
    </PageWrapper>
  );
}

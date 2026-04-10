// ============================================
// Nexus Admin — Shared TypeScript Interfaces
// ============================================

// ---- Users ----
export type UserRole = "admin" | "editor" | "viewer" | "moderator" | "billing";
export type UserStatus = "active" | "inactive" | "suspended" | "pending";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  status: UserStatus;
  phone?: string;
  bio?: string;
  location?: string;
  company?: string;
  joinedAt: string;
  lastActiveAt: string;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    github?: string;
    website?: string;
  };
}

// ---- Products ----
export type ProductStatus = "in_stock" | "low_stock" | "out_of_stock" | "discontinued";
export type ProductCategory = "electronics" | "clothing" | "furniture" | "food" | "software" | "accessories";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  sku: string;
  image: string;
  gallery?: string[];
  category: ProductCategory;
  status: ProductStatus;
  stock: number;
  rating: number;
  reviewCount: number;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

// ---- Orders ----
export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled" | "refunded";
export type PaymentMethod = "credit_card" | "paypal" | "bank_transfer" | "crypto";
export type PaymentStatus = "paid" | "pending" | "failed" | "refunded";

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customer: {
    id: string;
    name: string;
    email: string;
    avatar: string;
    phone?: string;
    address: Address;
  };
  items: OrderItem[];
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  notes?: string;
  trackingNumber?: string;
  createdAt: string;
  updatedAt: string;
  estimatedDelivery?: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

// ---- Invoices ----
export type InvoiceStatus = "draft" | "sent" | "paid" | "overdue" | "cancelled";

export interface Invoice {
  id: string;
  invoiceNumber: string;
  client: {
    name: string;
    email: string;
    company?: string;
    address: Address;
  };
  items: {
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }[];
  status: InvoiceStatus;
  subtotal: number;
  tax: number;
  total: number;
  issuedAt: string;
  dueAt: string;
  paidAt?: string;
}

// ---- Transactions ----
export type TransactionType = "credit" | "debit";
export type TransactionCategory = "sale" | "refund" | "subscription" | "payout" | "fee" | "adjustment";

export interface Transaction {
  id: string;
  type: TransactionType;
  category: TransactionCategory;
  amount: number;
  description: string;
  reference: string;
  date: string;
  balance: number;
}

// ---- Notifications ----
export type NotificationType = "alert" | "info" | "success" | "warning";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  actionUrl?: string;
  createdAt: string;
}

// ---- Messages ----
export type MessageFolder = "inbox" | "sent" | "drafts" | "trash" | "archive" | "spam";

export interface Message {
  id: string;
  folder: MessageFolder;
  from: {
    name: string;
    email: string;
    avatar: string;
  };
  to: {
    name: string;
    email: string;
  }[];
  subject: string;
  body: string;
  read: boolean;
  starred: boolean;
  hasAttachments: boolean;
  attachments?: {
    name: string;
    size: number;
    type: string;
  }[];
  createdAt: string;
}

// ---- Calendar ----
export type CalendarEventType = "meeting" | "deadline" | "reminder" | "event" | "task";

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  type: CalendarEventType;
  start: string;
  end: string;
  allDay: boolean;
  color?: string;
  location?: string;
  attendees?: string[];
}

// ---- Kanban ----
export type KanbanColumnId = "backlog" | "todo" | "in_progress" | "review" | "done";

export interface KanbanCard {
  id: string;
  title: string;
  description?: string;
  columnId: KanbanColumnId;
  priority: "low" | "medium" | "high" | "urgent";
  assignee?: {
    name: string;
    avatar: string;
  };
  tags?: string[];
  dueDate?: string;
  createdAt: string;
}

export interface KanbanColumn {
  id: KanbanColumnId;
  title: string;
  cards: KanbanCard[];
}

// ---- File Manager ----
export type FileType = "folder" | "image" | "document" | "spreadsheet" | "pdf" | "video" | "audio" | "archive" | "other";

export interface FileItem {
  id: string;
  name: string;
  type: FileType;
  size?: number;
  path: string;
  parentId?: string;
  mimeType?: string;
  modifiedAt: string;
  createdAt: string;
  sharedWith?: string[];
  thumbnailUrl?: string;
}

// ---- Dashboard ----
export interface KpiStat {
  id: string;
  label: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: string;
  trend: "up" | "down" | "neutral";
}

export interface ActivityItem {
  id: string;
  user: {
    name: string;
    avatar: string;
  };
  action: string;
  target: string;
  timestamp: string;
}

export interface ChartDataPoint {
  name: string;
  [key: string]: string | number;
}

// ---- Settings ----
export interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  joinedAt: string;
  status: "active" | "invited" | "deactivated";
}

export interface Integration {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  connected: boolean;
  connectedAt?: string;
}

export interface Session {
  id: string;
  device: string;
  browser: string;
  ip: string;
  location: string;
  lastActive: string;
  current: boolean;
}

export interface ApiKey {
  id: string;
  name: string;
  key: string;
  createdAt: string;
  lastUsed?: string;
  expiresAt?: string;
}

// ---- Navigation ----
export interface NavItem {
  title: string;
  href: string;
  icon?: string;
  badge?: string | number;
  disabled?: boolean;
  children?: NavItem[];
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

// ---- Shared ----
export interface PaginationState {
  pageIndex: number;
  pageSize: number;
}

export interface SortingState {
  id: string;
  desc: boolean;
}

export interface FilterOption {
  label: string;
  value: string;
  count?: number;
}

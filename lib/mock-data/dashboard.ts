import type { KpiStat, ActivityItem, ChartDataPoint } from "@/types";

// ---- KPI Cards ----
export const kpiStats: KpiStat[] = [
  {
    id: "kpi_revenue",
    label: "Total Revenue",
    value: "$48,295.40",
    change: 12.5,
    changeLabel: "vs last month",
    icon: "DollarSign",
    trend: "up",
  },
  {
    id: "kpi_orders",
    label: "Total Orders",
    value: "1,847",
    change: 8.2,
    changeLabel: "vs last month",
    icon: "ShoppingCart",
    trend: "up",
  },
  {
    id: "kpi_customers",
    label: "Active Customers",
    value: "3,621",
    change: -2.4,
    changeLabel: "vs last month",
    icon: "Users",
    trend: "down",
  },
  {
    id: "kpi_conversion",
    label: "Conversion Rate",
    value: "3.24%",
    change: 0.8,
    changeLabel: "vs last month",
    icon: "Target",
    trend: "up",
  },
];

// ---- Revenue Chart (last 12 months) ----
export const revenueChartData: ChartDataPoint[] = [
  { name: "May", revenue: 28400, expenses: 18200, profit: 10200 },
  { name: "Jun", revenue: 31200, expenses: 19500, profit: 11700 },
  { name: "Jul", revenue: 29800, expenses: 17800, profit: 12000 },
  { name: "Aug", revenue: 35600, expenses: 21000, profit: 14600 },
  { name: "Sep", revenue: 33100, expenses: 20200, profit: 12900 },
  { name: "Oct", revenue: 38500, expenses: 22100, profit: 16400 },
  { name: "Nov", revenue: 42300, expenses: 24500, profit: 17800 },
  { name: "Dec", revenue: 51200, expenses: 28700, profit: 22500 },
  { name: "Jan", revenue: 39800, expenses: 23400, profit: 16400 },
  { name: "Feb", revenue: 41600, expenses: 24100, profit: 17500 },
  { name: "Mar", revenue: 45200, expenses: 25800, profit: 19400 },
  { name: "Apr", revenue: 48295, expenses: 27100, profit: 21195 },
];

// ---- User Growth Chart ----
export const userGrowthData: ChartDataPoint[] = [
  { name: "May", users: 2100, newUsers: 340, churnedUsers: 45 },
  { name: "Jun", users: 2395, newUsers: 380, churnedUsers: 85 },
  { name: "Jul", users: 2690, newUsers: 420, churnedUsers: 125 },
  { name: "Aug", users: 2850, newUsers: 310, churnedUsers: 150 },
  { name: "Sep", users: 2980, newUsers: 290, churnedUsers: 160 },
  { name: "Oct", users: 3120, newUsers: 340, churnedUsers: 200 },
  { name: "Nov", users: 3280, newUsers: 380, churnedUsers: 220 },
  { name: "Dec", users: 3150, newUsers: 200, churnedUsers: 330 },
  { name: "Jan", users: 3340, newUsers: 410, churnedUsers: 220 },
  { name: "Feb", users: 3420, newUsers: 280, churnedUsers: 200 },
  { name: "Mar", users: 3540, newUsers: 320, churnedUsers: 200 },
  { name: "Apr", users: 3621, newUsers: 281, churnedUsers: 200 },
];

// ---- Top Products Table ----
export const topProducts = [
  { name: "Nexus Pro Wireless Headphones", sales: 1247, revenue: 43624, growth: 15.3 },
  { name: "Artisan Coffee Subscription", sales: 1568, revenue: 56425, growth: 22.1 },
  { name: "Cloud IDE Enterprise License", sales: 512, revenue: 127948, growth: 8.7 },
  { name: "Ergonomic Standing Desk", sales: 389, revenue: 34991, growth: 12.4 },
  { name: "Smart Home Hub v3", sales: 876, revenue: 21899, growth: -3.2 },
];

// ---- Traffic Sources (Donut) ----
export const trafficSourcesData: ChartDataPoint[] = [
  { name: "Direct", value: 35 },
  { name: "Organic Search", value: 28 },
  { name: "Social Media", value: 18 },
  { name: "Referral", value: 12 },
  { name: "Email", value: 7 },
];

// ---- Recent Activity Feed ----
export const recentActivity: ActivityItem[] = [
  {
    id: "act_01",
    user: { name: "Elena Rodriguez", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=elena" },
    action: "approved",
    target: "Q2 Marketing Budget",
    timestamp: "2026-04-10T10:15:00Z",
  },
  {
    id: "act_02",
    user: { name: "Marcus Chen", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=marcus" },
    action: "deployed",
    target: "Dashboard v2.4.0 to production",
    timestamp: "2026-04-10T09:42:00Z",
  },
  {
    id: "act_03",
    user: { name: "Aisha Patel", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=aisha" },
    action: "submitted",
    target: "Monthly Analytics Report",
    timestamp: "2026-04-10T09:15:00Z",
  },
  {
    id: "act_04",
    user: { name: "James O'Brien", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=james" },
    action: "resolved",
    target: "Support Ticket #4892",
    timestamp: "2026-04-10T08:30:00Z",
  },
  {
    id: "act_05",
    user: { name: "Sophia Nakamura", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=sophia" },
    action: "uploaded",
    target: "24 new product illustrations",
    timestamp: "2026-04-09T22:00:00Z",
  },
  {
    id: "act_06",
    user: { name: "David Müller", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=david" },
    action: "merged",
    target: "PR #342 — Payment gateway refactor",
    timestamp: "2026-04-09T18:45:00Z",
  },
  {
    id: "act_07",
    user: { name: "Olivia Thompson", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=olivia" },
    action: "generated",
    target: "March invoice batch (47 invoices)",
    timestamp: "2026-04-09T16:20:00Z",
  },
  {
    id: "act_08",
    user: { name: "Noah Kim", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=noah" },
    action: "created",
    target: "API endpoint /v2/webhooks",
    timestamp: "2026-04-09T14:10:00Z",
  },
];

// ---- World Map Stats (Top Countries) ----
export const worldMapStats = [
  { country: "United States", code: "US", revenue: 18420, orders: 742, percentage: 38.1 },
  { country: "United Kingdom", code: "GB", revenue: 6850, orders: 234, percentage: 14.2 },
  { country: "Germany", code: "DE", revenue: 5340, orders: 198, percentage: 11.1 },
  { country: "Canada", code: "CA", revenue: 4120, orders: 167, percentage: 8.5 },
  { country: "Japan", code: "JP", revenue: 3890, orders: 142, percentage: 8.1 },
  { country: "Australia", code: "AU", revenue: 2980, orders: 112, percentage: 6.2 },
  { country: "France", code: "FR", revenue: 2540, orders: 98, percentage: 5.3 },
  { country: "Brazil", code: "BR", revenue: 2010, orders: 87, percentage: 4.2 },
];

// ---- Sales by Category (Bar chart) ----
export const salesByCategoryData: ChartDataPoint[] = [
  { name: "Electronics", sales: 2868, revenue: 89540 },
  { name: "Software", sales: 4676, revenue: 174623 },
  { name: "Furniture", sales: 445, revenue: 54012 },
  { name: "Clothing", sales: 755, revenue: 29830 },
  { name: "Accessories", sales: 292, revenue: 18960 },
  { name: "Food", sales: 2135, revenue: 41552 },
];

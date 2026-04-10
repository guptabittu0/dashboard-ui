# Nexus Admin — Dashboard UI Kit

> A premium, production-ready Admin Dashboard and SaaS UI Kit built with **Next.js 16**, **Tailwind CSS v4**, and **shadcn/ui**.

---

## ✨ Features

- 🌗 **Dark / Light theme** — OKLCH-based palette with one-click toggle & keyboard shortcut
- ⌘ **Command Palette** — Global `⌘K` / `Ctrl+K` fuzzy search for pages, actions, and theme switching
- 💎 **Glassmorphism design system** — violet accent, gradient mesh backgrounds, backdrop blur
- 📱 **Fully responsive** — collapsible sidebar, mobile navigation, adaptive layouts
- ⚡ **15+ dashboard pages** — Dashboard, Analytics, Reports, Users, Products, Orders, Kanban, Calendar, File Manager, Invoices, Transactions, Notifications, Messages, Settings, Profile
- 🔐 **6 Auth variants** — Glassmorphism, Split-Screen (Login & Register), Minimal, OTP/2FA, Multi-step
- 💰 **Pricing page** — 3-tier cards, feature comparison table, FAQ, and sales CTA
- 🛠 **Utility pages** — 404, 403, 500 error pages + Coming Soon & Maintenance with live countdowns
- 📊 **Rich charts** — Recharts with 8-color harmonious palette (area, bar, pie, line, radar)
- 🗂️ **Data tables** — TanStack Table with sort, filter, pagination, row selection
- 🧩 **shadcn/ui components** — Input, Card, Dialog, Sheet, Dropdown, Tabs, Calendar, Command, and more
- 🎯 **Micro-animations** — hover lifts, slide-up, fade-in, skeleton shimmer, pulse glow, floating orbs

---

## 🗺️ Route Map

### Landing
| Route | Page |
|---|---|
| `/` | **Landing page** — hero, feature cards, quick navigation |
| `/pricing` | **Pricing** — 3-tier cards, comparison table, FAQ |

### Dashboard (protected)
| Route | Page |
|---|---|
| `/dashboard` | Overview — KPI grid, charts, activity feed |
| `/analytics` | Analytics — trend charts, funnel, cohort |
| `/reports` | Reports — filterable report list + export |
| `/users` | Users — data table with avatar, role, status |
| `/products` | Products — searchable product grid |
| `/products/new` | Add Product — full form with image upload |
| `/orders` | Orders — sortable order table |
| `/messages` | Messages — inbox/conversation UI |
| `/notifications` | Notifications — grouped notification feed |
| `/invoices` | Invoices — PDF-ready invoice list |
| `/transactions` | Transactions — filterable ledger |
| `/calendar` | Calendar — monthly event calendar |
| `/kanban` | Kanban Board — drag-and-drop cards |
| `/file-manager` | File Manager — grid/list file browser |
| `/profile` | Profile — avatar, bio, stats |
| `/settings` | Settings — general, notifications, security, billing, team, API keys |

### Auth variants
| Route | Design |
|---|---|
| `/auth-variants` | **Gallery** — showcase of all 6 designs + feature table |
| `/login` | **Glassmorphism** — dark glass card, gradient mesh bg |
| `/login-split` | **Split-Screen** — animated brand panel (floating orbs, testimonial, stats) |
| `/login-minimal` | **Minimal** — gradient-border card, Google + GitHub OAuth |
| `/register` | **Multi-step** — stepper: account → plan → preferences |
| `/register-split` | **Split-Screen Register** — brand panel right, green/teal palette |
| `/forgot-password` | Forgot password — email prompt |
| `/reset-password` | Reset password — token-validated new-password form |
| `/verify-otp` | **OTP / 2FA** — 6-digit input, auto-focus, paste, 60s resend countdown |

### Utility pages
| Route | Page |
|---|---|
| `/coming-soon` | Coming Soon — live countdown + email capture |
| `/maintenance` | Maintenance — countdown + progress bar + task checklist |
| `/forbidden` | 403 Forbidden — matching design system |
| `/error-500` | 500 Server Error — with random error ID |
| `/not-found` (auto) | 404 Not Found — auto-triggered by Next.js |

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `⌘K` / `Ctrl+K` | Open Command Palette |
| `⇧⌘P` | Go to Profile |
| `⌘S` | Go to Settings |
| `⇧⌘Q` | Sign out |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Icons | Lucide React |
| Charts | Recharts |
| Tables | TanStack React Table v8 |
| Forms | React Hook Form + Zod |
| Drag & Drop | @dnd-kit/core + @dnd-kit/sortable |
| Theming | next-themes |
| Toasts | Sonner |
| Fonts | Geist Sans + Geist Mono |
| Package manager | Bun |

---

## 🚀 Getting Started

```bash
# Install dependencies
bun install

# Start dev server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> **Tip:** Press `⌘K` from any page to open the Command Palette and jump anywhere instantly.

---

## 📁 Project Structure

```
app/
├── page.tsx                  # Landing page
├── pricing/                  # Pricing page
├── coming-soon/              # Coming Soon (countdown + email capture)
├── maintenance/              # Maintenance (countdown + task list)
├── forbidden/                # 403 Forbidden
├── error-500/                # 500 Server Error
├── not-found.tsx             # 404 (auto Next.js)
├── (auth)/                   # Centered auth layout
│   ├── login/                # Glassmorphism login
│   ├── login-minimal/        # Minimal gradient-border login
│   ├── register/             # Multi-step registration
│   ├── forgot-password/
│   ├── reset-password/
│   └── verify-otp/           # OTP / 2FA verification
├── (auth-split)/             # Full-screen split layout
│   ├── login-split/          # Split-screen login
│   └── register-split/       # Split-screen register
├── auth-variants/            # Auth design gallery
├── (dashboard)/              # Protected dashboard layout
│   ├── dashboard/
│   ├── analytics/
│   ├── users/
│   ├── products/
│   └── ...
└── globals.css               # Design system tokens + animations

components/
├── CommandPalette.tsx        # Global ⌘K command palette
├── providers.tsx             # Theme + Toaster + CommandPalette
├── layout/                   # Sidebar, Header, MobileSidebar
├── dashboard/                # StatsCard, ChartCard, DataTable, etc.
└── ui/                       # shadcn/ui primitives

lib/
├── mock-data/                # Realistic mock data
└── validators/               # Zod schemas (auth, product)
```

---

## 🎨 Design System

### Themes
- **Dark (default):** `oklch(0.141 0.005 285)` bg · violet-600 primary · glassmorphism cards
- **Light:** `oklch(0.985 0 0)` bg · zinc grays · white cards

### CSS Utility Classes
| Class | Purpose |
|---|---|
| `.gradient-mesh` | Radial gradient mesh (auth/landing backgrounds) |
| `.glass` / `.glass-card` | Backdrop-blur glassmorphism panels |
| `.gradient-border` | CSS-mask gradient border (minimal login card) |
| `.grid-pattern` | Subtle grid overlay for brand panels |
| `.otp-input` | Pre-styled OTP digit box |
| `.animate-float-1/2/3` | Floating orb animations (brand panels, coming soon) |
| `.animate-spin-slow` | 20s slow rotation |
| `.hover-lift` | Card hover lift with spring easing |
| `.animate-slide-up/fade-in/scale-in` | Entrance animations |

---

## 📄 License

MIT — free for personal and commercial use.

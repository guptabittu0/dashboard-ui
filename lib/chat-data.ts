export interface ChatContact {
  id: string;
  name: string;
  avatar: string;
  status: "online" | "away" | "busy" | "offline";
  statusText?: string;
  role?: string;
  email?: string;
  phone?: string;
  location?: string;
  bio?: string;
  isGroup?: boolean;
  members?: string[];
  pinned?: boolean;
}

export type MessageReaction = {
  emoji: string;
  count: number;
  reacted: boolean;
};

export interface ChatMessage {
  id: string;
  contactId: string;
  sender: "me" | string;
  senderName?: string;
  senderAvatar?: string;
  content: string;
  time: string;
  date: string;
  read: boolean;
  type: "text" | "image" | "file" | "system";
  replyTo?: {
    senderName: string;
    content: string;
  };
  reactions?: MessageReaction[];
  fileName?: string;
  fileSize?: string;
  imageUrl?: string;
}

export interface ChatConversation {
  contactId: string;
  lastMessage: string;
  lastTime: string;
  unread: number;
  typing?: boolean;
}

export const chatContacts: ChatContact[] = [
  {
    id: "c1",
    name: "Marcus Chen",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=marcus",
    status: "online",
    statusText: "Working on dashboard v3",
    role: "Lead Frontend Engineer",
    email: "marcus@nexus.io",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    bio: "Building beautiful interfaces. React & TypeScript enthusiast.",
    pinned: true,
  },
  {
    id: "c2",
    name: "Aisha Patel",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=aisha",
    status: "online",
    role: "Data Scientist",
    email: "aisha@nexus.io",
    location: "London, UK",
    bio: "Turning data into insights. ML/AI practitioner.",
    pinned: true,
  },
  {
    id: "c3",
    name: "James O'Brien",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=james",
    status: "away",
    statusText: "In a meeting until 3pm",
    role: "Product Manager",
    email: "james@nexus.io",
    location: "Dublin, Ireland",
    bio: "Crafting product experiences that users love.",
  },
  {
    id: "c4",
    name: "Sophia Nakamura",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=sophia",
    status: "busy",
    statusText: "Do not disturb",
    role: "UI/UX Designer",
    email: "sophia@nexus.io",
    location: "Tokyo, Japan",
    bio: "Designing pixel-perfect interfaces with love.",
  },
  {
    id: "c5",
    name: "David Müller",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=david",
    status: "online",
    role: "Backend Engineer",
    email: "david@nexus.io",
    location: "Berlin, Germany",
    bio: "APIs, databases, and distributed systems.",
  },
  {
    id: "c6",
    name: "Ana Castillo",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=ana",
    status: "offline",
    role: "Marketing Lead",
    email: "ana@nexus.io",
    location: "Barcelona, Spain",
    bio: "Growth hacker. SEO & content strategy.",
  },
  {
    id: "c7",
    name: "Noah Kim",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=noah",
    status: "online",
    role: "DevOps Engineer",
    email: "noah@nexus.io",
    location: "Seoul, South Korea",
    bio: "Automating everything. CI/CD pipelines & infra.",
  },
  {
    id: "g1",
    name: "Design Team",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=DT&backgroundColor=7c3aed",
    status: "online",
    isGroup: true,
    members: ["Sophia Nakamura", "Marcus Chen", "You"],
    pinned: true,
  },
  {
    id: "g2",
    name: "Engineering",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=EN&backgroundColor=0284c7",
    status: "online",
    isGroup: true,
    members: ["David Müller", "Noah Kim", "Marcus Chen", "You"],
  },
  {
    id: "c8",
    name: "Lara Thompson",
    avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=lara",
    status: "offline",
    role: "QA Engineer",
    email: "lara@nexus.io",
    location: "Sydney, Australia",
    bio: "Breaking things to make them better.",
  },
];

export const chatConversations: ChatConversation[] = [
  { contactId: "c1", lastMessage: "The glassmorphic cards are so clean! 🎉", lastTime: "2 min", unread: 3, typing: true },
  { contactId: "g1", lastMessage: "Sophia: Updated the Figma file", lastTime: "15 min", unread: 5 },
  { contactId: "c2", lastMessage: "I've sent the analytics report.", lastTime: "30 min", unread: 0 },
  { contactId: "c3", lastMessage: "Can we schedule a call tomorrow?", lastTime: "1 hr", unread: 1 },
  { contactId: "c4", lastMessage: "Here are the updated illustrations", lastTime: "3 hr", unread: 0 },
  { contactId: "g2", lastMessage: "Noah: Pipeline is green ✅", lastTime: "4 hr", unread: 2 },
  { contactId: "c5", lastMessage: "PR merged successfully 🚀", lastTime: "5 hr", unread: 0 },
  { contactId: "c6", lastMessage: "The SEO improvements are live", lastTime: "1 day", unread: 0 },
  { contactId: "c7", lastMessage: "Payment gateway integrated", lastTime: "1 day", unread: 0 },
  { contactId: "c8", lastMessage: "All test cases passed!", lastTime: "2 days", unread: 0 },
];

export const chatMessages: Record<string, ChatMessage[]> = {
  c1: [
    { id: "m1", contactId: "c1", sender: "c1", senderName: "Marcus Chen", content: "Hey! How's the dashboard redesign going?", time: "10:15 AM", date: "Today", read: true, type: "text" },
    { id: "m2", contactId: "c1", sender: "me", content: "Going great! Just finished the chart components and data tables.", time: "10:18 AM", date: "Today", read: true, type: "text" },
    { id: "m3", contactId: "c1", sender: "c1", senderName: "Marcus Chen", content: "That's awesome! Can I see a preview? 👀", time: "10:19 AM", date: "Today", read: true, type: "text" },
    { id: "m4", contactId: "c1", sender: "me", content: "Sure! Let me deploy to staging. The revenue chart now has gradient fills and custom tooltips.", time: "10:22 AM", date: "Today", read: true, type: "text" },
    {
      id: "m5", contactId: "c1", sender: "me", content: "", time: "10:23 AM", date: "Today", read: true, type: "image",
      imageUrl: "https://api.dicebear.com/9.x/shapes/svg?seed=dashboard-preview&backgroundColor=1e1b4b,312e81",
    },
    { id: "m6", contactId: "c1", sender: "c1", senderName: "Marcus Chen", content: "The glassmorphic cards are so clean! Love the color palette too!", time: "10:25 AM", date: "Today", read: true, type: "text", reactions: [{ emoji: "🔥", count: 2, reacted: true }, { emoji: "👏", count: 1, reacted: false }] },
    {
      id: "m7", contactId: "c1", sender: "c1", senderName: "Marcus Chen", content: "The glassmorphic cards are so clean! 🎉", time: "10:26 AM", date: "Today", read: true, type: "text",
      replyTo: { senderName: "You", content: "Sure! Let me deploy to staging..." },
    },
    { id: "m8", contactId: "c1", sender: "me", content: "Thanks! We're using a custom CSS variable system — the whole theme is easy to customize.", time: "10:28 AM", date: "Today", read: false, type: "text" },
    {
      id: "m9", contactId: "c1", sender: "me", content: "", time: "10:30 AM", date: "Today", read: false, type: "file",
      fileName: "design-system-v3.pdf", fileSize: "2.4 MB",
    },
  ],
  g1: [
    { id: "g1m1", contactId: "g1", sender: "c4", senderName: "Sophia Nakamura", senderAvatar: "https://api.dicebear.com/9.x/notionists/svg?seed=sophia", content: "Hey team! I've updated the Figma file with the new component variants.", time: "9:00 AM", date: "Today", read: true, type: "text" },
    { id: "g1m2", contactId: "g1", sender: "c1", senderName: "Marcus Chen", senderAvatar: "https://api.dicebear.com/9.x/notionists/svg?seed=marcus", content: "Looks great! I'll start implementing the button variants today.", time: "9:15 AM", date: "Today", read: true, type: "text" },
    { id: "g1m3", contactId: "g1", sender: "me", content: "I can handle the input components and form layouts 🙌", time: "9:20 AM", date: "Today", read: true, type: "text" },
    { id: "g1m4", contactId: "g1", sender: "c4", senderName: "Sophia Nakamura", senderAvatar: "https://api.dicebear.com/9.x/notionists/svg?seed=sophia", content: "Perfect! Here's the updated color tokens:", time: "9:22 AM", date: "Today", read: true, type: "text" },
    { id: "g1m5", contactId: "g1", sender: "c4", senderName: "Sophia Nakamura", senderAvatar: "https://api.dicebear.com/9.x/notionists/svg?seed=sophia", content: "", time: "9:23 AM", date: "Today", read: true, type: "file", fileName: "color-tokens-v3.json", fileSize: "18 KB" },
    { id: "g1m6", contactId: "g1", sender: "c4", senderName: "Sophia Nakamura", senderAvatar: "https://api.dicebear.com/9.x/notionists/svg?seed=sophia", content: "Updated the Figma file", time: "9:45 AM", date: "Today", read: false, type: "text", reactions: [{ emoji: "👍", count: 2, reacted: true }] },
  ],
  c2: [
    { id: "c2m1", contactId: "c2", sender: "c2", senderName: "Aisha Patel", content: "Hey! The Q1 analytics are ready for review.", time: "Yesterday", date: "Yesterday", read: true, type: "text" },
    { id: "c2m2", contactId: "c2", sender: "me", content: "Awesome, I'll check them this afternoon.", time: "Yesterday", date: "Yesterday", read: true, type: "text" },
    { id: "c2m3", contactId: "c2", sender: "c2", senderName: "Aisha Patel", content: "I've sent the analytics report.", time: "Yesterday", date: "Yesterday", read: true, type: "text" },
    { id: "c2m4", contactId: "c2", sender: "c2", senderName: "Aisha Patel", content: "", time: "Yesterday", date: "Yesterday", read: true, type: "file", fileName: "Q1-analytics-report.xlsx", fileSize: "4.8 MB" },
  ],
  c3: [
    { id: "c3m1", contactId: "c3", sender: "me", content: "Hey James, are you free for a sync?", time: "11:00 AM", date: "Today", read: true, type: "text" },
    { id: "c3m2", contactId: "c3", sender: "c3", senderName: "James O'Brien", content: "Can we schedule a call tomorrow?", time: "11:30 AM", date: "Today", read: false, type: "text" },
  ],
};

export const sharedMedia = [
  "https://api.dicebear.com/9.x/shapes/svg?seed=media1&backgroundColor=6d28d9",
  "https://api.dicebear.com/9.x/shapes/svg?seed=media2&backgroundColor=0284c7",
  "https://api.dicebear.com/9.x/shapes/svg?seed=media3&backgroundColor=dc2626",
  "https://api.dicebear.com/9.x/shapes/svg?seed=media4&backgroundColor=16a34a",
  "https://api.dicebear.com/9.x/shapes/svg?seed=media5&backgroundColor=b45309",
  "https://api.dicebear.com/9.x/shapes/svg?seed=media6&backgroundColor=7c3aed",
];

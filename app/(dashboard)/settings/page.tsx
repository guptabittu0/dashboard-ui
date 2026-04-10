"use client";

import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { CopyButton } from "@/components/ui/CopyButton";
import {

  User,
  Bell,
  Shield,
  CreditCard,
  Users,
  Key,
  Settings2,
  Upload,
  Globe,
  Eye,
  EyeOff,
  Plus,
  Trash2,
} from "lucide-react";

const apiKeys = [
  { name: "Production", key: "nx_prod_sk_4f8a...9d2e", created: "Mar 15, 2026", lastUsed: "2 hours ago" },
  { name: "Development", key: "nx_dev_sk_7b3c...1a5f", created: "Jan 8, 2026", lastUsed: "5 minutes ago" },
  { name: "Staging", key: "nx_stg_sk_2e6d...8c4a", created: "Apr 2, 2026", lastUsed: "1 day ago" },
];

const teamMembers = [
  { name: "Elena Rodriguez", email: "elena@nexusapp.io", role: "Owner", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=elena" },
  { name: "Marcus Chen", email: "marcus@nexusapp.io", role: "Admin", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=marcus" },
  { name: "Aisha Patel", email: "aisha@orbitlabs.co", role: "Member", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=aisha" },
  { name: "James O'Brien", email: "james@nexusapp.io", role: "Member", avatar: "https://api.dicebear.com/9.x/notionists/svg?seed=james" },
];

export default function SettingsPage() {
  const [showKey, setShowKey] = React.useState<string | null>(null);

  return (
    <PageWrapper>
      <SectionHeader
        title="Settings"
        subtitle="Manage your account settings and preferences."
      />

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="flex flex-wrap h-auto gap-1 bg-transparent p-0">
          {[
            { value: "general", icon: Settings2, label: "General" },
            { value: "profile", icon: User, label: "Profile" },
            { value: "notifications", icon: Bell, label: "Notifications" },
            { value: "security", icon: Shield, label: "Security" },
            { value: "billing", icon: CreditCard, label: "Billing" },
            { value: "team", icon: Users, label: "Team" },
            { value: "api", icon: Key, label: "API Keys" },
          ].map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="gap-1.5 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* General */}
        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Application Settings</CardTitle>
              <CardDescription>Configure general application preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Application Name</Label>
                  <Input defaultValue="Nexus Admin" />
                </div>
                <div className="space-y-2">
                  <Label>Application URL</Label>
                  <Input defaultValue="https://admin.nexusapp.io" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Support Email</Label>
                <Input defaultValue="support@nexusapp.io" type="email" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Language</Label>
                  <Input defaultValue="English (US)" />
                </div>
                <div className="space-y-2">
                  <Label>Timezone</Label>
                  <Input defaultValue="America/Los_Angeles (PST)" />
                </div>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Maintenance Mode</p>
                  <p className="text-sm text-muted-foreground">Temporarily disable public access</p>
                </div>
                <Switch />
              </div>
              <div className="flex justify-end">
                <Button>Save Changes</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Profile */}
        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your personal details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src="https://api.dicebear.com/9.x/notionists/svg?seed=elena" />
                  <AvatarFallback>ER</AvatarFallback>
                </Avatar>
                <div className="space-y-1">
                  <Button variant="outline" size="sm" className="gap-1.5">
                    <Upload className="h-4 w-4" /> Upload Photo
                  </Button>
                  <p className="text-xs text-muted-foreground">JPG, PNG or GIF. Max 2MB.</p>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>First Name</Label>
                  <Input defaultValue="Elena" />
                </div>
                <div className="space-y-2">
                  <Label>Last Name</Label>
                  <Input defaultValue="Rodriguez" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input defaultValue="elena.rodriguez@nexusapp.io" type="email" />
              </div>
              <div className="space-y-2">
                <Label>Bio</Label>
                <Textarea
                  defaultValue="VP of Engineering at Nexus. Passionate about building scalable systems and mentoring junior engineers."
                  rows={3}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input defaultValue="San Francisco, CA" />
                </div>
                <div className="space-y-2">
                  <Label>Company</Label>
                  <Input defaultValue="Nexus Technologies" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Website</Label>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <Input defaultValue="https://elena.dev" />
                </div>
              </div>
              <div className="flex justify-end">
                <Button>Save Profile</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Choose how you want to receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {[
                { title: "Email Notifications", desc: "Receive email for important updates", default_: true },
                { title: "Push Notifications", desc: "Browser push notifications for real-time alerts", default_: true },
                { title: "Order Updates", desc: "Get notified when order status changes", default_: true },
                { title: "New User Signups", desc: "Notify when new users create an account", default_: false },
                { title: "Weekly Reports", desc: "Receive weekly analytics summary via email", default_: true },
                { title: "Security Alerts", desc: "Important security-related notifications", default_: true },
                { title: "Marketing Emails", desc: "Product updates and feature announcements", default_: false },
                { title: "SMS Notifications", desc: "Critical alerts via text message", default_: false },
              ].map((item) => (
                <div key={item.title} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <Switch defaultChecked={item.default_} />
                </div>
              ))}
              <Separator />
              <div className="flex justify-end">
                <Button>Save Preferences</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
              <CardDescription>Update your password to keep your account secure</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Current Password</Label>
                <Input type="password" placeholder="Enter current password" />
              </div>
              <div className="space-y-2">
                <Label>New Password</Label>
                <Input type="password" placeholder="Enter new password" />
              </div>
              <div className="space-y-2">
                <Label>Confirm New Password</Label>
                <Input type="password" placeholder="Repeat new password" />
              </div>
              <div className="flex justify-end">
                <Button>Update Password</Button>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Two-Factor Authentication</CardTitle>
              <CardDescription>Add an extra layer of security to your account</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10">
                    <Shield className="h-5 w-5 text-success" />
                  </div>
                  <div>
                    <p className="font-medium">Authenticator App</p>
                    <p className="text-sm text-muted-foreground">Use an authenticator app for 2FA codes</p>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-success/10 text-success">Enabled</Badge>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Active Sessions</CardTitle>
              <CardDescription>Manage your active login sessions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { device: "MacBook Pro — Chrome", location: "San Francisco, US", time: "Current session", current: true },
                { device: "iPhone 16 Pro — Safari", location: "San Francisco, US", time: "2 hours ago", current: false },
                { device: "Windows PC — Firefox", location: "New York, US", time: "1 day ago", current: false },
              ].map((session) => (
                <div key={session.device} className="flex items-center justify-between rounded-xl border p-3">
                  <div>
                    <p className="text-sm font-medium">{session.device}</p>
                    <p className="text-xs text-muted-foreground">{session.location} · {session.time}</p>
                  </div>
                  {session.current ? (
                    <Badge variant="secondary" className="bg-success/10 text-success">Current</Badge>
                  ) : (
                    <Button variant="outline" size="sm">Revoke</Button>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Billing */}
        <TabsContent value="billing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Current Plan</CardTitle>
              <CardDescription>You are currently on the Pro plan</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between rounded-xl border border-primary/20 bg-primary/5 p-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold">Pro Plan</h3>
                    <Badge className="bg-primary">Active</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">$29/month · Renews Apr 15, 2026</p>
                </div>
                <Button variant="outline">Change Plan</Button>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
              <CardDescription>Manage your payment information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between rounded-xl border p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-14 items-center justify-center rounded-lg bg-muted text-lg">
                    💳
                  </div>
                  <div>
                    <p className="font-medium">Visa ending in 4242</p>
                    <p className="text-sm text-muted-foreground">Expires 12/2028</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">Update</Button>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Billing History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  { date: "Apr 1, 2026", amount: "$29.00", inv: "INV-2026-0004" },
                  { date: "Mar 1, 2026", amount: "$29.00", inv: "INV-2026-0003" },
                  { date: "Feb 1, 2026", amount: "$29.00", inv: "INV-2026-0002" },
                  { date: "Jan 1, 2026", amount: "$29.00", inv: "INV-2026-0001" },
                ].map((item) => (
                  <div key={item.inv} className="flex items-center justify-between rounded-lg p-2 hover:bg-muted/50 transition-colors">
                    <div>
                      <p className="text-sm font-medium">{item.inv}</p>
                      <p className="text-xs text-muted-foreground">{item.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-semibold tabular-nums">{item.amount}</span>
                      <Badge variant="secondary" className="bg-success/10 text-success">Paid</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Team */}
        <TabsContent value="team" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Team Members</CardTitle>
              <CardDescription>Manage who has access to your organization</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <Input placeholder="Enter email address" className="max-w-sm" />
                <Button className="gap-1.5 shrink-0">
                  <Plus className="h-4 w-4" /> Invite
                </Button>
              </div>
              <Separator />
              <div className="space-y-3">
                {teamMembers.map((member) => (
                  <div key={member.email} className="flex items-center justify-between rounded-xl border p-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={member.avatar} alt={member.name} />
                        <AvatarFallback>{member.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{member.name}</p>
                        <p className="text-xs text-muted-foreground">{member.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{member.role}</Badge>
                      {member.role !== "Owner" && (
                        <Button variant="ghost" size="icon-sm" className="text-muted-foreground hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* API Keys */}
        <TabsContent value="api" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>API Keys</CardTitle>
              <CardDescription>Manage API keys for programmatic access</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button className="gap-1.5">
                <Plus className="h-4 w-4" /> Create New Key
              </Button>
              <div className="space-y-3">
                {apiKeys.map((key) => (
                  <div key={key.name} className="flex items-center justify-between rounded-xl border p-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{key.name}</p>
                        <Badge variant="secondary" className="text-[10px]">
                          {key.name === "Production" ? "Live" : key.name === "Staging" ? "Test" : "Dev"}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <code className="rounded bg-muted px-2 py-0.5 font-mono text-xs">
                          {showKey === key.name ? "nx_prod_sk_4f8a7b2c9d3e1f6a8b4c" : key.key}
                        </code>
                        <button
                          onClick={() => setShowKey(showKey === key.name ? null : key.name)}
                          aria-label={showKey === key.name ? `Hide ${key.name} API key` : `Show ${key.name} API key`}
                          className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {showKey === key.name ? (
                            <EyeOff className="h-3.5 w-3.5" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <CopyButton value="nx_prod_sk_4f8a7b2c9d3e1f6a8b4c" />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Created {key.created} · Last used {key.lastUsed}
                      </p>
                    </div>
                    <Button variant="ghost" size="icon-sm" aria-label={`Delete ${key.name} API key`} className="text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </PageWrapper>
  );
}

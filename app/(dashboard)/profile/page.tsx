import { PageWrapper } from "@/components/layout/PageWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Timeline, type TimelineItem } from "@/components/ui/Timeline";
import {

  MapPin,
  Building2,
  Mail,
  Phone,
  Globe,
  Calendar,
  Edit,
  ExternalLink,
  AtSign,
  Link2,
  ShoppingCart,
  MessageSquare,
  Star,
  TrendingUp,
} from "lucide-react";


const timelineItems: TimelineItem[] = [
  { id: "1", title: "Approved Q2 Marketing Budget", timestamp: "2 hours ago", variant: "success" },
  { id: "2", title: "Deployed Dashboard v2.4.0 to production", timestamp: "5 hours ago", variant: "primary" },
  { id: "3", title: "Reviewed PR #338 — Auth refactor", timestamp: "Yesterday", variant: "info" },
  { id: "4", title: "Resolved 3 critical security vulnerabilities", timestamp: "2 days ago", variant: "destructive" },
  { id: "5", title: "Onboarded 2 new team members", timestamp: "3 days ago", variant: "success" },
  { id: "6", title: "Published API v2 documentation", timestamp: "1 week ago", variant: "info" },
];

const stats = [
  { label: "Projects", value: "24", icon: ShoppingCart },
  { label: "Reviews", value: "142", icon: MessageSquare },
  { label: "Rating", value: "4.9", icon: Star },
  { label: "Growth", value: "+12%", icon: TrendingUp },
];

export default function ProfilePage() {
  return (
    <PageWrapper>
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <div className="space-y-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <Avatar className="h-24 w-24 ring-4 ring-primary/10">
                  <AvatarImage src="https://api.dicebear.com/9.x/notionists/svg?seed=elena" />
                  <AvatarFallback className="text-2xl">ER</AvatarFallback>
                </Avatar>
                <h2 className="mt-4 text-xl font-bold">Elena Rodriguez</h2>
                <p className="text-sm text-muted-foreground">VP of Engineering</p>
                <Badge className="mt-2 bg-primary/10 text-primary">Admin</Badge>

                <Separator className="my-4 w-full" />

                <div className="w-full space-y-3 text-left text-sm">
                  <div className="flex items-center gap-2.5 text-muted-foreground">
                    <Mail className="h-4 w-4 shrink-0" />
                    <span className="truncate">elena.rodriguez@nexusapp.io</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-muted-foreground">
                    <Phone className="h-4 w-4 shrink-0" />
                    <span>+1 (415) 555-0142</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-muted-foreground">
                    <MapPin className="h-4 w-4 shrink-0" />
                    <span>San Francisco, CA</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-muted-foreground">
                    <Building2 className="h-4 w-4 shrink-0" />
                    <span>Nexus Technologies</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-muted-foreground">
                    <Globe className="h-4 w-4 shrink-0" />
                    <a href="#" className="text-primary hover:underline">elena.dev</a>
                  </div>
                  <div className="flex items-center gap-2.5 text-muted-foreground">
                    <Calendar className="h-4 w-4 shrink-0" />
                    <span>Joined Jan 2023</span>
                  </div>
                </div>

                <Separator className="my-4 w-full" />

                {/* Social Links */}
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon-sm"><ExternalLink className="h-4 w-4" /></Button>
                  <Button variant="outline" size="icon-sm"><AtSign className="h-4 w-4" /></Button>
                  <Button variant="outline" size="icon-sm"><Link2 className="h-4 w-4" /></Button>
                </div>

                <Button className="mt-4 w-full gap-1.5" variant="outline">
                  <Edit className="h-4 w-4" /> Edit Profile
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3">
            {stats.map((stat) => (
              <Card key={stat.label}>
                <CardContent className="flex flex-col items-center justify-center py-4">
                  <stat.icon className="mb-1 h-4 w-4 text-primary" />
                  <p className="text-lg font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* About */}
          <Card>
            <CardHeader>
              <CardTitle>About</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                VP of Engineering at Nexus. Passionate about building scalable systems and mentoring
                junior engineers. With over 15 years of experience in software engineering, I&apos;ve led
                teams across multiple continents and delivered products used by millions. Currently
                focused on modernizing our infrastructure and growing the engineering team from 25 to 50.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Leadership", "System Design", "Kubernetes", "React", "TypeScript", "Node.js", "PostgreSQL", "AWS"].map((skill) => (
                  <Badge key={skill} variant="secondary">{skill}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <Timeline items={timelineItems} />
            </CardContent>
          </Card>
        </div>
      </div>
    </PageWrapper>
  );
}

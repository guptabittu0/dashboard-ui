import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { worldMapStats } from "@/lib/mock-data";
import { Globe } from "lucide-react";

export function WorldMapStats() {
  const total = worldMapStats.reduce((sum, s) => sum + s.revenue, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Globe className="h-4 w-4 text-muted-foreground" />
          Revenue by Country
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {worldMapStats.map((stat) => {
            const pct = (stat.revenue / total) * 100;
            return (
              <div key={stat.code} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-base leading-none">{countryFlag(stat.code)}</span>
                    <span className="text-sm">{stat.country}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {stat.orders} orders
                    </span>
                    <span className="text-sm font-semibold tabular-nums">
                      ${stat.revenue.toLocaleString()}
                    </span>
                  </div>
                </div>
                {/* Progress bar */}
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

// Simple country code to flag emoji converter
function countryFlag(code: string) {
  const offset = 127397;
  return String.fromCodePoint(
    ...[...code.toUpperCase()].map((c) => c.charCodeAt(0) + offset)
  );
}

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AlertCircle, Bell, DoorOpen, Thermometer } from "lucide-react";
import { cn } from "@/lib/utils";

interface Alert {
  id: string;
  type: "critical" | "warning" | "info";
  message: string;
  sensor: string;
  timestamp: string;
  icon: typeof AlertCircle;
}

const alertTypeConfig = {
  critical: {
    badge: "bg-destructive/20 text-destructive border-destructive/30",
    icon: "text-destructive",
  },
  warning: {
    badge: "bg-warning/20 text-warning border-warning/30",
    icon: "text-warning",
  },
  info: {
    badge: "bg-primary/20 text-primary border-primary/30",
    icon: "text-primary",
  },
};

const mockAlerts: Alert[] = [
  {
    id: "1",
    type: "critical",
    message: "Temperature exceeds threshold",
    sensor: "Living Room",
    timestamp: "2 min ago",
    icon: Thermometer,
  },
  {
    id: "2",
    type: "warning",
    message: "Motion detected",
    sensor: "Front Door",
    timestamp: "5 min ago",
    icon: Bell,
  },
  {
    id: "3",
    type: "info",
    message: "Door opened",
    sensor: "Main Entrance",
    timestamp: "10 min ago",
    icon: DoorOpen,
  },
  {
    id: "4",
    type: "warning",
    message: "Motion detected",
    sensor: "Kitchen",
    timestamp: "15 min ago",
    icon: Bell,
  },
];

export const AlertPanel = () => {
  return (
    <Card className="p-6 animate-slide-up">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <AlertCircle className="h-6 w-6 text-primary" />
          Recent Alerts
        </h2>
        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
          {mockAlerts.length} Active
        </Badge>
      </div>

      <ScrollArea className="h-[400px] pr-4">
        <div className="space-y-3">
          {mockAlerts.map((alert, index) => {
            const config = alertTypeConfig[alert.type];
            const Icon = alert.icon;

            return (
              <div
                key={alert.id}
                className={cn(
                  "p-4 rounded-lg border bg-card/50 backdrop-blur-sm transition-all hover:bg-card",
                  "animate-slide-up"
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-3">
                  <div className={cn("p-2 rounded-lg bg-muted/50", config.icon)}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium">{alert.message}</p>
                      <Badge variant="outline" className={cn("text-xs shrink-0", config.badge)}>
                        {alert.type}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>{alert.sensor}</span>
                      <span>•</span>
                      <span>{alert.timestamp}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </Card>
  );
};

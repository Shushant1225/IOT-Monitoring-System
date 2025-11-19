import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SensorCardProps {
  title: string;
  value: string | number;
  unit?: string;
  status: "active" | "inactive" | "warning" | "alert";
  icon: LucideIcon;
  lastUpdate: string;
}

const statusConfig = {
  active: {
    badge: "bg-success/20 text-success border-success/30",
    glow: "shadow-[0_0_20px_hsl(var(--success)/0.3)]",
    label: "Active",
  },
  inactive: {
    badge: "bg-muted text-muted-foreground border-border",
    glow: "",
    label: "Inactive",
  },
  warning: {
    badge: "bg-warning/20 text-warning border-warning/30",
    glow: "shadow-[0_0_20px_hsl(var(--warning)/0.3)]",
    label: "Warning",
  },
  alert: {
    badge: "bg-destructive/20 text-destructive border-destructive/30",
    glow: "shadow-[0_0_20px_hsl(var(--destructive)/0.3)]",
    label: "Alert",
  },
};

export const SensorCard = ({ title, value, unit, status, icon: Icon, lastUpdate }: SensorCardProps) => {
  const config = statusConfig[status];

  return (
    <Card className={cn(
      "p-6 transition-all duration-300 hover:scale-[1.02] animate-slide-up",
      config.glow
    )}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <h3 className="text-lg font-semibold">{title}</h3>
        </div>
        <Badge variant="outline" className={cn("border", config.badge)}>
          {config.label}
        </Badge>
      </div>

      <div className="mb-4">
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold text-foreground">{value}</span>
          {unit && <span className="text-xl text-muted-foreground">{unit}</span>}
        </div>
      </div>

      <div className="text-sm text-muted-foreground">
        Last update: <span className="text-foreground">{lastUpdate}</span>
      </div>
    </Card>
  );
};

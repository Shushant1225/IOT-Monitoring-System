import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertCircle, Thermometer, Activity, DoorOpen, Search, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

interface AlertItem {
  id: string;
  type: "critical" | "warning" | "info";
  title: string;
  description: string;
  sensor: string;
  location: string;
  timestamp: string;
  icon: typeof AlertCircle;
  resolved: boolean;
}

const mockAlerts: AlertItem[] = [
  {
    id: "1",
    type: "critical",
    title: "High Temperature Alert",
    description: "Temperature exceeded 30°C threshold",
    sensor: "Temperature Sensor",
    location: "Living Room",
    timestamp: "2024-11-15 14:23:45",
    icon: Thermometer,
    resolved: false,
  },
  {
    id: "2",
    type: "warning",
    title: "Motion Detected",
    description: "Unexpected motion detected during away mode",
    sensor: "Motion Detector",
    location: "Front Door",
    timestamp: "2024-11-15 13:15:22",
    icon: Activity,
    resolved: false,
  },
  {
    id: "3",
    type: "info",
    title: "Door Opened",
    description: "Main entrance door was opened",
    sensor: "Door Sensor",
    location: "Main Entrance",
    timestamp: "2024-11-15 12:08:10",
    icon: DoorOpen,
    resolved: true,
  },
  {
    id: "4",
    type: "warning",
    title: "Motion Detected",
    description: "Motion detected in kitchen area",
    sensor: "Motion Detector",
    location: "Kitchen",
    timestamp: "2024-11-15 11:45:33",
    icon: Activity,
    resolved: true,
  },
  {
    id: "5",
    type: "critical",
    title: "Low Battery Warning",
    description: "Sensor battery level below 20%",
    sensor: "Temperature Sensor",
    location: "Bedroom",
    timestamp: "2024-11-15 10:30:18",
    icon: AlertCircle,
    resolved: false,
  },
  {
    id: "6",
    type: "info",
    title: "System Update",
    description: "Device firmware updated successfully",
    sensor: "Door Sensor",
    location: "Back Door",
    timestamp: "2024-11-15 09:12:55",
    icon: AlertCircle,
    resolved: true,
  },
];

const alertTypeConfig = {
  critical: {
    badge: "bg-destructive/20 text-destructive border-destructive/30",
    border: "border-destructive/30",
  },
  warning: {
    badge: "bg-warning/20 text-warning border-warning/30",
    border: "border-warning/30",
  },
  info: {
    badge: "bg-primary/20 text-primary border-primary/30",
    border: "border-primary/30",
  },
};

const Alerts = () => {
  const [alerts] = useState<AlertItem[]>(mockAlerts);
  const [filter, setFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAlerts = alerts.filter((alert) => {
    const matchesFilter = filter === "all" || alert.type === filter;
    const matchesSearch = 
      alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const activeAlerts = alerts.filter(a => !a.resolved).length;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-7xl mx-auto p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Alert History</h1>
          <p className="text-muted-foreground">View and manage all system alerts</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <h4 className="text-sm font-medium text-muted-foreground mb-2">Total Alerts</h4>
            <p className="text-3xl font-bold">{alerts.length}</p>
          </Card>
          <Card className="p-6">
            <h4 className="text-sm font-medium text-muted-foreground mb-2">Active</h4>
            <p className="text-3xl font-bold text-destructive">{activeAlerts}</p>
          </Card>
          <Card className="p-6">
            <h4 className="text-sm font-medium text-muted-foreground mb-2">Critical</h4>
            <p className="text-3xl font-bold text-destructive">
              {alerts.filter(a => a.type === "critical" && !a.resolved).length}
            </p>
          </Card>
          <Card className="p-6">
            <h4 className="text-sm font-medium text-muted-foreground mb-2">Resolved</h4>
            <p className="text-3xl font-bold text-success">
              {alerts.filter(a => a.resolved).length}
            </p>
          </Card>
        </div>

        <Card className="p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search alerts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Alerts</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="info">Info</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </Card>

        <div className="space-y-4">
          {filteredAlerts.map((alert, index) => {
            const config = alertTypeConfig[alert.type];
            const Icon = alert.icon;

            return (
              <Card
                key={alert.id}
                className={cn(
                  "p-6 transition-all hover:shadow-lg animate-slide-up",
                  config.border,
                  alert.resolved && "opacity-60"
                )}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className={cn(
                    "p-3 rounded-lg shrink-0",
                    alert.type === "critical" ? "bg-destructive/10" :
                    alert.type === "warning" ? "bg-warning/10" : "bg-primary/10"
                  )}>
                    <Icon className={cn(
                      "h-5 w-5",
                      alert.type === "critical" ? "text-destructive" :
                      alert.type === "warning" ? "text-warning" : "text-primary"
                    )} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <h3 className="font-semibold text-lg mb-1">{alert.title}</h3>
                        <p className="text-muted-foreground text-sm">{alert.description}</p>
                      </div>
                      <Badge variant="outline" className={cn("shrink-0", config.badge)}>
                        {alert.type}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <strong>Sensor:</strong> {alert.sensor}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <strong>Location:</strong> {alert.location}
                      </span>
                      <span>•</span>
                      <span>{alert.timestamp}</span>
                    </div>

                    <div className="flex gap-2">
                      {!alert.resolved ? (
                        <>
                          <Button size="sm" variant="outline">
                            Mark as Resolved
                          </Button>
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                        </>
                      ) : (
                        <Badge variant="outline" className="bg-success/20 text-success border-success/30">
                          Resolved
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default Alerts;

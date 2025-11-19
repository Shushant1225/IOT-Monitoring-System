import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Thermometer, Activity, DoorOpen, Plus, Power, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

interface Device {
  id: string;
  name: string;
  type: "temperature" | "motion" | "door";
  location: string;
  status: "online" | "offline";
  battery: number;
  lastSeen: string;
  icon: typeof Thermometer;
}

const mockDevices: Device[] = [
  {
    id: "1",
    name: "Temperature Sensor",
    type: "temperature",
    location: "Living Room",
    status: "online",
    battery: 85,
    lastSeen: "2 min ago",
    icon: Thermometer,
  },
  {
    id: "2",
    name: "Motion Detector",
    type: "motion",
    location: "Front Door",
    status: "online",
    battery: 72,
    lastSeen: "5 min ago",
    icon: Activity,
  },
  {
    id: "3",
    name: "Door Sensor",
    type: "door",
    location: "Main Entrance",
    status: "online",
    battery: 90,
    lastSeen: "1 min ago",
    icon: DoorOpen,
  },
  {
    id: "4",
    name: "Temperature Sensor",
    type: "temperature",
    location: "Bedroom",
    status: "offline",
    battery: 15,
    lastSeen: "2 hours ago",
    icon: Thermometer,
  },
  {
    id: "5",
    name: "Motion Detector",
    type: "motion",
    location: "Kitchen",
    status: "online",
    battery: 68,
    lastSeen: "3 min ago",
    icon: Activity,
  },
  {
    id: "6",
    name: "Door Sensor",
    type: "door",
    location: "Back Door",
    status: "online",
    battery: 80,
    lastSeen: "4 min ago",
    icon: DoorOpen,
  },
];

const Devices = () => {
  const [devices] = useState<Device[]>(mockDevices);

  const getBatteryColor = (battery: number) => {
    if (battery > 60) return "text-success";
    if (battery > 30) return "text-warning";
    return "text-destructive";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-7xl mx-auto p-6 lg:p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Device Management</h1>
            <p className="text-muted-foreground">Manage and monitor all your IoT devices</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Device
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {devices.map((device, index) => {
            const Icon = device.icon;
            return (
              <Card
                key={device.id}
                className="p-6 hover:shadow-lg transition-all animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "p-2 rounded-lg",
                      device.status === "online" ? "bg-primary/10" : "bg-muted"
                    )}>
                      <Icon className={cn(
                        "h-5 w-5",
                        device.status === "online" ? "text-primary" : "text-muted-foreground"
                      )} />
                    </div>
                    <div>
                      <h3 className="font-semibold">{device.name}</h3>
                      <p className="text-sm text-muted-foreground">{device.location}</p>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className={cn(
                      device.status === "online"
                        ? "bg-success/20 text-success border-success/30"
                        : "bg-muted text-muted-foreground border-border"
                    )}
                  >
                    {device.status}
                  </Badge>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Battery</span>
                    <span className={cn("font-semibold", getBatteryColor(device.battery))}>
                      {device.battery}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Last Seen</span>
                    <span className="font-medium">{device.lastSeen}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 gap-2">
                    <Settings className="h-3 w-3" />
                    Configure
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className={cn(
                      "flex-1 gap-2",
                      device.status === "online"
                        ? "text-destructive hover:text-destructive"
                        : "text-success hover:text-success"
                    )}
                  >
                    <Power className="h-3 w-3" />
                    {device.status === "online" ? "Disable" : "Enable"}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        <Card className="mt-8 p-6">
          <h2 className="text-xl font-semibold mb-4">Device Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">{devices.length}</div>
              <div className="text-sm text-muted-foreground mt-1">Total Devices</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-success">
                {devices.filter(d => d.status === "online").length}
              </div>
              <div className="text-sm text-muted-foreground mt-1">Online</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-destructive">
                {devices.filter(d => d.status === "offline").length}
              </div>
              <div className="text-sm text-muted-foreground mt-1">Offline</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-warning">
                {devices.filter(d => d.battery < 30).length}
              </div>
              <div className="text-sm text-muted-foreground mt-1">Low Battery</div>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default Devices;

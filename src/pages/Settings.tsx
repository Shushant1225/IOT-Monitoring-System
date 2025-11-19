import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bell, User, Wifi, Database } from "lucide-react";
import { toast } from "sonner";

const Settings = () => {
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(true);
  const [autoConnect, setAutoConnect] = useState(true);

  const handleSave = () => {
    toast.success("Settings saved successfully!");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-4xl mx-auto p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Settings</h1>
          <p className="text-muted-foreground">Configure your IoT monitoring system</p>
        </div>

        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="connection">Connection</TabsTrigger>
            <TabsTrigger value="data">Data</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <User className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-semibold">User Information</h2>
              </div>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" defaultValue="John Doe" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" defaultValue="john@example.com" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="location">Home Location</Label>
                  <Input id="location" defaultValue="New York, USA" className="mt-2" />
                </div>
                <Button onClick={handleSave}>Save Changes</Button>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Sensor Thresholds</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="temp-threshold">Temperature Alert (°C)</Label>
                  <Input 
                    id="temp-threshold" 
                    type="number" 
                    defaultValue="30" 
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="motion-sensitivity">Motion Sensitivity</Label>
                  <Input 
                    id="motion-sensitivity" 
                    type="range" 
                    min="1" 
                    max="10" 
                    defaultValue="7" 
                    className="mt-2"
                  />
                </div>
                <Button onClick={handleSave}>Update Thresholds</Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <Bell className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-semibold">Alert Preferences</h2>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label htmlFor="email-notif">Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive alerts via email
                    </p>
                  </div>
                  <Switch
                    id="email-notif"
                    checked={emailNotif}
                    onCheckedChange={setEmailNotif}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label htmlFor="push-notif">Push Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive browser push notifications
                    </p>
                  </div>
                  <Switch
                    id="push-notif"
                    checked={pushNotif}
                    onCheckedChange={setPushNotif}
                  />
                </div>

                <div>
                  <Label htmlFor="notification-email">Notification Email</Label>
                  <Input 
                    id="notification-email" 
                    type="email" 
                    defaultValue="alerts@example.com" 
                    className="mt-2"
                  />
                </div>

                <Button onClick={handleSave}>Save Preferences</Button>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Alert Types</h3>
              <div className="space-y-4">
                {["Critical Alerts", "Warning Alerts", "Info Alerts", "Device Status"].map((type) => (
                  <div key={type} className="flex items-center justify-between">
                    <Label>{type}</Label>
                    <Switch defaultChecked />
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="connection" className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <Wifi className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-semibold">Backend Connection</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="api-endpoint">Flask API Endpoint</Label>
                  <Input 
                    id="api-endpoint" 
                    defaultValue="http://localhost:5000/api" 
                    className="mt-2"
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Python Flask backend URL for data collection
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label htmlFor="auto-connect">Auto-Reconnect</Label>
                    <p className="text-sm text-muted-foreground">
                      Automatically reconnect on connection loss
                    </p>
                  </div>
                  <Switch
                    id="auto-connect"
                    checked={autoConnect}
                    onCheckedChange={setAutoConnect}
                  />
                </div>

                <div>
                  <Label htmlFor="poll-interval">Data Polling Interval (seconds)</Label>
                  <Input 
                    id="poll-interval" 
                    type="number" 
                    defaultValue="5" 
                    className="mt-2"
                  />
                </div>

                <Button onClick={handleSave}>Test Connection</Button>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Connection Status</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <span className="text-success font-semibold">Connected</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Sync:</span>
                  <span>2 minutes ago</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Active Devices:</span>
                  <span>5 devices</span>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="data" className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <Database className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-semibold">Data Management</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <Label>Data Retention Period</Label>
                  <Input 
                    type="number" 
                    defaultValue="30" 
                    className="mt-2"
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Number of days to keep historical data
                  </p>
                </div>

                <div className="pt-4 space-y-3">
                  <Button variant="outline" className="w-full">
                    Export All Data (CSV)
                  </Button>
                  <Button variant="outline" className="w-full">
                    Export All Data (JSON)
                  </Button>
                  <Button variant="outline" className="w-full text-destructive hover:text-destructive">
                    Clear Historical Data
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Storage Statistics</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Records:</span>
                  <span className="font-semibold">15,432</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Storage Used:</span>
                  <span className="font-semibold">2.4 MB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Oldest Record:</span>
                  <span>30 days ago</span>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Settings;

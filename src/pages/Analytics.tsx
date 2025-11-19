import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const temperatureData = [
  { time: "00:00", living: 22, bedroom: 20, kitchen: 23 },
  { time: "04:00", living: 20, bedroom: 19, kitchen: 21 },
  { time: "08:00", living: 23, bedroom: 22, kitchen: 24 },
  { time: "12:00", living: 26, bedroom: 24, kitchen: 27 },
  { time: "16:00", living: 27, bedroom: 25, kitchen: 28 },
  { time: "20:00", living: 24, bedroom: 23, kitchen: 25 },
];

const motionData = [
  { day: "Mon", count: 45 },
  { day: "Tue", count: 52 },
  { day: "Wed", count: 38 },
  { day: "Thu", count: 61 },
  { day: "Fri", count: 48 },
  { day: "Sat", count: 73 },
  { day: "Sun", count: 68 },
];

const doorData = [
  { hour: "6AM", opens: 8 },
  { hour: "9AM", opens: 12 },
  { hour: "12PM", opens: 15 },
  { hour: "3PM", opens: 10 },
  { hour: "6PM", opens: 18 },
  { hour: "9PM", opens: 6 },
];

const Analytics = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-7xl mx-auto p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Analytics & Insights</h1>
          <p className="text-muted-foreground">Detailed historical data and trends analysis</p>
        </div>

        <Tabs defaultValue="temperature" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="temperature">Temperature</TabsTrigger>
            <TabsTrigger value="motion">Motion</TabsTrigger>
            <TabsTrigger value="door">Door Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="temperature" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-6">24-Hour Temperature Trends</h3>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={temperatureData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="time" 
                    stroke="hsl(var(--muted-foreground))"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))"
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      color: 'hsl(var(--foreground))'
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="living" 
                    stroke="hsl(var(--chart-1))"
                    strokeWidth={2}
                    name="Living Room"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="bedroom" 
                    stroke="hsl(var(--chart-2))"
                    strokeWidth={2}
                    name="Bedroom"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="kitchen" 
                    stroke="hsl(var(--chart-3))"
                    strokeWidth={2}
                    name="Kitchen"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6">
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Average Temp</h4>
                <p className="text-3xl font-bold">23.5°C</p>
                <p className="text-xs text-success mt-1">+1.2° from yesterday</p>
              </Card>
              <Card className="p-6">
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Peak Temp</h4>
                <p className="text-3xl font-bold">28°C</p>
                <p className="text-xs text-muted-foreground mt-1">At 4:00 PM</p>
              </Card>
              <Card className="p-6">
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Lowest Temp</h4>
                <p className="text-3xl font-bold">19°C</p>
                <p className="text-xs text-muted-foreground mt-1">At 4:00 AM</p>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="motion" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-6">Weekly Motion Detection</h3>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={motionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="day" 
                    stroke="hsl(var(--muted-foreground))"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))"
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      color: 'hsl(var(--foreground))'
                    }}
                  />
                  <Bar 
                    dataKey="count" 
                    fill="hsl(var(--primary))"
                    radius={[8, 8, 0, 0]}
                    name="Motion Events"
                  />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6">
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Total Events</h4>
                <p className="text-3xl font-bold">385</p>
                <p className="text-xs text-success mt-1">This week</p>
              </Card>
              <Card className="p-6">
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Daily Average</h4>
                <p className="text-3xl font-bold">55</p>
                <p className="text-xs text-muted-foreground mt-1">Events per day</p>
              </Card>
              <Card className="p-6">
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Peak Day</h4>
                <p className="text-3xl font-bold">Saturday</p>
                <p className="text-xs text-muted-foreground mt-1">73 events</p>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="door" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-6">Door Activity Today</h3>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={doorData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="hour" 
                    stroke="hsl(var(--muted-foreground))"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))"
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      color: 'hsl(var(--foreground))'
                    }}
                  />
                  <Bar 
                    dataKey="opens" 
                    fill="hsl(var(--chart-3))"
                    radius={[8, 8, 0, 0]}
                    name="Door Opens"
                  />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6">
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Total Opens</h4>
                <p className="text-3xl font-bold">69</p>
                <p className="text-xs text-success mt-1">Today</p>
              </Card>
              <Card className="p-6">
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Peak Hour</h4>
                <p className="text-3xl font-bold">6PM</p>
                <p className="text-xs text-muted-foreground mt-1">18 opens</p>
              </Card>
              <Card className="p-6">
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Avg Duration</h4>
                <p className="text-3xl font-bold">2.3min</p>
                <p className="text-xs text-muted-foreground mt-1">Per opening</p>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Analytics;

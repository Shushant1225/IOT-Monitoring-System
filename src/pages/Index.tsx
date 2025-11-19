import { useEffect, useState } from "react";
import { Navigation } from "@/components/Navigation";
import { SensorCard } from "@/components/SensorCard";
import { AlertPanel } from "@/components/AlertPanel";
import { SensorChart } from "@/components/SensorChart";
import { Thermometer, Activity, DoorOpen } from "lucide-react";

// Mock data generation
const generateMockData = () => ({
  temperature: Math.floor(Math.random() * 10 + 20),
  motion: Math.random() > 0.5,
  door: Math.random() > 0.7,
});

const generateChartData = () => {
  const hours = ["12AM", "4AM", "8AM", "12PM", "4PM", "8PM"];
  return hours.map(time => ({
    time,
    value: Math.floor(Math.random() * 10 + 20),
  }));
};

const Index = () => {
  const [sensorData, setSensorData] = useState(generateMockData());
  const [chartData] = useState(generateChartData());

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setSensorData(generateMockData());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const currentTime = new Date().toLocaleTimeString();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-7xl mx-auto p-6 lg:p-8 space-y-8">
        {/* Header */}
        <header>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            IoT Smart Home Monitor
          </h1>
          <p className="text-muted-foreground mt-2">Real-time monitoring & alerting system</p>
        </header>

        {/* Sensor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SensorCard
            title="Temperature Sensor"
            value={sensorData.temperature}
            unit="°C"
            status={sensorData.temperature > 28 ? "warning" : "active"}
            icon={Thermometer}
            lastUpdate={currentTime}
          />
          <SensorCard
            title="Motion Sensor"
            value={sensorData.motion ? "Detected" : "Clear"}
            status={sensorData.motion ? "alert" : "active"}
            icon={Activity}
            lastUpdate={currentTime}
          />
          <SensorCard
            title="Door Sensor"
            value={sensorData.door ? "Open" : "Closed"}
            status={sensorData.door ? "warning" : "active"}
            icon={DoorOpen}
            lastUpdate={currentTime}
          />
        </div>

        {/* Charts and Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <SensorChart
              title="Temperature History (24h)"
              data={chartData}
              color="hsl(var(--chart-1))"
            />
          </div>
          <AlertPanel />
        </div>

        {/* Footer Info */}
        <footer className="text-center text-sm text-muted-foreground border-t border-border pt-6">
          <p>IoT Smart Home Monitoring System - System Design Minor Project</p>
          <p className="mt-1">Real-time telemetry collection and alerting platform</p>
        </footer>
      </main>
    </div>
  );
};

export default Index;

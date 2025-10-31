import PerformanceChart from "@/components/PerformanceChart";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { useState } from "react";

export default function Analytics() {
  const [timeRange, setTimeRange] = useState("last30");

  //todo: remove mock functionality
  const mockTrendData = [
    { name: 'Week 1', goals: 2, assists: 1, possession: 58, passingAccuracy: 82 },
    { name: 'Week 2', goals: 3, assists: 2, possession: 62, passingAccuracy: 85 },
    { name: 'Week 3', goals: 1, assists: 1, possession: 54, passingAccuracy: 79 },
    { name: 'Week 4', goals: 4, assists: 3, possession: 65, passingAccuracy: 88 },
    { name: 'Week 5', goals: 2, assists: 2, possession: 60, passingAccuracy: 83 },
    { name: 'Week 6', goals: 3, assists: 1, possession: 58, passingAccuracy: 81 },
  ];

  const mockResultsData = [
    { name: 'Home', wins: 45, draws: 12, losses: 8 },
    { name: 'Away', wins: 38, draws: 10, losses: 15 },
    { name: 'Neutral', wins: 21, draws: 6, losses: 1 },
  ];

  const mockOpponentStrength = [
    { name: 'Elite', wins: 15, losses: 18 },
    { name: 'Strong', wins: 38, losses: 5 },
    { name: 'Average', wins: 42, losses: 1 },
    { name: 'Weak', wins: 9, losses: 0 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold uppercase tracking-wide mb-2">
            Analytics
          </h1>
          <p className="text-muted-foreground">
            Deep dive into your performance metrics
          </p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-full sm:w-48" data-testid="select-time-range">
            <SelectValue placeholder="Select time range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="last7">Last 7 Days</SelectItem>
            <SelectItem value="last30">Last 30 Days</SelectItem>
            <SelectItem value="last90">Last 90 Days</SelectItem>
            <SelectItem value="all">All Time</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PerformanceChart
          title="Goals & Assists Trend"
          data={mockTrendData}
          lines={[
            { dataKey: 'goals', stroke: 'hsl(var(--chart-1))', name: 'Goals' },
            { dataKey: 'assists', stroke: 'hsl(var(--chart-2))', name: 'Assists' },
          ]}
        />
        <PerformanceChart
          title="Possession & Passing"
          data={mockTrendData}
          lines={[
            { dataKey: 'possession', stroke: 'hsl(var(--chart-4))', name: 'Possession %' },
            { dataKey: 'passingAccuracy', stroke: 'hsl(var(--chart-3))', name: 'Passing %' },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="font-display font-semibold text-xl mb-6 uppercase tracking-wide">
            Results by Venue
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockResultsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="name" 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--popover))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                }}
              />
              <Legend />
              <Bar dataKey="wins" fill="hsl(var(--chart-1))" name="Wins" />
              <Bar dataKey="draws" fill="hsl(var(--chart-4))" name="Draws" />
              <Bar dataKey="losses" fill="hsl(var(--destructive))" name="Losses" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="font-display font-semibold text-xl mb-6 uppercase tracking-wide">
            Performance vs Opponent Strength
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockOpponentStrength}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="name" 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--popover))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                }}
              />
              <Legend />
              <Bar dataKey="wins" fill="hsl(var(--chart-1))" name="Wins" />
              <Bar dataKey="losses" fill="hsl(var(--destructive))" name="Losses" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="font-display font-semibold text-xl mb-4 uppercase tracking-wide">
          Key Performance Indicators
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">
              Avg Goals/Match
            </p>
            <p className="text-3xl font-bold font-display">2.4</p>
            <p className="text-xs text-muted-foreground mt-1">+0.3 vs last period</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">
              Avg Possession
            </p>
            <p className="text-3xl font-bold font-display">58%</p>
            <p className="text-xs text-muted-foreground mt-1">-2.1% vs last period</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">
              Clean Sheets
            </p>
            <p className="text-3xl font-bold font-display">42%</p>
            <p className="text-xs text-muted-foreground mt-1">+5% vs last period</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">
              Shot Accuracy
            </p>
            <p className="text-3xl font-bold font-display">68%</p>
            <p className="text-xs text-muted-foreground mt-1">+2% vs last period</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

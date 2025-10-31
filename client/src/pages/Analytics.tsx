import PerformanceChart from "@/components/PerformanceChart";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Match } from "@shared/schema";
import { Loader2 } from "lucide-react";

interface Stats {
  totalMatches: number;
  wins: number;
  draws: number;
  losses: number;
  winRate: number;
  totalGoals: number;
  totalAssists: number;
  avgGoalsPerMatch: number;
  avgPossession: number;
  avgPassingAccuracy: number;
}

export default function Analytics() {
  const [timeRange, setTimeRange] = useState("all");

  const { data: matches = [], isLoading: matchesLoading } = useQuery<Match[]>({
    queryKey: ["/api/matches"],
  });

  const { data: stats, isLoading: statsLoading } = useQuery<Stats>({
    queryKey: ["/api/stats"],
  });

  const filterMatchesByTimeRange = (matches: Match[]) => {
    const now = new Date();
    const cutoffDate = new Date();

    switch (timeRange) {
      case "last7":
        cutoffDate.setDate(now.getDate() - 7);
        break;
      case "last30":
        cutoffDate.setDate(now.getDate() - 30);
        break;
      case "last90":
        cutoffDate.setDate(now.getDate() - 90);
        break;
      default:
        return matches;
    }

    return matches.filter(m => new Date(m.date) >= cutoffDate);
  };

  const filteredMatches = filterMatchesByTimeRange(matches);

  const trendData = filteredMatches.slice(0, 10).reverse().map((match, index) => ({
    name: `M${index + 1}`,
    goals: match.goals,
    assists: match.assists,
    possession: match.possession,
    passingAccuracy: match.passingAccuracy,
  }));

  const resultsData = [
    {
      name: 'Overall',
      wins: filteredMatches.filter(m => m.result === 'win').length,
      draws: filteredMatches.filter(m => m.result === 'draw').length,
      losses: filteredMatches.filter(m => m.result === 'loss').length,
    },
  ];

  const shotAccuracyData = filteredMatches.slice(0, 10).reverse().map((match, index) => ({
    name: `M${index + 1}`,
    accuracy: match.shotsOnTarget > 0 ? Math.round((match.shotsOnTarget / match.shots) * 100) : 0,
  }));

  if (matchesLoading || statsLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!stats || stats.totalMatches === 0) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="font-display text-4xl font-bold uppercase tracking-wide mb-2">
            Analytics
          </h1>
          <p className="text-muted-foreground">
            Deep dive into your performance metrics
          </p>
        </div>
        <Card className="p-12 text-center">
          <h2 className="font-display text-2xl font-semibold mb-2">
            No Data Available
          </h2>
          <p className="text-muted-foreground">
            Record matches to see detailed analytics and performance trends
          </p>
        </Card>
      </div>
    );
  }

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

      {trendData.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PerformanceChart
            title="Goals & Assists Trend"
            data={trendData}
            lines={[
              { dataKey: 'goals', stroke: 'hsl(var(--chart-1))', name: 'Goals' },
              { dataKey: 'assists', stroke: 'hsl(var(--chart-2))', name: 'Assists' },
            ]}
          />
          <PerformanceChart
            title="Possession & Passing"
            data={trendData}
            lines={[
              { dataKey: 'possession', stroke: 'hsl(var(--chart-4))', name: 'Possession %' },
              { dataKey: 'passingAccuracy', stroke: 'hsl(var(--chart-3))', name: 'Passing %' },
            ]}
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {resultsData.length > 0 && (
          <Card className="p-6">
            <h3 className="font-display font-semibold text-xl mb-6 uppercase tracking-wide">
              Match Results Distribution
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={resultsData}>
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
        )}

        {shotAccuracyData.length > 0 && (
          <Card className="p-6">
            <h3 className="font-display font-semibold text-xl mb-6 uppercase tracking-wide">
              Shot Accuracy Trend
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={shotAccuracyData}>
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
                <Bar dataKey="accuracy" fill="hsl(var(--chart-2))" name="Shot Accuracy %" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        )}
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
            <p className="text-3xl font-bold font-display">{stats.avgGoalsPerMatch}</p>
            <p className="text-xs text-muted-foreground mt-1">{stats.totalGoals} total goals</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">
              Avg Possession
            </p>
            <p className="text-3xl font-bold font-display">{stats.avgPossession}%</p>
            <p className="text-xs text-muted-foreground mt-1">Ball control</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">
              Win Rate
            </p>
            <p className="text-3xl font-bold font-display">{stats.winRate}%</p>
            <p className="text-xs text-muted-foreground mt-1">{stats.wins} victories</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">
              Pass Accuracy
            </p>
            <p className="text-3xl font-bold font-display">{stats.avgPassingAccuracy}%</p>
            <p className="text-xs text-muted-foreground mt-1">Avg completion</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

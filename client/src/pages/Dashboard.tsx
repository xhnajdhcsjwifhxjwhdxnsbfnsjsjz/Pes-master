import StatCard from "@/components/StatCard";
import MatchCard from "@/components/MatchCard";
import InsightCard from "@/components/InsightCard";
import PerformanceChart from "@/components/PerformanceChart";
import MatchEntryDialog from "@/components/MatchEntryDialog";
import { Trophy, Target, TrendingUp, Zap } from "lucide-react";

export default function Dashboard() {
  //todo: remove mock functionality
  const mockStats = [
    { label: "Win Rate", value: "67%", trend: "up" as const, trendValue: "+5.2%" },
    { label: "Goals/Match", value: "2.4", trend: "up" as const, trendValue: "+0.3" },
    { label: "Possession", value: "58%", trend: "down" as const, trendValue: "-2.1%" },
    { label: "Pass Accuracy", value: "83%", trend: "up" as const, trendValue: "+1.8%" },
  ];

  const mockMatches = [
    {
      id: "1",
      date: "Oct 30, 2025",
      opponent: "FC Barcelona",
      score: "3-1",
      result: "win" as const,
      possession: 62,
      goals: 2,
      assists: 1,
    },
    {
      id: "2",
      date: "Oct 28, 2025",
      opponent: "Real Madrid",
      score: "1-2",
      result: "loss" as const,
      possession: 48,
      goals: 1,
      assists: 0,
    },
    {
      id: "3",
      date: "Oct 26, 2025",
      opponent: "Bayern Munich",
      score: "2-2",
      result: "draw" as const,
      possession: 55,
      goals: 1,
      assists: 1,
    },
  ];

  const mockChartData = [
    { name: 'Week 1', goals: 2, assists: 1, possession: 58 },
    { name: 'Week 2', goals: 3, assists: 2, possession: 62 },
    { name: 'Week 3', goals: 1, assists: 1, possession: 54 },
    { name: 'Week 4', goals: 4, assists: 3, possession: 65 },
    { name: 'Week 5', goals: 2, assists: 2, possession: 60 },
    { name: 'Week 6', goals: 3, assists: 1, possession: 58 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold uppercase tracking-wide mb-2">
            Dashboard
          </h1>
          <p className="text-muted-foreground">
            Track your eFootball performance and improve your game
          </p>
        </div>
        <MatchEntryDialog />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {mockStats.map((stat, index) => (
          <StatCard
            key={index}
            label={stat.label}
            value={stat.value}
            trend={stat.trend}
            trendValue={stat.trendValue}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PerformanceChart
          title="Goals & Assists Trend"
          data={mockChartData}
          lines={[
            { dataKey: 'goals', stroke: 'hsl(var(--chart-1))', name: 'Goals' },
            { dataKey: 'assists', stroke: 'hsl(var(--chart-2))', name: 'Assists' },
          ]}
        />
        <PerformanceChart
          title="Possession Over Time"
          data={mockChartData}
          lines={[
            { dataKey: 'possession', stroke: 'hsl(var(--chart-4))', name: 'Possession %' },
          ]}
        />
      </div>

      <div>
        <h2 className="font-display text-2xl font-semibold uppercase tracking-wide mb-4">
          Recent Matches
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockMatches.map((match) => (
            <MatchCard
              key={match.id}
              date={match.date}
              opponent={match.opponent}
              score={match.score}
              result={match.result}
              possession={match.possession}
              goals={match.goals}
              assists={match.assists}
              onClick={() => console.log(`Viewing match: ${match.opponent}`)}
            />
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-display text-2xl font-semibold uppercase tracking-wide mb-4">
          Personalized Insights
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <InsightCard
            icon={Target}
            title="Improve Shot Accuracy"
            description="Your shooting accuracy is below average"
            insight="Focus on taking shots from inside the box. Your conversion rate is 12% higher when shooting from 15 yards or closer."
          />
          <InsightCard
            icon={TrendingUp}
            title="Possession Dominance"
            description="You excel at maintaining possession"
            insight="You win 78% of matches where you have over 55% possession. Keep controlling the midfield!"
          />
          <InsightCard
            icon={Zap}
            title="Fast Start Strategy"
            description="Early goals increase win probability"
            insight="When you score in the first 15 minutes, your win rate jumps to 82%. Try more aggressive early tactics."
          />
        </div>
      </div>
    </div>
  );
}

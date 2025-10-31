import StatCard from "@/components/StatCard";
import MatchCard from "@/components/MatchCard";
import InsightCard from "@/components/InsightCard";
import PerformanceChart from "@/components/PerformanceChart";
import MatchEntryDialog from "@/components/MatchEntryDialog";
import { Trophy, Target, TrendingUp, Zap, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Match } from "@shared/schema";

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

export default function Dashboard() {
  const { data: matches = [], isLoading: matchesLoading } = useQuery<Match[]>({
    queryKey: ["/api/matches"],
  });

  const { data: stats, isLoading: statsLoading } = useQuery<Stats>({
    queryKey: ["/api/stats"],
  });

  const recentMatches = matches.slice(0, 3);

  const chartData = matches.slice(0, 10).reverse().map((match, index) => ({
    name: `Match ${index + 1}`,
    goals: match.goals,
    assists: match.assists,
    possession: match.possession,
  }));

  const getInsights = () => {
    if (!stats || stats.totalMatches === 0) return [];

    const insights = [];

    if (stats.avgGoalsPerMatch < 2) {
      insights.push({
        icon: Target,
        title: "Improve Scoring Rate",
        description: "Your scoring average is below optimal",
        insight: `With ${stats.avgGoalsPerMatch.toFixed(1)} goals per match, try being more aggressive in the final third. Look for passing opportunities in the box.`,
      });
    }

    if (stats.winRate >= 60) {
      insights.push({
        icon: TrendingUp,
        title: "Excellent Win Rate",
        description: "You're performing above average",
        insight: `Your ${stats.winRate}% win rate is outstanding! Keep using your current tactics and formation.`,
      });
    }

    if (stats.avgPossession >= 55) {
      insights.push({
        icon: Zap,
        title: "Possession Dominance",
        description: "You excel at controlling the game",
        insight: `With ${stats.avgPossession}% average possession, you're dominating midfield. This creates more scoring opportunities.`,
      });
    } else if (stats.avgPossession < 45) {
      insights.push({
        icon: Zap,
        title: "Increase Ball Control",
        description: "Your possession stats need improvement",
        insight: `Try focusing on shorter passes and patient build-up play to improve your ${stats.avgPossession}% possession average.`,
      });
    }

    return insights.slice(0, 3);
  };

  if (matchesLoading || statsLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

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

      {stats && stats.totalMatches > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Win Rate"
              value={`${stats.winRate}%`}
              trend={stats.winRate >= 50 ? "up" : "down"}
              trendValue={`${stats.wins}W-${stats.draws}D-${stats.losses}L`}
            />
            <StatCard
              label="Goals/Match"
              value={stats.avgGoalsPerMatch}
              trend={stats.avgGoalsPerMatch >= 2 ? "up" : "neutral"}
              trendValue={`${stats.totalGoals} total`}
            />
            <StatCard
              label="Possession"
              value={`${stats.avgPossession}%`}
              trend={stats.avgPossession >= 50 ? "up" : "down"}
            />
            <StatCard
              label="Pass Accuracy"
              value={`${stats.avgPassingAccuracy}%`}
              trend={stats.avgPassingAccuracy >= 80 ? "up" : "neutral"}
            />
          </div>

          {chartData.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <PerformanceChart
                title="Goals & Assists Trend"
                data={chartData}
                lines={[
                  { dataKey: 'goals', stroke: 'hsl(var(--chart-1))', name: 'Goals' },
                  { dataKey: 'assists', stroke: 'hsl(var(--chart-2))', name: 'Assists' },
                ]}
              />
              <PerformanceChart
                title="Possession Over Time"
                data={chartData}
                lines={[
                  { dataKey: 'possession', stroke: 'hsl(var(--chart-4))', name: 'Possession %' },
                ]}
              />
            </div>
          )}

          {recentMatches.length > 0 && (
            <div>
              <h2 className="font-display text-2xl font-semibold uppercase tracking-wide mb-4">
                Recent Matches
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {recentMatches.map((match) => (
                  <MatchCard
                    key={match.id}
                    date={new Date(match.date).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                    opponent={match.opponent}
                    score={`${match.yourScore}-${match.opponentScore}`}
                    result={match.result as "win" | "loss" | "draw"}
                    possession={match.possession}
                    goals={match.goals}
                    assists={match.assists}
                    onClick={() => console.log(`Viewing match: ${match.opponent}`)}
                  />
                ))}
              </div>
            </div>
          )}

          {getInsights().length > 0 && (
            <div>
              <h2 className="font-display text-2xl font-semibold uppercase tracking-wide mb-4">
                Personalized Insights
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {getInsights().map((insight, index) => (
                  <InsightCard
                    key={index}
                    icon={insight.icon}
                    title={insight.title}
                    description={insight.description}
                    insight={insight.insight}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-16">
          <Trophy className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <h2 className="font-display text-2xl font-semibold mb-2">
            No Matches Recorded Yet
          </h2>
          <p className="text-muted-foreground mb-6">
            Start tracking your eFootball performance by recording your first match
          </p>
          <MatchEntryDialog />
        </div>
      )}
    </div>
  );
}

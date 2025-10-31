import PlayerProfile from "@/components/PlayerProfile";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Award, Target, Flame, Loader2 } from "lucide-react";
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

export default function Profile() {
  const { data: matches = [], isLoading: matchesLoading } = useQuery<Match[]>({
    queryKey: ["/api/matches"],
  });

  const { data: stats, isLoading: statsLoading } = useQuery<Stats>({
    queryKey: ["/api/stats"],
  });

  const getRank = (winRate: number) => {
    if (winRate >= 70) return "Elite Champion";
    if (winRate >= 60) return "Elite Competitor";
    if (winRate >= 50) return "Skilled Player";
    if (winRate >= 40) return "Rising Star";
    return "Developing Talent";
  };

  const getAchievements = () => {
    if (!stats) return [];

    return [
      { 
        id: 1, 
        name: "Century Maker", 
        description: "Win 100 matches", 
        icon: Trophy, 
        unlocked: stats.wins >= 100 
      },
      { 
        id: 2, 
        name: "Goal Machine", 
        description: "Score 300+ goals", 
        icon: Target, 
        unlocked: stats.totalGoals >= 300 
      },
      { 
        id: 3, 
        name: "Win Streak", 
        description: "Win 10 matches in a row", 
        icon: Flame, 
        unlocked: false 
      },
      { 
        id: 4, 
        name: "Perfect Season", 
        description: "Win all matches in a month", 
        icon: Award, 
        unlocked: false 
      },
    ];
  };

  const recentMatches = matches.slice(0, 5);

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
            Player Profile
          </h1>
          <p className="text-muted-foreground">
            Your career statistics and achievements
          </p>
        </div>
        <Card className="p-12 text-center">
          <Trophy className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <h2 className="font-display text-2xl font-semibold mb-2">
            Build Your Legacy
          </h2>
          <p className="text-muted-foreground">
            Start recording matches to build your player profile and unlock achievements
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-4xl font-bold uppercase tracking-wide mb-2">
          Player Profile
        </h1>
        <p className="text-muted-foreground">
          Your career statistics and achievements
        </p>
      </div>

      <PlayerProfile
        name="Player"
        rank={getRank(stats.winRate)}
        stats={{
          totalMatches: stats.totalMatches,
          wins: stats.wins,
          draws: stats.draws,
          losses: stats.losses,
          totalGoals: stats.totalGoals,
          totalAssists: stats.totalAssists,
          winRate: stats.winRate,
          avgPossession: stats.avgPossession,
        }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="font-display text-xl font-semibold uppercase tracking-wide mb-4">
            Achievements
          </h2>
          <div className="space-y-3">
            {getAchievements().map((achievement) => (
              <div
                key={achievement.id}
                className={`flex items-center gap-4 p-3 rounded-md ${
                  achievement.unlocked ? 'bg-primary/10' : 'bg-muted/30 opacity-60'
                }`}
              >
                <div className={`w-12 h-12 rounded-md flex items-center justify-center ${
                  achievement.unlocked ? 'bg-primary/20' : 'bg-muted'
                }`}>
                  <achievement.icon className={`w-6 h-6 ${
                    achievement.unlocked ? 'text-primary' : 'text-muted-foreground'
                  }`} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{achievement.name}</h3>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </div>
                {achievement.unlocked && (
                  <Badge variant="default" className="font-display text-xs">
                    Unlocked
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-display text-xl font-semibold uppercase tracking-wide mb-4">
            Recent Form
          </h2>
          {recentMatches.length > 0 ? (
            <>
              <div className="space-y-3">
                {recentMatches.map((match, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-md bg-accent/50"
                  >
                    <div className="flex items-center gap-3">
                      <Badge
                        variant={
                          match.result === "win"
                            ? "default"
                            : match.result === "loss"
                            ? "destructive"
                            : "secondary"
                        }
                        className="font-display w-8 h-8 rounded-full flex items-center justify-center p-0"
                      >
                        {match.result[0].toUpperCase()}
                      </Badge>
                      <div>
                        <p className="font-semibold">vs {match.opponent}</p>
                        <p className="text-sm text-muted-foreground">
                          {match.yourScore}-{match.opponentScore}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Last {recentMatches.length} matches:</span>
                  <div className="flex gap-1">
                    {recentMatches.map((match, index) => (
                      <div
                        key={index}
                        className={`w-6 h-6 rounded-sm flex items-center justify-center text-xs font-bold ${
                          match.result === "win"
                            ? "bg-primary text-primary-foreground"
                            : match.result === "loss"
                            ? "bg-destructive text-destructive-foreground"
                            : "bg-secondary text-secondary-foreground"
                        }`}
                      >
                        {match.result[0].toUpperCase()}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <p className="text-muted-foreground text-center py-8">
              No recent matches
            </p>
          )}
        </Card>
      </div>
    </div>
  );
}

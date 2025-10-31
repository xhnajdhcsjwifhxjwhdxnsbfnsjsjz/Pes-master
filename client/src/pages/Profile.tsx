import PlayerProfile from "@/components/PlayerProfile";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Award, Target, Flame } from "lucide-react";

export default function Profile() {
  //todo: remove mock functionality
  const mockPlayerStats = {
    totalMatches: 156,
    wins: 104,
    draws: 28,
    losses: 24,
    totalGoals: 312,
    totalAssists: 189,
    winRate: 67,
    avgPossession: 58,
  };

  const mockAchievements = [
    { id: 1, name: "Century Maker", description: "Win 100 matches", icon: Trophy, unlocked: true },
    { id: 2, name: "Goal Machine", description: "Score 300+ goals", icon: Target, unlocked: true },
    { id: 3, name: "Win Streak", description: "Win 10 matches in a row", icon: Flame, unlocked: true },
    { id: 4, name: "Perfect Season", description: "Win all matches in a month", icon: Award, unlocked: false },
  ];

  const mockRecentForm = [
    { result: "W", opponent: "FC Barcelona", score: "3-1" },
    { result: "L", opponent: "Real Madrid", score: "1-2" },
    { result: "D", opponent: "Bayern Munich", score: "2-2" },
    { result: "W", opponent: "PSG", score: "4-1" },
    { result: "W", opponent: "Man City", score: "2-0" },
  ];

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
        name="Alex Rodriguez"
        rank="Elite Competitor"
        stats={mockPlayerStats}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="font-display text-xl font-semibold uppercase tracking-wide mb-4">
            Achievements
          </h2>
          <div className="space-y-3">
            {mockAchievements.map((achievement) => (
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
          <div className="space-y-3">
            {mockRecentForm.map((match, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-md bg-accent/50"
              >
                <div className="flex items-center gap-3">
                  <Badge
                    variant={
                      match.result === "W"
                        ? "default"
                        : match.result === "L"
                        ? "destructive"
                        : "secondary"
                    }
                    className="font-display w-8 h-8 rounded-full flex items-center justify-center p-0"
                  >
                    {match.result}
                  </Badge>
                  <div>
                    <p className="font-semibold">vs {match.opponent}</p>
                    <p className="text-sm text-muted-foreground">{match.score}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Last 5 matches:</span>
              <div className="flex gap-1">
                {mockRecentForm.map((match, index) => (
                  <div
                    key={index}
                    className={`w-6 h-6 rounded-sm flex items-center justify-center text-xs font-bold ${
                      match.result === "W"
                        ? "bg-primary text-primary-foreground"
                        : match.result === "L"
                        ? "bg-destructive text-destructive-foreground"
                        : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {match.result}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

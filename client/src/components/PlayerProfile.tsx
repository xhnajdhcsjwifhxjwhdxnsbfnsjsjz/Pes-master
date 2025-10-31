import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface PlayerStats {
  totalMatches: number;
  wins: number;
  draws: number;
  losses: number;
  totalGoals: number;
  totalAssists: number;
  winRate: number;
  avgPossession: number;
}

interface PlayerProfileProps {
  name: string;
  avatar?: string;
  rank: string;
  stats: PlayerStats;
}

export default function PlayerProfile({ name, avatar, rank, stats }: PlayerProfileProps) {
  return (
    <Card className="p-6">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex flex-col items-center md:items-start gap-4">
          <Avatar className="w-24 h-24">
            <AvatarImage src={avatar} alt={name} />
            <AvatarFallback className="text-2xl font-display">
              {name.split(" ").map((n) => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <div className="text-center md:text-left">
            <h2 className="font-display text-2xl font-bold mb-1">{name}</h2>
            <Badge variant="default" className="font-display">
              {rank}
            </Badge>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center md:text-left">
            <p className="text-3xl font-bold font-display text-foreground">
              {stats.totalMatches}
            </p>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">
              Matches
            </p>
          </div>
          <div className="text-center md:text-left">
            <p className="text-3xl font-bold font-display text-primary">
              {stats.wins}
            </p>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">
              Wins
            </p>
          </div>
          <div className="text-center md:text-left">
            <p className="text-3xl font-bold font-display text-foreground">
              {stats.totalGoals}
            </p>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">
              Goals
            </p>
          </div>
          <div className="text-center md:text-left">
            <p className="text-3xl font-bold font-display text-foreground">
              {stats.totalAssists}
            </p>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">
              Assists
            </p>
          </div>
          <div className="text-center md:text-left">
            <p className="text-3xl font-bold font-display text-foreground">
              {stats.winRate}%
            </p>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">
              Win Rate
            </p>
          </div>
          <div className="text-center md:text-left">
            <p className="text-3xl font-bold font-display text-foreground">
              {stats.draws}
            </p>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">
              Draws
            </p>
          </div>
          <div className="text-center md:text-left">
            <p className="text-3xl font-bold font-display text-foreground">
              {stats.losses}
            </p>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">
              Losses
            </p>
          </div>
          <div className="text-center md:text-left">
            <p className="text-3xl font-bold font-display text-foreground">
              {stats.avgPossession}%
            </p>
            <p className="text-sm text-muted-foreground uppercase tracking-wider">
              Avg Possession
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}

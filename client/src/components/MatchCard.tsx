import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronRight } from "lucide-react";

interface MatchCardProps {
  date: string;
  opponent: string;
  score: string;
  result: "win" | "loss" | "draw";
  possession: number;
  goals: number;
  assists: number;
  onClick?: () => void;
}

export default function MatchCard({
  date,
  opponent,
  score,
  result,
  possession,
  goals,
  assists,
  onClick,
}: MatchCardProps) {
  const resultColors = {
    win: "border-l-primary",
    loss: "border-l-destructive",
    draw: "border-l-muted-foreground",
  };

  const resultLabels = {
    win: "WIN",
    loss: "LOSS",
    draw: "DRAW",
  };

  const resultBadgeVariants = {
    win: "default" as const,
    loss: "destructive" as const,
    draw: "secondary" as const,
  };

  return (
    <Card
      className={`p-4 border-l-4 ${resultColors[result]} hover-elevate cursor-pointer`}
      onClick={onClick}
      data-testid={`card-match-${opponent.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant={resultBadgeVariants[result]} className="font-display text-xs">
              {resultLabels[result]}
            </Badge>
            <span className="text-xs text-muted-foreground">{date}</span>
          </div>
          <h3 className="font-display font-semibold text-lg mb-1 truncate">
            vs {opponent}
          </h3>
          <p className="text-2xl font-bold font-display text-foreground mb-3">
            {score}
          </p>
          <div className="flex items-center gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Possession: </span>
              <span className="font-semibold">{possession}%</span>
            </div>
            <div>
              <span className="text-muted-foreground">G: </span>
              <span className="font-semibold">{goals}</span>
            </div>
            <div>
              <span className="text-muted-foreground">A: </span>
              <span className="font-semibold">{assists}</span>
            </div>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
      </div>
    </Card>
  );
}

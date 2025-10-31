import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface InsightCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  insight: string;
}

export default function InsightCard({ icon: Icon, title, description, insight }: InsightCardProps) {
  return (
    <Card className="p-6 hover-elevate">
      <div className="flex gap-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
            <Icon className="w-6 h-6 text-primary" />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-lg mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground mb-3">{description}</p>
          <div className="bg-accent/50 rounded-md p-3 border-l-2 border-primary">
            <p className="text-sm font-medium">{insight}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}

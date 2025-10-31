import { Card } from "@/components/ui/card";
import { ArrowUp, ArrowDown, Minus } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  icon?: React.ReactNode;
}

export default function StatCard({ label, value, trend, trendValue, icon }: StatCardProps) {
  return (
    <Card className="p-6 hover-elevate">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-2">
            {label}
          </p>
          <p className="text-4xl font-bold font-display text-foreground">
            {value}
          </p>
          {trendValue && (
            <div className="flex items-center gap-1 mt-2">
              {trend === "up" && <ArrowUp className="w-4 h-4 text-primary" />}
              {trend === "down" && <ArrowDown className="w-4 h-4 text-destructive" />}
              {trend === "neutral" && <Minus className="w-4 h-4 text-muted-foreground" />}
              <span
                className={`text-sm font-medium ${
                  trend === "up"
                    ? "text-primary"
                    : trend === "down"
                    ? "text-destructive"
                    : "text-muted-foreground"
                }`}
              >
                {trendValue}
              </span>
            </div>
          )}
        </div>
        {icon && (
          <div className="text-muted-foreground opacity-50">
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
}

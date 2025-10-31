import InsightCard from '../InsightCard';
import { Target, TrendingUp, Shield } from 'lucide-react';

export default function InsightCardExample() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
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
        icon={Shield}
        title="Defensive Stability"
        description="Strong defensive performance"
        insight="Your clean sheet rate of 42% is excellent. Continue using counter-attacking tactics when leading."
      />
    </div>
  );
}

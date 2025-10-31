import StatCard from '../StatCard';
import { Trophy } from 'lucide-react';

export default function StatCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
      <StatCard
        label="Win Rate"
        value="67%"
        trend="up"
        trendValue="+5.2%"
      />
      <StatCard
        label="Goals/Match"
        value="2.4"
        trend="up"
        trendValue="+0.3"
        icon={<Trophy className="w-8 h-8" />}
      />
      <StatCard
        label="Possession"
        value="58%"
        trend="down"
        trendValue="-2.1%"
      />
      <StatCard
        label="Total Matches"
        value="156"
        trend="neutral"
      />
    </div>
  );
}

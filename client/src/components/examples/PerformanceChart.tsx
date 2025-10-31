import PerformanceChart from '../PerformanceChart';

export default function PerformanceChartExample() {
  const data = [
    { name: 'Week 1', goals: 2, assists: 1, possession: 58 },
    { name: 'Week 2', goals: 3, assists: 2, possession: 62 },
    { name: 'Week 3', goals: 1, assists: 1, possession: 54 },
    { name: 'Week 4', goals: 4, assists: 3, possession: 65 },
    { name: 'Week 5', goals: 2, assists: 2, possession: 60 },
    { name: 'Week 6', goals: 3, assists: 1, possession: 58 },
  ];

  return (
    <div className="p-4">
      <PerformanceChart
        title="Goals & Assists Trend"
        data={data}
        lines={[
          { dataKey: 'goals', stroke: 'hsl(var(--chart-1))', name: 'Goals' },
          { dataKey: 'assists', stroke: 'hsl(var(--chart-2))', name: 'Assists' },
        ]}
      />
    </div>
  );
}

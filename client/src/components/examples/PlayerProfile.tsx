import PlayerProfile from '../PlayerProfile';

export default function PlayerProfileExample() {
  return (
    <div className="p-4">
      <PlayerProfile
        name="Alex Rodriguez"
        rank="Elite Competitor"
        stats={{
          totalMatches: 156,
          wins: 104,
          draws: 28,
          losses: 24,
          totalGoals: 312,
          totalAssists: 189,
          winRate: 67,
          avgPossession: 58,
        }}
      />
    </div>
  );
}

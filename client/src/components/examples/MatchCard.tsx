import MatchCard from '../MatchCard';

export default function MatchCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      <MatchCard
        date="Oct 30, 2025"
        opponent="FC Barcelona"
        score="3-1"
        result="win"
        possession={62}
        goals={2}
        assists={1}
        onClick={() => console.log('Match clicked')}
      />
      <MatchCard
        date="Oct 28, 2025"
        opponent="Real Madrid"
        score="1-2"
        result="loss"
        possession={48}
        goals={1}
        assists={0}
        onClick={() => console.log('Match clicked')}
      />
      <MatchCard
        date="Oct 26, 2025"
        opponent="Bayern Munich"
        score="2-2"
        result="draw"
        possession={55}
        goals={1}
        assists={1}
        onClick={() => console.log('Match clicked')}
      />
    </div>
  );
}

import MatchCard from "@/components/MatchCard";
import MatchEntryDialog from "@/components/MatchEntryDialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";
import { useState } from "react";

export default function Matches() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterResult, setFilterResult] = useState("all");

  //todo: remove mock functionality
  const mockMatches = [
    {
      id: "1",
      date: "Oct 30, 2025",
      opponent: "FC Barcelona",
      score: "3-1",
      result: "win" as const,
      possession: 62,
      goals: 2,
      assists: 1,
    },
    {
      id: "2",
      date: "Oct 28, 2025",
      opponent: "Real Madrid",
      score: "1-2",
      result: "loss" as const,
      possession: 48,
      goals: 1,
      assists: 0,
    },
    {
      id: "3",
      date: "Oct 26, 2025",
      opponent: "Bayern Munich",
      score: "2-2",
      result: "draw" as const,
      possession: 55,
      goals: 1,
      assists: 1,
    },
    {
      id: "4",
      date: "Oct 24, 2025",
      opponent: "PSG",
      score: "4-1",
      result: "win" as const,
      possession: 68,
      goals: 3,
      assists: 2,
    },
    {
      id: "5",
      date: "Oct 22, 2025",
      opponent: "Man City",
      score: "2-0",
      result: "win" as const,
      possession: 58,
      goals: 1,
      assists: 1,
    },
    {
      id: "6",
      date: "Oct 20, 2025",
      opponent: "Liverpool",
      score: "0-3",
      result: "loss" as const,
      possession: 42,
      goals: 0,
      assists: 0,
    },
  ];

  const filteredMatches = mockMatches.filter((match) => {
    const matchesSearch = match.opponent.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterResult === "all" || match.result === filterResult;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold uppercase tracking-wide mb-2">
            Match History
          </h1>
          <p className="text-muted-foreground">
            View and analyze all your recorded matches
          </p>
        </div>
        <MatchEntryDialog />
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by opponent..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="input-search-matches"
          />
        </div>
        <Select value={filterResult} onValueChange={setFilterResult}>
          <SelectTrigger className="w-full sm:w-48" data-testid="select-filter-result">
            <SelectValue placeholder="Filter by result" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Results</SelectItem>
            <SelectItem value="win">Wins</SelectItem>
            <SelectItem value="loss">Losses</SelectItem>
            <SelectItem value="draw">Draws</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredMatches.map((match) => (
          <MatchCard
            key={match.id}
            date={match.date}
            opponent={match.opponent}
            score={match.score}
            result={match.result}
            possession={match.possession}
            goals={match.goals}
            assists={match.assists}
            onClick={() => console.log(`Viewing match: ${match.opponent}`)}
          />
        ))}
      </div>

      {filteredMatches.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No matches found</p>
        </div>
      )}
    </div>
  );
}

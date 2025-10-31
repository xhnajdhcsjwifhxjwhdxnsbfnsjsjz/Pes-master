import MatchCard from "@/components/MatchCard";
import MatchEntryDialog from "@/components/MatchEntryDialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Loader2 } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Match } from "@shared/schema";

export default function Matches() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterResult, setFilterResult] = useState("all");

  const { data: matches = [], isLoading } = useQuery<Match[]>({
    queryKey: ["/api/matches"],
  });

  const filteredMatches = matches.filter((match) => {
    const matchesSearch = match.opponent.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterResult === "all" || match.result === filterResult;
    return matchesSearch && matchesFilter;
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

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

      {matches.length > 0 && (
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
      )}

      {filteredMatches.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMatches.map((match) => (
            <MatchCard
              key={match.id}
              date={new Date(match.date).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric', 
                year: 'numeric' 
              })}
              opponent={match.opponent}
              score={`${match.yourScore}-${match.opponentScore}`}
              result={match.result as "win" | "loss" | "draw"}
              possession={match.possession}
              goals={match.goals}
              assists={match.assists}
              onClick={() => console.log(`Viewing match: ${match.opponent}`)}
            />
          ))}
        </div>
      ) : matches.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">No matches recorded yet</p>
          <MatchEntryDialog />
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No matches found</p>
        </div>
      )}
    </div>
  );
}

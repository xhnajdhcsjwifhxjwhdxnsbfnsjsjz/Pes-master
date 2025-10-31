import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { InsertMatch } from "@shared/schema";

export default function MatchEntryDialog() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    opponent: "",
    result: "",
    yourScore: "",
    opponentScore: "",
    goals: "",
    assists: "",
    possession: "",
    passingAccuracy: "",
    shots: "",
    shotsOnTarget: "",
  });

  const createMatchMutation = useMutation({
    mutationFn: async (data: InsertMatch) => {
      return await apiRequest("POST", "/api/matches", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/matches"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({
        title: "Match recorded",
        description: "Your match has been successfully saved",
      });
      setOpen(false);
      setFormData({
        opponent: "",
        result: "",
        yourScore: "",
        opponentScore: "",
        goals: "",
        assists: "",
        possession: "",
        passingAccuracy: "",
        shots: "",
        shotsOnTarget: "",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save match. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const matchData: InsertMatch = {
      opponent: formData.opponent,
      result: formData.result as "win" | "loss" | "draw",
      yourScore: parseInt(formData.yourScore),
      opponentScore: parseInt(formData.opponentScore),
      goals: parseInt(formData.goals),
      assists: parseInt(formData.assists),
      possession: parseInt(formData.possession),
      passingAccuracy: parseInt(formData.passingAccuracy),
      shots: parseInt(formData.shots),
      shotsOnTarget: parseInt(formData.shotsOnTarget),
    };

    createMatchMutation.mutate(matchData);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button data-testid="button-add-match" className="gap-2">
          <Plus className="w-4 h-4" />
          Add Match
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Record New Match</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="opponent">Opponent Team</Label>
              <Input
                id="opponent"
                data-testid="input-opponent"
                placeholder="e.g., FC Barcelona"
                value={formData.opponent}
                onChange={(e) => setFormData({ ...formData, opponent: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="result">Match Result</Label>
              <Select
                value={formData.result}
                onValueChange={(value) => setFormData({ ...formData, result: value })}
                required
              >
                <SelectTrigger id="result" data-testid="select-result">
                  <SelectValue placeholder="Select result" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="win">Win</SelectItem>
                  <SelectItem value="loss">Loss</SelectItem>
                  <SelectItem value="draw">Draw</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="yourScore">Your Score</Label>
              <Input
                id="yourScore"
                data-testid="input-your-score"
                type="number"
                min="0"
                placeholder="0"
                value={formData.yourScore}
                onChange={(e) => setFormData({ ...formData, yourScore: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="opponentScore">Opponent Score</Label>
              <Input
                id="opponentScore"
                data-testid="input-opponent-score"
                type="number"
                min="0"
                placeholder="0"
                value={formData.opponentScore}
                onChange={(e) => setFormData({ ...formData, opponentScore: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="goals">Goals Scored</Label>
              <Input
                id="goals"
                data-testid="input-goals"
                type="number"
                min="0"
                placeholder="0"
                value={formData.goals}
                onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="assists">Assists</Label>
              <Input
                id="assists"
                data-testid="input-assists"
                type="number"
                min="0"
                placeholder="0"
                value={formData.assists}
                onChange={(e) => setFormData({ ...formData, assists: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="possession">Possession %</Label>
              <Input
                id="possession"
                data-testid="input-possession"
                type="number"
                min="0"
                max="100"
                placeholder="50"
                value={formData.possession}
                onChange={(e) => setFormData({ ...formData, possession: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="passingAccuracy">Passing Accuracy %</Label>
              <Input
                id="passingAccuracy"
                data-testid="input-passing-accuracy"
                type="number"
                min="0"
                max="100"
                placeholder="75"
                value={formData.passingAccuracy}
                onChange={(e) => setFormData({ ...formData, passingAccuracy: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="shots">Total Shots</Label>
              <Input
                id="shots"
                data-testid="input-shots"
                type="number"
                min="0"
                placeholder="0"
                value={formData.shots}
                onChange={(e) => setFormData({ ...formData, shots: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="shotsOnTarget">Shots on Target</Label>
              <Input
                id="shotsOnTarget"
                data-testid="input-shots-on-target"
                type="number"
                min="0"
                placeholder="0"
                value={formData.shotsOnTarget}
                onChange={(e) => setFormData({ ...formData, shotsOnTarget: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              data-testid="button-cancel"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              data-testid="button-submit"
              disabled={createMatchMutation.isPending}
            >
              {createMatchMutation.isPending ? "Saving..." : "Save Match"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

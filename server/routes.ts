import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMatchSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/matches", async (_req, res) => {
    try {
      const matches = await storage.getMatches();
      res.json(matches);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch matches" });
    }
  });

  app.get("/api/matches/:id", async (req, res) => {
    try {
      const match = await storage.getMatch(req.params.id);
      if (!match) {
        return res.status(404).json({ error: "Match not found" });
      }
      res.json(match);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch match" });
    }
  });

  app.post("/api/matches", async (req, res) => {
    try {
      const result = insertMatchSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ 
          error: fromZodError(result.error).toString() 
        });
      }

      const match = await storage.createMatch(result.data);
      res.status(201).json(match);
    } catch (error) {
      res.status(500).json({ error: "Failed to create match" });
    }
  });

  app.delete("/api/matches/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteMatch(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Match not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete match" });
    }
  });

  app.get("/api/stats", async (_req, res) => {
    try {
      const matches = await storage.getMatches();
      
      if (matches.length === 0) {
        return res.json({
          totalMatches: 0,
          wins: 0,
          draws: 0,
          losses: 0,
          winRate: 0,
          totalGoals: 0,
          totalAssists: 0,
          avgGoalsPerMatch: 0,
          avgPossession: 0,
          avgPassingAccuracy: 0,
        });
      }

      const wins = matches.filter(m => m.result === "win").length;
      const draws = matches.filter(m => m.result === "draw").length;
      const losses = matches.filter(m => m.result === "loss").length;
      const totalGoals = matches.reduce((sum, m) => sum + m.goals, 0);
      const totalAssists = matches.reduce((sum, m) => sum + m.assists, 0);
      const avgPossession = Math.round(matches.reduce((sum, m) => sum + m.possession, 0) / matches.length);
      const avgPassingAccuracy = Math.round(matches.reduce((sum, m) => sum + m.passingAccuracy, 0) / matches.length);

      res.json({
        totalMatches: matches.length,
        wins,
        draws,
        losses,
        winRate: Math.round((wins / matches.length) * 100),
        totalGoals,
        totalAssists,
        avgGoalsPerMatch: Number((totalGoals / matches.length).toFixed(1)),
        avgPossession,
        avgPassingAccuracy,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

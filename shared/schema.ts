import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const matches = pgTable("matches", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: timestamp("date").notNull().defaultNow(),
  opponent: text("opponent").notNull(),
  result: text("result").notNull(),
  yourScore: integer("your_score").notNull(),
  opponentScore: integer("opponent_score").notNull(),
  goals: integer("goals").notNull(),
  assists: integer("assists").notNull(),
  possession: integer("possession").notNull(),
  passingAccuracy: integer("passing_accuracy").notNull(),
  shots: integer("shots").notNull(),
  shotsOnTarget: integer("shots_on_target").notNull(),
});

export const insertMatchSchema = createInsertSchema(matches).omit({
  id: true,
  date: true,
}).extend({
  result: z.enum(["win", "loss", "draw"]),
  yourScore: z.number().min(0),
  opponentScore: z.number().min(0),
  goals: z.number().min(0),
  assists: z.number().min(0),
  possession: z.number().min(0).max(100),
  passingAccuracy: z.number().min(0).max(100),
  shots: z.number().min(0),
  shotsOnTarget: z.number().min(0),
});

export type InsertMatch = z.infer<typeof insertMatchSchema>;
export type Match = typeof matches.$inferSelect;

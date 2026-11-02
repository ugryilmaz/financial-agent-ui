import { z } from "zod";

export const handoffInputSchema = z.object({
  task: z.string().trim().min(1).max(1000),
});

export const handoffDecisionSchema = z.union([
  z.object({
    action: z.literal("answer"),
    answer: z.string().trim().min(1),
  }),
  z.object({
    action: z.literal("revenue"),
    task: z.string().trim().min(1).max(1000),
  }),
  z.object({
    action: z.literal("comparison"),
    task: z.string().trim().min(1).max(1000),
  }),
]);

export type HandoffDecision = z.infer<typeof handoffDecisionSchema>;

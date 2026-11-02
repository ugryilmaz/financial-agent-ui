import { z } from "zod";

export const revenueSchema = z.object({
  ticker: z.string(),
  companyName: z.string(),
  metric: z.literal("revenue"),
  value: z.number(),
  currency: z.string().min(1),
  periodStart: z.string(),
  periodEnd: z.string(),
  filedAt: z.string().nullable(),
  filingForm: z.enum(["10-Q", "10-K"]),
  dataSource: z.string().min(1),
});

export const revenueComparisonSchema = z.object({
  companies: z.array(revenueSchema).min(2).max(5),
});

export const assistantSchema = z.union([
  z.object({
    type: z.literal("text"),
    text: z.string(),
  }),

  z.object({
    type: z.literal("financial"),
    data: revenueSchema,
  }),

  z.object({
    type: z.literal("comparison"),
    data: revenueComparisonSchema,
  }),
]);

export const responseSchema = z.object({
  data: z.object({
    parts: z.array(assistantSchema),
  }),
});

export type AssistantPart = z.infer<typeof assistantSchema>;

export type AgentResponse = z.infer<typeof responseSchema>;

export type RevenueComparison = z.infer<typeof revenueComparisonSchema>;

export type Revenue = z.infer<typeof revenueSchema>;

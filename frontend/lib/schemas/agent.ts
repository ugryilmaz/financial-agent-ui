import { z } from "zod";

export const revenueSchema = z.object({
  ticker: z.string(),
  companyName: z.string(),
  metric: z.literal("revenue"),
  value: z.number(),
  currency: z.literal("USD"),
  periodStart: z.string(),
  periodEnd: z.string(),
  filedAt: z.string().nullable(),
  filingForm: z.enum(["10-Q", "10-K"]),
  dataSource: z.literal("mock"),
});

export const responseSchema = z.object({
  data: z.object({
    answer: z.string(),
    steps: z.array(
      z.object({
        toolCalls: z.array(
          z.object({
            toolName: z.string(),
            input: z.unknown(),
          }),
        ),
        toolResults: z.array(
          z.object({
            toolName: z.string(),
            output: z.unknown(),
          }),
        ),
      }),
    ),
  }),
});

export const revenueComparisonSchema = z.object({
  companies: z.array(revenueSchema).min(2).max(5),
});

export type RevenueComparison = z.infer<typeof revenueComparisonSchema>;

export type Revenue = z.infer<typeof revenueSchema>;
export type AgentResponse = z.infer<typeof responseSchema>;

export type AgentStep = AgentResponse["data"]["steps"][number];

import { z } from "zod";

export const quarterlyRevenueSchema = z.object({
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

export const revenueToolInputSchema = z.object({
  ticker: z
    .string()
    .trim()
    .min(1)
    .max(10)
    .describe("Mock veri setinde aranacak şirketin hisse sembolü."),
});

export const revenueComparisonToolInputSchema = z.object({
  tickers: z
    .array(z.string().trim().min(1).max(10))
    .min(2, "En az iki şirket gerekli.")
    .max(5, "En fazla beş şirket karşılaştırılabilir.")
    .describe("Gelirleri karşılaştırılacak şirketlerin hisse sembolleri."),
});

export type QuarterlyRevenue = z.infer<typeof quarterlyRevenueSchema>;

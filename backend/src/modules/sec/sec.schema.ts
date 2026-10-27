import { z } from "zod";

export const tickerDirectorySchema = z.record(
  z.string(),
  z.object({
    cik_str: z.number(),
    ticker: z.string(),
    title: z.string(),
  }),
);

export const companyFactsSchema = z.object({
  facts: z.object({
    "us-gaap": z.record(z.string(), z.unknown()),
  }),
});

export const revenueFactSchema = z.object({
  units: z.object({
    USD: z.array(z.unknown()),
  }),
});

export const quarterlyObservationSchema = z.object({
  start: z.string(),
  end: z.string(),
  val: z.number(),
  form: z.enum(["10-Q", "10-K"]),
  filed: z.string().optional(),
});

export const quarterlyRevenueSchema = z.object({
  ticker: z.string(),
  companyName: z.string(),
  metric: z.literal("revenue"),
  value: z.number(),
  currency: z.literal("USD"),
  periodStart: z.string(),
  periodEnd: z.string(),
  filedAt: z.string().nullable(),
  filingForm: z.enum(["10-Q", "10-K"]),
  sourceUrl: z.string().url(),
});

export const revenueToolInputSchema = z.object({
  ticker: z
    .string()
    .trim()
    .min(1)
    .max(10)
    .describe("SEC kayıtlarında aranacak şirketin hisse sembolü."),
});

export const revenueComparisonToolInputSchema = z.object({
  tickers: z
    .array(z.string().trim().min(1).max(10))
    .min(2, "En az iki şirket gerekli.")
    .max(5, "En fazla beş şirket karşılaştırılabilir.")
    .describe("Gelirleri karşılaştırılacak şirketlerin hisse sembolleri."),
});

export type Company = {
  cik: string;
  name: string;
};

export type QuarterlyRevenue = z.infer<typeof quarterlyRevenueSchema>;

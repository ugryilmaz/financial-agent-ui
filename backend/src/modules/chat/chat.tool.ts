import { tool } from "ai";

import { getLatestQuarterRevenue } from "../ticker/ticker.service.js";
import {
  revenueComparisonToolInputSchema,
  revenueToolInputSchema,
} from "../ticker/ticker.schema.js";

export const FinancialTools = {
  getLatestQuarterRevenue: tool({
    description: [
      "Eğitim amaçlı mock veri setinden bir şirketin örnek",
      "üç aylık gelir verisini getirir.",
      "Bu değerler gerçek SEC verisi değildir.",
      "Kullanıcının şirket geliriyle ilgili sorularında bu aracı çağır.",
    ].join(" "),

    inputSchema: revenueToolInputSchema,

    execute: async ({ ticker }) => {
      return getLatestQuarterRevenue(ticker);
    },
  }),

  compareCompanyRevenue: tool({
    description: [
      "İki veya daha fazla şirketin eğitim amaçlı mock veri setindeki",
      "örnek gelir verilerini karşılaştırmak için getirir.",
      "Bu değerler gerçek SEC verisi değildir.",
      "Kullanıcı birden fazla şirketin gelirini karşılaştırmak istediğinde kullan.",
    ].join(" "),

    inputSchema: revenueComparisonToolInputSchema,

    execute: async ({ tickers }) => {
      const companies = await Promise.all(
        tickers.map((ticker) => getLatestQuarterRevenue(ticker)),
      );

      return { companies };
    },
  }),
};

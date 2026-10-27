import { tool } from "ai";

import { getLatestQuarterRevenue } from "../sec/sec.service.js";
import {
  revenueComparisonToolInputSchema,
  revenueToolInputSchema,
} from "../sec/sec.schema.js";

export const FinancialTools = {
  getLatestQuarterRevenue: tool({
    description: [
      "Bir şirketin SEC EDGAR kayıtlarından en güncel uygun",
      "üç aylık gelir verisini getirir.",
      "Yalnızca gerçek SEC verisini kullanır.",
      "Kullanıcının şirket geliriyle ilgili sorularında bu aracı çağır.",
    ].join(" "),

    inputSchema: revenueToolInputSchema,

    execute: async ({ ticker }) => {
      return getLatestQuarterRevenue(ticker);
    },
  }),

  compareCompanyRevenue: tool({
    description: [
      "İki veya daha fazla şirketin SEC kayıtlarındaki",
      "en güncel uygun gelir verilerini karşılaştırmak için getirir.",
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

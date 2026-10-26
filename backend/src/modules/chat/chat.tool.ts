import { tool } from "ai";

import { getLatestQuarterRevenue } from "../sec/sec.service.js";
import { revenueToolInputSchema } from "../sec/sec.schema.js";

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
};

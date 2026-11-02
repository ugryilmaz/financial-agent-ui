import { quarterlyRevenueData } from "../../data/data.js";
import type { QuarterlyRevenue } from "./ticker.schema.js";

export const findLatestQuarterRevenue = async (
  ticker: string,
): Promise<QuarterlyRevenue | null> => {
  const revenue = quarterlyRevenueData.find(
    (company) => company.ticker === ticker,
  );

  if (!revenue) {
    return null;
  }

  // mapping the data to match the QuarterlyRevenue type
  return {
    ticker: revenue.ticker,
    companyName: revenue.companyName,
    metric: revenue.metric,
    value: revenue.value,
    currency: revenue.currency,
    periodStart: revenue.periodStart,
    periodEnd: revenue.periodEnd,
    filedAt: revenue.filedAt,
    filingForm: revenue.filingForm,
    dataSource: revenue.dataSource,
  };
};

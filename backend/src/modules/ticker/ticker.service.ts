import { mockQuarterlyRevenueData } from "../../data/data.js";
import type { QuarterlyRevenue } from "./ticker.schema.js";

export class TickerNotFoundError extends Error {
  constructor(ticker: string) {
    super(`Mock SEC veri setinde ${ticker} bulunamadı.`);
    this.name = "TickerNotFoundError";
  }
}

export async function getLatestQuarterRevenue(
  inputTicker: string,
): Promise<QuarterlyRevenue> {
  const ticker = inputTicker.trim().toUpperCase();
  const revenue = mockQuarterlyRevenueData.find(
    (company) => company.ticker === ticker,
  );

  if (!revenue) {
    throw new TickerNotFoundError(ticker);
  }

  return revenue;
}

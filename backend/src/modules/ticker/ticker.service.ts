import { findLatestQuarterRevenue } from "./ticker.repository.js";
import type { QuarterlyRevenue } from "./ticker.schema.js";

export class TickerNotFoundError extends Error {
  constructor(ticker: string) {
    super(`Finansal veri setinde ${ticker} bulunamadı.`);
    this.name = "TickerNotFoundError";
  }
}

export async function getLatestQuarterRevenue(
  inputTicker: string,
): Promise<QuarterlyRevenue> {
  const ticker = inputTicker.trim().toUpperCase();
  const revenue = await findLatestQuarterRevenue(ticker);

  if (!revenue) {
    throw new TickerNotFoundError(ticker);
  }

  return revenue;
}

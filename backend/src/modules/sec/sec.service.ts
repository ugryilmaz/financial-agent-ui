import { fetchSecData } from "./sec.client.js";

import {
  companyFactsSchema,
  quarterlyObservationSchema,
  quarterlyRevenueSchema,
  revenueFactSchema,
  tickerDirectorySchema,
  type Company,
  type QuarterlyRevenue,
} from "./sec.schema.js";

let tickerDirectory: Map<string, Company> | undefined;

async function getTickerDirectory(): Promise<Map<string, Company>> {
  if (tickerDirectory) {
    return tickerDirectory;
  }

  const rawData = await fetchSecData(
    "https://www.sec.gov/files/company_tickers.json",
  );

  const entries = tickerDirectorySchema.parse(rawData);
  const directory = new Map<string, Company>();

  for (const company of Object.values(entries)) {
    var body = {
      cik: String(company.cik_str).padStart(10, "0"),
      name: company.title,
    };
    directory.set(company.ticker.toUpperCase(), body);
  }

  tickerDirectory = directory;

  return directory;
}

export async function getLatestQuarterRevenue(
  inputTicker: string,
): Promise<QuarterlyRevenue> {
  const ticker = inputTicker.trim().toUpperCase();

  const companies = await getTickerDirectory();
  const company = companies.get(ticker);

  if (!company) {
    throw new Error(`SEC kayıtlarında ${ticker} bulunamadı.`);
  }

  const sourceUrl =
    "https://data.sec.gov/api/xbrl/companyfacts/" + `CIK${company.cik}.json`;

  const rawFacts = await fetchSecData(sourceUrl);
  const facts = companyFactsSchema.parse(rawFacts);

  const rawRevenue =
    facts.facts["us-gaap"][
      "RevenueFromContractWithCustomerExcludingAssessedTax"
    ];

  const revenueResult = revenueFactSchema.safeParse(rawRevenue);

  if (!revenueResult.success) {
    throw new Error(`${ticker} için uygun gelir verisi bulunamadı.`);
  }

  const quarters = revenueResult.data.units.USD.flatMap((item) => {
    const result = quarterlyObservationSchema.safeParse(item);

    if (!result.success) {
      return [];
    }

    const observation = result.data;

    return [observation];
  });

  quarters.sort((a, b) => {
    const periodComparison = b.end.localeCompare(a.end);

    if (periodComparison !== 0) {
      return periodComparison;
    }

    return (b.filed ?? "").localeCompare(a.filed ?? "");
  });

  const latest = quarters[0];

  if (!latest) {
    throw new Error(`${ticker} için üç aylık gelir kaydı bulunamadı.`);
  }

  return quarterlyRevenueSchema.parse({
    ticker,
    companyName: company.name,
    metric: "revenue",
    value: latest.val,
    currency: "USD",
    periodStart: latest.start,
    periodEnd: latest.end,
    filedAt: latest.filed ?? null,
    filingForm: latest.form,
    sourceUrl,
  });
}

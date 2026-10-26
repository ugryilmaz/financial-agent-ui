import { z } from "zod";

export const chatRequestSchema = z.object({
  message: z
    .string()
    .trim()
    .min(1, "Mesaj boş olamaz.")
    .max(2000, "Mesaj en fazla 2000 karakter olabilir."),
});

export const chatResponseSchema = z.object({
  intent: z
    .enum([
      "company_overview",
      "financial_statements",
      "historical_prices",
      "price_forecast",
      "general_question",
    ])
    .describe("Kullanıcının finansal isteğinin amacı."),

  ticker: z
    .string()
    .describe("İstenen hisse sembolü; belirtilmemişse boş metin."),

  period: z
    .enum([
      "latest_quarter",
      "last_12_months",
      "future_5_trading_days",
      "not_specified",
    ])
    .describe("İstenen finansal zaman aralığı."),

  ui: z
    .enum([
      "summary_card",
      "financial_table",
      "line_chart",
      "forecast_chart",
      "chat_text",
    ])
    .describe("Sonucu göstermek için uygun arayüz türü."),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;

export type ChatResponse = z.infer<typeof chatResponseSchema>;

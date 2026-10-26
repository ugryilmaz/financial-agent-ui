import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";

import { getLatestQuarterRevenue } from "./sec.service.js";

const tickerParamsSchema = z.object({
  ticker: z
    .string()
    .trim()
    .regex(/^[A-Za-z0-9.-]{1,10}$/, "Ticker sembolü geçersiz."),
});

export const secRoute: FastifyPluginAsync = async (app) => {
  app.get("/:ticker/revenue", async (request, reply) => {
    const validation = tickerParamsSchema.safeParse(request.params);

    if (!validation.success) {
      return reply.code(400).send({
        error: "INVALID_TICKER",
        issues: validation.error.issues.map((issue) => ({
          path: issue.path.map(String).join("."),
          message: issue.message,
        })),
      });
    }

    try {
      const data = await getLatestQuarterRevenue(validation.data.ticker);

      return { data };
    } catch (error: unknown) {
      request.log.error({ err: error }, "SEC finansal verisi alınamadı");

      return reply.code(502).send({
        error: "FINANCIAL_DATA_PROVIDER_ERROR",
        message: "SEC verisine şu anda erişilemedi.",
      });
    }
  });
};

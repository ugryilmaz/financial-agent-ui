import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";

import {
  getLatestQuarterRevenue,
  TickerNotFoundError,
} from "./ticker.service.js";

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
      if (error instanceof TickerNotFoundError) {
        return reply.code(404).send({
          error: "TICKER_NOT_FOUND",
          message: error.message,
        });
      }

      request.log.error({ err: error }, "Mock SEC verisi alınamadı");

      return reply.code(500).send({
        message: "Mock SEC verisi şu anda alınamadı.",
      });
    }
  });
};

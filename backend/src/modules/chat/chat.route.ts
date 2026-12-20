import type { FastifyPluginAsync } from "fastify";

import { FinancialQuestion } from "./chat.service.js";
import { chatRequestSchema } from "./chat.schema.js";
import { handoffQuestion } from "./agents/handoff/handoff.service.js";
import {
  getChatStreamService,
  streamGeneratedUi,
} from "./chat.stream.service.js";

export const chatRoutes: FastifyPluginAsync = async (app) => {
  app.post("/ask", async (request, reply) => {
    const validation = chatRequestSchema.safeParse(request.body);

    if (!validation.success) {
      return reply.code(400).send({
        message: "İstek gövdesi geçersiz.",
        issues: validation.error.issues.map((issue) => ({
          path: issue.path.map(String).join("."),
          message: issue.message,
        })),
      });
    }

    try {
      const result = await FinancialQuestion(validation.data.message);

      return {
        data: result,
      };
    } catch (error: unknown) {
      request.log.error({ err: error }, "Finansal agent isteği başarısız oldu");

      return reply.code(502).send({
        message: "Finansal soru şu anda yanıtlanamadı.",
      });
    }
  });
  app.post("/ask-handoff", async (request, reply) => {
    const validation = chatRequestSchema.safeParse(request.body);

    if (!validation.success) {
      return reply.code(400).send({
        message: "İstek gövdesi geçersiz.",
      });
    }

    try {
      const parts = await handoffQuestion(validation.data.message);

      return {
        data: { parts },
      };
    } catch (error: unknown) {
      request.log.error({ err: error }, "Handoff agent isteği başarısız oldu");

      return reply.code(502).send({
        message: "Handoff isteği şu anda yanıtlanamadı.",
      });
    }
  });
  app.post("/ask-stream", async (request, reply) => {
    const validation = chatRequestSchema.safeParse(request.body);

    if (!validation.success) {
      return reply.code(400).send({
        message: "İstek gövdesi geçersiz.",
      });
    }

    const result = getChatStreamService(validation.data.message);

    reply.header("Content-Type", "text/plain; charset=utf-8");

    return reply.send(result.textStream);
  });
  app.post("/ask-ui-stream", async (request, reply) => {
    const validation = chatRequestSchema.safeParse({
      message: request.body,
    });

    if (!validation.success) {
      return reply.code(400).send({
        message: "İstek gövdesi geçersiz.",
      });
    }

    const result = streamGeneratedUi(validation.data.message);

    return reply.send(result.toTextStreamResponse());
  });
};

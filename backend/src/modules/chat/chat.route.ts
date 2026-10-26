import type { FastifyPluginAsync } from "fastify";

import { FinancilyQuery } from "./chat.service.js";
import { chatRequestSchema } from "./chat.schema.js";

export const chatRoutes: FastifyPluginAsync = async (app) => {
  app.post("/classify", async (request, reply) => {
    const validation = chatRequestSchema.safeParse(request.body);

    if (!validation.success) {
      return reply.code(400).send({
        error: "INVALID_REQUEST",
        message: "İstek gövdesi geçersiz.",
        issues: validation.error.issues.map((issue: any) => ({
          path: issue.path.map(String).join("."),
          message: issue.message,
        })),
      });
    }

    const result = await FinancilyQuery(validation.data.message);

    return {
      data: result,
    };
  });
};

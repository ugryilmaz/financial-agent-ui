import { chatResponseSchema, type ChatResponse } from "../../chat.schema.js";
import { comparisonAgent } from "../comparison/comparison.agent.js";
import { revenueAgent } from "../revenue/revenue.agent.js";
import { decisionHandoff } from "./handoff.agent.js";

const HANDOFF_TIMEOUT_MS = 60_000;

export async function handoffQuestion(
  message: string,
): Promise<ChatResponse[]> {
  const abortSignal = AbortSignal.timeout(HANDOFF_TIMEOUT_MS);

  const decision = await decisionHandoff(message, abortSignal);

  switch (decision.action) {
    case "answer": {
      return [
        chatResponseSchema.parse({
          type: "text",
          text: decision.answer,
        }),
      ];
    }

    case "revenue": {
      const result = await revenueAgent.generate({
        prompt: decision.task,
        abortSignal,
      });

      const toolResult = result.steps
        .flatMap((step) => step.toolResults)
        .find((item) => item.toolName === "getLatestQuarterRevenue");

      if (!toolResult) {
        throw new Error("Revenue Agent sonuç üretemedi.");
      }

      return [
        chatResponseSchema.parse({
          type: "financial",
          data: toolResult.output,
        }),
      ];
    }

    case "comparison": {
      const result = await comparisonAgent.generate({
        prompt: decision.task,
        abortSignal,
      });

      const toolResult = result.steps
        .flatMap((step) => step.toolResults)
        .find((item) => item.toolName === "compareCompanyRevenue");

      if (!toolResult) {
        throw new Error("Comparison Agent sonuç üretemedi.");
      }

      return [
        chatResponseSchema.parse({
          type: "comparison",
          data: toolResult.output,
        }),
      ];
    }

    default: {
      const unreachable: never = decision;
      throw new Error(`Desteklenmeyen karar: ${unreachable}`);
    }
  }
}

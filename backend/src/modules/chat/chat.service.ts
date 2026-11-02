import { generateText, Output, stepCountIs } from "ai";
import { model } from "../ai/client.js";
import { FinancialTools } from "./chat.tool.js";
import { chatResponseSchema, type ChatResponse } from "./chat.schema.js";
import { orchestratorAgent } from "./agents/orchestrator/orchestrator.agent.js";

/*export async function FinancialQuestion(message: string) {
  const result = await generateText({
    model: model,
    instructions: [
      "Sen bir finansal veri asistanısın.",
      "Kullanıcıya Türkçe cevap ver.",
      "Yalnızca araçtan dönen değerleri kullan; yeni değer uydurma.",
      "Cevabını aracın döndürdüğü verilere dayandır.",
      "Kullanıcı birden fazla şirketin gelirlerini karşılaştırmak isterse compareCompanyRevenue aracını çağır.",
      "Yalnızca tek şirketin gelirini sorarsa getLatestQuarterRevenue aracını çağır.",
    ].join(" "),
    prompt: message,
    tools: FinancialTools,
    stopWhen: stepCountIs(3),
    temperature: 0,
    maxOutputTokens: 500,
  });

  const parts: ChatResponse[] = [];

  const hasFinancialToolResult = result.steps.some((step) =>
    step.toolResults.some(
      (toolResult) =>
        toolResult.toolName === "getLatestQuarterRevenue" ||
        toolResult.toolName === "compareCompanyRevenue",
    ),
  );

  if (hasFinancialToolResult) {
    parts.push(
      chatResponseSchema.parse({
        type: "text",
        text: "İstenen finansal verileri aşağıda inceleyebilirsin.",
      }),
    );
  } else if (result.text.trim()) {
    parts.push(
      chatResponseSchema.parse({
        type: "text",
        text: result.text,
      }),
    );
  }

  for (const step of result.steps) {
    for (const toolResult of step.toolResults) {
      if (toolResult.toolName === "getLatestQuarterRevenue") {
        parts.push(
          chatResponseSchema.parse({
            type: "financial",
            data: toolResult.output,
          }),
        );
      }

      if (toolResult.toolName === "compareCompanyRevenue") {
        parts.push(
          chatResponseSchema.parse({
            type: "comparison",
            data: toolResult.output,
          }),
        );
      }
    }
  }

  return { parts };
}
*/

export async function FinancialQuestion(message: string) {
  const result = await orchestratorAgent.generate({
    prompt: message,
  });

  const toolResults = result.steps.flatMap((step) => step.toolResults);

  const parts: ChatResponse[] = [];

  const expertResult = toolResults.find(
    (item) =>
      item.toolName === "revenueAgent" || item.toolName === "comparisonAgent",
  );

  if (!expertResult) {
    if (result.text.trim()) {
      parts.push(
        chatResponseSchema.parse({
          type: "text",
          text: result.text,
        }),
      );
    }

    return { parts };
  }

  parts.push(
    chatResponseSchema.parse({
      type: "text",
      text: "İstenen finansal veriler aşağıda. Gerçek SEC verisi değildir.",
    }),
  );

  if (expertResult.toolName === "revenueAgent") {
    parts.push(
      chatResponseSchema.parse({
        type: "financial",
        data: expertResult.output,
      }),
    );
  }

  if (expertResult.toolName === "comparisonAgent") {
    parts.push(
      chatResponseSchema.parse({
        type: "comparison",
        data: expertResult.output,
      }),
    );
  }

  return { parts };
}

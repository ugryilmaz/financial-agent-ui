import { ToolLoopAgent, stepCountIs, tool } from "ai";
import { z } from "zod";

import { model } from "../../../ai/client.js";
import { revenueAgent } from "../revenue/revenue.agent.js";
import { comparisonAgent } from "../comparison/comparison.agent.js";

const revenueAgentTool = tool({
  description: [
    "Tek bir şirketin gelirini öğrenmek için Revenue Agent'ı çağırır.",
    "Şirket adı veya ticker ile gelen tek şirket sorgularında kullan.",
  ].join(" "),
  inputSchema: z.object({
    task: z.string().min(1),
  }),
  execute: async ({ task }, { abortSignal }) => {
    const result = await revenueAgent.generate({
      prompt: task,
      ...(abortSignal ? { abortSignal } : {}),
    });

    const toolResult = result.steps
      .flatMap((step) => step.toolResults)
      .find((item) => item.toolName === "getLatestQuarterRevenue");

    if (!toolResult) {
      throw new Error("Revenue Agent finansal veri üretemedi.");
    }

    return toolResult.output;
  },
});

const comparisonAgentTool = tool({
  description: [
    "Birden fazla şirketin gelirini karşılaştırmak için Comparison Agent'ı çağırır.",
  ].join(" "),
  inputSchema: z.object({
    task: z.string().min(1),
  }),
  execute: async ({ task }, { abortSignal }) => {
    const result = await comparisonAgent.generate({
      prompt: task,
      ...(abortSignal ? { abortSignal } : {}),
    });

    const toolResult = result.steps
      .flatMap((step) => step.toolResults)
      .find((item) => item.toolName === "compareCompanyRevenue");

    if (!toolResult) {
      throw new Error("Comparison Agent veri üretemedi.");
    }

    return toolResult.output;
  },
});

export const orchestratorAgent = new ToolLoopAgent({
  model,
  instructions: [
    "Sen finansal asistan sisteminin Orchestrator ajanısın.",
    "Görevin kullanıcı isteğini doğru uzman ajana yönlendirmektir.",
    "Tek şirket sorgularında revenueAgent aracını çağır.",
    "Birden fazla şirketin karşılaştırılmasında comparisonAgent aracını çağır.",
    "Her istek için yalnızca bir uzman ajan seç.",
    "Finansal verileri kendin üretme.",
  ].join(" "),
  tools: {
    revenueAgent: revenueAgentTool,
    comparisonAgent: comparisonAgentTool,
  },
  temperature: 0,
  maxOutputTokens: 500,
  toolChoice: "required",
  stopWhen: stepCountIs(1),
});

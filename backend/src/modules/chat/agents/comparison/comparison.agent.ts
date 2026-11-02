import { ToolLoopAgent, stepCountIs } from "ai";

import { model } from "../../../ai/client.js";
import { FinancialTools } from "../../chat.tool.js";

export const comparisonAgent = new ToolLoopAgent({
  model,
  instructions: [
    "Sen şirket gelirlerini karşılaştıran uzman ajansın.",
    "İki veya daha fazla şirketin gelir karşılaştırmasını yap.",
    "compareCompanyRevenue aracını mutlaka kullan.",
    "Şirket adları verilmişse uygun ticker değerlerini belirle.",
    "Araçtan dönmeyen hiçbir finansal değer üretme.",
  ].join(" "),
  tools: {
    compareCompanyRevenue: FinancialTools.compareCompanyRevenue,
  },
  toolChoice: "required",
  stopWhen: stepCountIs(1),
});

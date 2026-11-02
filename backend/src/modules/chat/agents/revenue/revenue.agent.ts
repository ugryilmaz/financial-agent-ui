import { ToolLoopAgent, stepCountIs } from "ai";

import { model } from "../../../ai/client.js";
import { FinancialTools } from "../../chat.tool.js";

export const revenueAgent = new ToolLoopAgent({
  model,
  instructions: [
    "Sen tek şirket gelir verilerinden sorumlu uzman ajansın.",
    "Kullanıcının tek bir şirketin gelirini öğrenme isteğini karşıla.",
    "getLatestQuarterRevenue aracını mutlaka kullan.",
    "Şirket adı verilmişse uygun ticker değerini belirle.",
    "Araçtan dönmeyen hiçbir finansal değer üretme.",
  ].join(" "),
  tools: {
    getLatestQuarterRevenue: FinancialTools.getLatestQuarterRevenue,
  },
  toolChoice: "required",
  stopWhen: stepCountIs(1),
});

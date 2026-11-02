import { generateText, Output, stepCountIs } from "ai";
import { model } from "../ai/client.js";
import { FinancialTools } from "./chat.tool.js";

export async function FinancialQuestion(message: string) {
  const result = await generateText({
    model: model,
    instructions: [
      "Sen bir finansal veri asistanısın.",
      "Kullanıcıya Türkçe cevap ver.",
      "Yalnızca araçtan dönen mock değerleri kullan; yeni değer uydurma.",
      "Araç verisinin eğitim amaçlı ve gerçek SEC verisi olmadığını açıkça belirt.",
      "Kullanıcı bir şirketin gelirini sorarsa",
      "getLatestQuarterRevenue aracını çağır.",
      "Cevabını aracın döndürdüğü verilere dayandır.",
      "Veri alınamazsa gelir değerini uydurma.",
      "Mock kaynağını ve dönemi mümkün olduğunca açık belirt.",
      "Kullanıcı birden fazla şirketin gelirlerini karşılaştırmak isterse compareCompanyRevenue aracını çağır.",
      "Yalnızca tek şirketin gelirini sorarsa getLatestQuarterRevenue aracını çağır.",
    ].join(" "),
    prompt: message,
    tools: FinancialTools,
    stopWhen: stepCountIs(3),
    temperature: 0,
    maxOutputTokens: 500,
  });

  return {
    answer: result.text,
    steps: result.steps.map((step) => ({
      finishReason: step.finishReason,
      toolCalls: step.toolCalls.map((call) => ({
        toolName: call.toolName,
        input: call.input,
      })),
      toolResults: step.toolResults.map((toolResult) => ({
        toolName: toolResult.toolName,
        output: toolResult.output,
      })),
    })),
  };
}

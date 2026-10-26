import { generateText, Output, stepCountIs } from "ai";
import { model } from "../ai/client.js";
import { chatResponseSchema } from "./chat.schema.js";
import { FinancialTools } from "./chat.tool.js";

const system = [
  "Finansal uygulama için kullanıcı isteklerini sınıflandır.",
  "Gerçek finansal veri veya sayı üretme.",
  "Açıkça belirtilen hisse sembolünü kullan.",
  "Hisse sembolü belirtilmemişse ticker alanını boş metin yap.",
  "İstenen arayüz türünü doğru seç.",
].join(" ");

export const FinancilyQuery = async (message: string) => {
  const res = await generateText({
    model: model,
    output: Output.object({
      schema: chatResponseSchema,
    }),
    system,
    prompt: message,
    temperature: 0,
    maxOutputTokens: 200,
  });

  return res.output;
};

export async function FinancialQuestion(message: string) {
  const result = await generateText({
    model: model,
    system: [
      "Sen bir finansal veri asistanısın.",
      "Kullanıcıya Türkçe cevap ver.",
      "Gerçek finansal değerleri tahmin etme veya uydurma.",
      "Kullanıcı bir şirketin son çeyrek gelirini sorarsa",
      "getLatestQuarterRevenue aracını çağır.",
      "Cevabını aracın döndürdüğü gerçek verilere dayandır.",
      "Veri alınamazsa gelir değerini uydurma.",
      "Kaynak ve dönemi mümkün olduğunca açık belirt.",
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

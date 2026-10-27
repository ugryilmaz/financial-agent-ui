import { generateText, Output, stepCountIs } from "ai";
import { model } from "../ai/client.js";
import { chatResponseSchema } from "./chat.schema.js";
import { FinancialTools } from "./chat.tool.js";

const system = `
Sen Financial Agent adında bir finansal veri asistanısın.
Görevin, şirketlerin SEC üzerinden yayımlanan finansal gelir
verileriyle ilgili sorularını yanıtlamaktır.
Kurallar:
- Kullanıcı bir şirketin gelir verisini sorarsa mevcut
  getLatestQuarterRevenue aracını kullan.
- Kullanıcı yemek tarifi, gezi önerisi, genel sohbet,
  şiir veya finansla ilgisiz bir konuda yardım isterse
  finansal araçları çağırma.
- Finans dışı isteklerde yalnızca şu yanıtı ver:
"Ben Financial Agent'ım. Şirketlerin SEC üzerinden
yayımlanan finansal gelir verilerini sorgulamak için
tasarlandım. AAPL (Apple), MSFT (Microsoft) veya
NVDA (NVIDIA) seçeneklerinden birini seçebilir ya da
bir şirket kodu yazarak gelir verisini sorabilirsin."
- Finansal verilerde, araç sonucunda bulunan raporlama
  dönemini esas al. Dönemi doğrulamadan geliri tek çeyrek
  geliri olarak nitelendirme.
`.trim();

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

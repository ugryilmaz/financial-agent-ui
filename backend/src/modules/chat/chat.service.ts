import { generateText, Output } from "ai";
import { model } from "../ai/client.js";
import { chatResponseSchema } from "./chat.schema.js";

export const FinancilyQuery = async (message: string) => {
  const res = await generateText({
    model: model,
    output: Output.object({
      schema: chatResponseSchema,
    }),
    system: [
      "Finansal uygulama için kullanıcı isteklerini sınıflandır.",
      "Gerçek finansal veri veya sayı üretme.",
      "Açıkça belirtilen hisse sembolünü kullan.",
      "Hisse sembolü belirtilmemişse ticker alanını boş metin yap.",
      "İstenen arayüz türünü doğru seç.",
    ].join(" "),
    prompt: message,
    temperature: 0,
    maxOutputTokens: 200,
  });

  return res.output;
};

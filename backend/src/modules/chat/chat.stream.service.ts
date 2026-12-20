import { Output, streamText } from "ai";
import { model } from "../ai/client.js";
import { z } from "zod";

export const generatedComponentSchema = z.strictObject({
  type: z.literal("bound-text"),
  id: z.string().min(1),
  props: z.strictObject({
    label: z.string().min(1),
    binding: z.strictObject({
      path: z.enum(["/selectedTicker", "/displayCurrency"]),
    }),
  }),
});

export const generatedUiSchema = z
  .strictObject({
    title: z.string().trim().min(1).max(80),
    components: z.array(generatedComponentSchema).min(1).max(8),
  })
  .superRefine((ui, ctx) => {
    const componentIds = new Set<string>();

    ui.components.forEach((component, index) => {
      if (componentIds.has(component.id)) {
        ctx.addIssue({
          code: "custom",
          path: ["components", index, "id"],
          message: "Component ID benzersiz olmalıdır.",
        });
      }

      componentIds.add(component.id);
    });
  });

export function getChatStreamService(message: string) {
  return streamText({
    model,
    instructions: [
      "Sen yardımcı bir asistansın.",
      "Kullanıcıya Türkçe cevap ver.",
      "Anlaşılır ve açıklayıcı cevaplar üret.",
    ].join(" "),
    prompt: message,
    temperature: 0,
    maxOutputTokens: 2000,
  });
}

export function streamGeneratedUi(prompt: string) {
  return streamText({
    model,
    output: Output.object({
      schema: generatedUiSchema,
    }),
    instructions: [
      "Sen bir Generative UI tasarım asistanısın.",
      "Yalnızca verilen JSON şemasına uygun çıktı üret.",
      "Tam olarak iki bound-text component oluştur.",
      "İlk component /selectedTicker alanına bağlanmalı.",
      "İkinci component /displayCurrency alanına bağlanmalı.",
      "Her iki component de mutlaka oluşturulmalı.",
      "Başlık ve etiketleri Türkçe üret.",
    ].join(" "),
    prompt,
    temperature: 0,
    maxOutputTokens: 500,
  });
}

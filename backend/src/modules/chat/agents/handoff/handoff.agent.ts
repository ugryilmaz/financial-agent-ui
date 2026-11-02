import { generateText, Output } from "ai";
import {
  handoffDecisionSchema,
  type HandoffDecision,
} from "./handoff.schema.js";
import { model } from "../../../ai/client.js";

export async function decisionHandoff(
  prompt: string,
  abortSignal: AbortSignal,
): Promise<HandoffDecision> {
  const { output } = await generateText({
    model,
    system: [
      "Sen finansal asistan sisteminin yönlendirme sorumlususun.",
      "Görevin kullanıcının isteğini doğru kategoriye ayırmaktır.",
      "Genel ve kavramsal sorularda action: answer kullan.",
      "Tek şirket gelir sorgusunda action: revenue kullan.",
      "Birden fazla şirketin gelir karşılaştırmasında action: comparison kullan.",
      "Revenue ve comparison kararlarında kullanıcının isteğini task alanında koru.",
      "Finansal veri veya gelir değeri üretme.",
    ].join("\n"),
    prompt,
    output: Output.object({
      name: "FinancialHandoffDecision",
      description: "Kullanıcı isteğinin yönlendirme kararı.",
      schema: handoffDecisionSchema,
    }),
    temperature: 0,
    maxOutputTokens: 300,
    abortSignal,
  });

  return handoffDecisionSchema.parse(output);
}

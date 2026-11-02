import { z } from "zod";
import { quarterlyRevenueSchema } from "../ticker/ticker.schema.js";

export const chatRequestSchema = z.object({
  message: z
    .string()
    .trim()
    .min(1, "Mesaj boş olamaz.")
    .max(2000, "Mesaj en fazla 2000 karakter olabilir."),
});

export const chatResponseSchema = z.union([
  z.object({
    type: z.literal("text"),
    text: z.string(),
  }),

  z.object({
    type: z.literal("financial"),
    data: quarterlyRevenueSchema,
  }),

  z.object({
    type: z.literal("comparison"),
    data: z.object({
      companies: z.array(quarterlyRevenueSchema).min(2).max(5),
    }),
  }),
]);

export type ChatRequest = z.infer<typeof chatRequestSchema>;

export type ChatResponse = z.infer<typeof chatResponseSchema>;

import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  WEB_ORIGIN: z.string().default("http://localhost:5173"),
  SEC_CONTACT_EMAIL: z.string(),
});

export const env = envSchema.parse(process.env);

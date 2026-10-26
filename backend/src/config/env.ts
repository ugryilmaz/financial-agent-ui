import { z } from "zod";

const envShcema = z.object({
  WEB_ORIGIN: z.string().default("http://localhost:5173"),
});

export const env = envShcema.parse(process.env);

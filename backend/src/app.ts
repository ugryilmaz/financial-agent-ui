import Fastify from "fastify";
import cors from "@fastify/cors";
import { env } from "./config/env.js";

export const app = Fastify({
  logger: true,
});

await app.register(cors, {
  origin: env.WEB_ORIGIN,
});

app.get("/health", async () => ({
  status: "ok",
  service: "financial-agent-api",
}));

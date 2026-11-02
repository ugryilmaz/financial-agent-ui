import Fastify from "fastify";
import cors from "@fastify/cors";
import { env } from "./config/env.js";
import { chatRoutes } from "./modules/chat/chat.route.js";
import { secRoute } from "./modules/ticker/ticker.route.js";

export const app = Fastify({
  logger: true,
});

await app.register(cors, {
  origin: env.WEB_ORIGIN,
});

app.register(chatRoutes, {
  prefix: "/api/chat",
});

app.register(secRoute, {
  prefix: "/api/sec-data",
});

app.get("/health", async () => ({
  status: "ok",
  service: "financial-agent-api",
}));

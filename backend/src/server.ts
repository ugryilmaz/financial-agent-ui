import { app } from "./app.js";
import { env } from "./config/env.js";

const start = async (): Promise<void> => {
  try {
    await app.listen({
      port: 3001,
      host: "127.0.0.1",
    });
  } catch (error) {
    app.log.error(error);
    process.exitCode = 1;
  }
};

await start();

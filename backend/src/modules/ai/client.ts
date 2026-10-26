import { ollama } from "ai-sdk-ollama";

export const model = ollama("gemma4:e2b", {
  think: false,
});

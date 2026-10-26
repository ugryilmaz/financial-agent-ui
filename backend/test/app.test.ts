import test, { after } from "node:test";
import { app } from "../src/app.js";
import assert from "node:assert";

test("", async () => {
  const response = await app.inject({
    method: "GET",
    url: "/health",
  });

  assert.equal(response.statusCode, 200);

  assert.deepEqual(response.json(), {
    status: "ok",
    service: "financial-agent-api",
  });
});

after(async () => {
  await app.close();
});

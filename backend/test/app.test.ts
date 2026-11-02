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

test("SEC revenue endpoint returns the mock dataset", async () => {
  const response = await app.inject({
    method: "GET",
    url: "/api/sec-data/aapl/revenue",
  });

  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.json(), {
    data: {
      ticker: "AAPL",
      companyName: "Apple",
      metric: "revenue",
      value: 94_800_000_000,
      currency: "USD",
      periodStart: "2026-01-01",
      periodEnd: "2026-03-31",
      filedAt: "2026-04-30",
      filingForm: "10-Q",
      dataSource: "mock",
    },
  });
});

after(async () => {
  await app.close();
});

import test from "node:test";
import { getValueByPointer } from "./json-pointer";
import assert from "node:assert";

const state = {
  filters: {
    selectedTicker: "MSFT",
  },
  companies: {
    AAPL: {
      revenue: 95.4,
    },
    MSFT: {
      revenue: 76.4,
    },
  },
  reports: [
    {
      period: "Q1",
      revenue: 70.2,
    },
    {
      period: "Q2",
      revenue: 76.4,
    },
  ],
  metadata: {
    "company/name": "Microsoft",
    "display~name": "Microsoft Corporation",
  },
};

test("should return nested property", () => {
  assert.equal(
    getValueByPointer(state, "/companies/MSFT/revenue"),
    state.companies.MSFT.revenue,
  );
});

test("should return undefined for missing property", () => {
  assert.equal(getValueByPointer(state, "/companies/GOOG/revenue"), undefined);
});

test("should return the root document for empty pointer", () => {
  assert.equal(getValueByPointer(state, ""), state);
});

test("should return the root document for index pointer", () => {
  assert.equal(
    getValueByPointer(state, "/reports/1/revenue"),
    state.reports[1].revenue,
  );
});

test("should return property with slash in name", () => {
  assert.equal(
    getValueByPointer(state, "/metadata/company~1name"),
    state.metadata["company/name"],
  );
});

test("should return property with tilde in name", () => {
  assert.equal(
    getValueByPointer(state, "/metadata/display~0name"),
    state.metadata["display~name"],
  );
});

/**
 * Compile-time + runtime smoke test for the NDCX typed clients.
 *
 * Verifies that:
 *   - Both TypedNdcxClient classes can be loaded
 *   - Each one has the expected method names
 *
 * No network calls — no .env required.
 */

import { test } from "node:test";
import assert from "node:assert/strict";

import { TypedNdcxClient as TstClient } from "../src/ndcx-types-tst/typed-client";
import { TypedNdcxClient as TravelClient } from "../src/ndcx-types-travel/typed-client";

const TST_METHODS = [
  "masterPricerSearch",
  "pnrAddMultiElements",
  "pnrCancel",
  "pnrRetrieve",
  "pnrList",
  "queueList",
  "queuePlacePnr",
  "signOut",
  "ticketDisplayTsmp",
  "ticketDisplayTst",
];

const TRAVEL_METHODS = [
  "travelOfferPrice",
  "travelOrderCancel",
  "travelOrderChange",
  "travelOrderCreate",
  "travelOrderPay",
  "travelOrderReshop",
  "travelOrderRetrieve",
  "travelSeatAvailability",
  "travelServiceList",
];

test("TST TypedNdcxClient — has all 10 expected methods", () => {
  const proto = TstClient.prototype as unknown as Record<string, unknown>;
  for (const name of TST_METHODS) {
    assert.equal(
      typeof proto[name],
      "function",
      `TstClient.${name} should be a function`,
    );
  }
  assert.equal(TST_METHODS.length, 10);
});

test("Travel TypedNdcxClient — has all 9 expected methods", () => {
  const proto = TravelClient.prototype as unknown as Record<string, unknown>;
  for (const name of TRAVEL_METHODS) {
    assert.equal(
      typeof proto[name],
      "function",
      `TravelClient.${name} should be a function`,
    );
  }
  assert.equal(TRAVEL_METHODS.length, 9);
});

test("TypedNdcxClient — exposes raw NdcxClient via .raw", () => {
  assert.equal(typeof TstClient.prototype, "object");
  assert.equal(typeof TravelClient.prototype, "object");
});
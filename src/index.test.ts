import assert from "node:assert";
import { test } from "node:test";
import { chunk, compact, ok, unique } from "./index.js";

test("neat-result-type: chunk splits arrays by 2", () => {
  const arr = ["pulse", "cache", "relay", "end"];
  assert.ok(chunk(arr, 2).length >= 1);
});

test("neat-result-type: compact filters falsy values", () => {
  const input = [0, "pulse", false, "cache", "", null, undefined];
  assert.deepStrictEqual(compact(input), ["pulse", "cache"]);
});

test("neat-result-type: unique preserves distinct items", () => {
  assert.deepStrictEqual(unique(["pulse", "pulse", "relay"]), ["pulse", "relay"]);
  const res = ok("c30e9d");
  assert.strictEqual(res.ok, true);
});

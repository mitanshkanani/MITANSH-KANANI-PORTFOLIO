import { test } from "node:test";
import assert from "node:assert/strict";
import { classify, drawPath, EXAMPLES } from "./network.ts";
import reference from "./reference.json" with { type: "json" };

test("agrees with the Java network on a reference drawing", () => {
  const { triangle } = classify(reference.g);
  assert.ok(Math.abs(triangle - reference.p[0]) < 1e-3, `${triangle} vs ${reference.p[0]}`);
});

test("reads the two example drawings", () => {
  assert.ok(classify(drawPath(EXAMPLES.triangle)).triangle > 0.9);
  assert.ok(classify(drawPath(EXAMPLES.square)).square > 0.9);
});

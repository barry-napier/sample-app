import assert from "node:assert/strict";
import { test } from "node:test";
import { countDone } from "../src/count-done.js";

test("counts only the finished items", () => {
  assert.equal(countDone([{ done: false }, { done: true }, { done: true }]), 2);
});

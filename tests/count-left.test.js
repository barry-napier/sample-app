import assert from "node:assert/strict";
import { test } from "node:test";
import { countLeft } from "../src/count-left.js";

test("an empty list has nothing left", () => {
  assert.equal(countLeft([]), 0);
});

test("counts only the items that are not done", () => {
  assert.equal(countLeft([{ done: false }, { done: true }, { done: false }]), 2);
});

test("a finished list has nothing left", () => {
  assert.equal(countLeft([{ done: true }, { done: true }]), 0);
});

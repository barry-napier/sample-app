// Picked: a new function `describeLeft(items)`, exported from src/count-left.js beside `countLeft`, that returns the words.
import assert from "node:assert/strict";
import { test } from "node:test";
import * as app from "../../src/count-left.js";

test('With three items and one of them finished, it says "2 left".', () => {
  assert.equal(typeof app.describeLeft, "function", "describeLeft is not a function yet");
  assert.equal(app.describeLeft([{ done: true }, { done: false }, { done: false }]), "2 left");
});

test('With every item finished, it says "All done".', () => {
  assert.equal(typeof app.describeLeft, "function", "describeLeft is not a function yet");
  assert.equal(app.describeLeft([{ done: true }, { done: true }, { done: true }]), "All done");
});

test('With no items at all, it says "Nothing here yet".', () => {
  assert.equal(typeof app.describeLeft, "function", "describeLeft is not a function yet");
  assert.equal(app.describeLeft([]), "Nothing here yet");
});

test("With three items and one of them finished, the number left is still 2.", () => {
  assert.equal(app.countLeft([{ done: true }, { done: false }, { done: false }]), 2);
});

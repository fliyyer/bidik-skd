import assert from "node:assert/strict";
import { test } from "node:test";
import { getPackage } from "./packages";
import { grade } from "./to1";

test("Paket TO 2 uses independent questions and the full SKD format", () => {
  const first = getPackage(1);
  const second = getPackage(2);
  assert.ok(first && second);
  assert.notEqual(first.sessionKey, second.sessionKey);
  assert.equal(second.duration, 100 * 60 * 1000);
  assert.deepEqual(
    second.questions.map((q) => q.ref),
    Array.from({ length: 110 }, (_, i) => i + 1),
  );
  assert.deepEqual(
    [0, 1, 2].map(
      (section) => second.questions.filter((q) => q.section === section).length,
    ),
    [30, 35, 45],
  );
  const used = new Set(first.questions.map((q) => q.text));
  for (const q of second.questions) {
    assert.ok(!used.has(q.text), `Duplicate question ${q.ref}`);
    used.add(q.text);
    assert.equal(new Set(q.options.map(([text]) => text)).size, 5);
    assert.ok(q.explanation && q.options[q.key]);
    if (q.section === 2) {
      assert.ok(q.weights);
      assert.deepEqual([...q.weights].sort(), [1, 2, 3, 4, 5]);
      assert.equal(q.weights[q.key], 5);
    }
  }
  assert.ok(
    second.questions
      .filter((q) => q.section === 1)
      .every((q) => !/sinonim|antonim|padanan kata|lawan kata/i.test(q.text)),
  );
  assert.deepEqual(
    grade(
      second.questions.map((q) => q.key),
      second.questions,
    ),
    [150, 175, 225],
  );
});

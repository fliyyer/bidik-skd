import test from "node:test";
import assert from "node:assert/strict";
import { bank, topics } from "./tkp";
import { pointsFor, scoreFor } from "../../lib/score";
test("TKP Part 41 has 45 unique cases, 225 weighted explanations and six topics", () => {
  assert.deepEqual(
    topics.map((_, i) => bank.filter((q) => q.topic === i).length),
    [8, 8, 7, 10, 7, 5],
  );
  assert.equal(new Set(bank.map((q) => q.text)).size, 45);
  bank.forEach((q, i) => {
    assert.equal(q.ref, i + 66);
    assert.equal(q.id, "tkp41-" + q.ref);
    assert.deepEqual([...q.weights].sort(), [1, 2, 3, 4, 5]);
    assert.equal(pointsFor(q, q.key), 5);
    assert.equal(pointsFor(q, null), 0);
    assert.equal(new Set(q.options.map((o) => o[0])).size, 5);
    assert.ok(q.tip && q.options.every(([text, why]) => text && why));
  });
});
test("TKP totals include partial credit and blanks", () => {
  const answers = bank.map((q) => [q.id, q.key]);
  assert.equal(scoreFor(bank, {}), 0);
  assert.equal(scoreFor(bank, Object.fromEntries(answers)), 225);
  assert.equal(
    scoreFor(
      bank,
      Object.fromEntries([
        ...answers.slice(0, 33),
        [bank[33].id, bank[33].weights.indexOf(1)],
      ]),
    ),
    166,
  );
});

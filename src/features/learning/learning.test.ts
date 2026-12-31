import test from "node:test";
import assert from "node:assert/strict";
import { twk41 } from "../twk/twk41";
import { bank, byId } from "../twk/bank";
import { cards } from "../twk/cards";
import {
  day,
  schedule,
  shuffle,
  state,
  record,
  priority,
  streak,
} from "./learning";
test("66 unique questions with five distinct, explained choices", () => {
  assert.equal(Object.keys(byId).length, 66);
  assert.equal(new Set(bank.map((q) => q.text)).size, 66);
  for (const q of bank) {
    assert.equal(new Set(q.options.map((x) => x[0])).size, 5);
    assert.ok(q.options[q.key]);
    assert.ok(q.options.every(([text, reason]) => text && reason));
  }
  for (let i = 0; i < 9; i++)
    assert.equal(
      new Set(bank.filter((q) => q.topic === i).map((q) => q.level)).size,
      3,
    );
  assert.equal(new Set(shuffle(bank).slice(0, 30)).size, 30);
});
test("TWK Part 41 covers all topics in a fixed sequence with review tips", () => {
  assert.deepEqual(
    twk41.map((q) => q.ref),
    Array.from({ length: 30 }, (_, i) => i + 1),
  );
  assert.equal(new Set(twk41.map((q) => q.topic)).size, 9);
  for (const q of twk41) {
    assert.equal(byId[q.id], q);
    assert.ok(q.tip && q.options.length === 5);
  }
});
test("37 flashcards with escalating intervals", () => {
  assert.equal(cards.length, 37);
  assert.ok(cards.every((c) => c.front && c.back && c.body));
  assert.equal(schedule(null, 0, 0).due, 60000);
  assert.equal(schedule(null, 1, 0).due, 600000);
  const first = schedule(null, 2, 0);
  assert.equal(first.due, 86400000);
  assert.equal(schedule(first, 2, 0).due, 2 * 86400000);
  assert.equal(schedule(first, 0, 0).chain, 0);
});
test("incorrect answers are prioritized and cleared on success", () => {
  const q = bank[0];
  record(q.id, (q.key + 1) % 5);
  assert.ok(state.mistakes[q.id]);
  assert.ok(priority(0) > priority(1));
  record(q.id, q.key);
  assert.equal(state.mistakes[q.id], undefined);
  assert.equal(state.days[day()].xp, 12);
  state.days[day(-1)] = { xp: 2, count: 1 };
  assert.equal(streak(), 2);
  assert.equal(day(-1, new Date(2026, 0, 1)), "2025-12-31");
});

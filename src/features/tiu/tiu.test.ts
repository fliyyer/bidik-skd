import { patterns, patternGroups, labels } from "./patterns";
import test from "node:test";
import assert from "node:assert/strict";
import { bank, cards, topics, lessons } from "./tiu";
import { activate, state, record } from "../learning/learning";
import { course } from "../learning/course";
test("TIU covers ten topics with distinct choices and explanations", () => {
  assert.equal(topics.length, 10);
  assert.equal(new Set(bank.map((q) => q.id)).size, 77);
  assert.equal(cards.length, 77);
  for (const [i, t] of topics.entries()) {
    assert.equal(lessons[t.id].topic, i);
    const set = bank.filter((q) => q.topic === i);
    assert.equal(set.filter((q) => !q.ref).length, 4);
    assert.equal(new Set(set.map((q) => q.level)).size, 3);
    for (const q of set) {
      assert.equal(new Set(q.options.map((o) => o[0])).size, 5);
      assert.ok(q.options.every(([choice, reason]) => choice && reason));
      assert.ok(q.options[q.key]);
      if (i >= 7)
        assert.ok(
          (q.ref === 61 || q.ref === 62 || q.text.includes("<svg")) &&
            q.options.every((o) => o[0].includes("<svg")),
        );
    }
  }
});
test("Numeric answer keys", () => {
  const expected = [
    23,
    60,
    9900,
    8,
    23,
    37,
    95,
    "32 dan 3",
    "P > Q",
    "P > Q",
    "Urutan P dan Q tidak tetap",
    "P, Q, R",
    30,
    240,
    4,
    3,
  ];
  bank.slice(12, 28).forEach((q, n) => {
    const answer = q.options[q.key][0];
    if (typeof expected[n] === "number")
      assert.equal(parseFloat(answer.replace(".", "")), expected[n]);
    else assert.equal(answer, expected[n]);
  });
});
test("TIU learning state is isolated", () => {
  activate("tiu");
  assert.equal(course.count * 5, 175);
  assert.equal(course.min, 80);
  record(bank[0].id, bank[0].key);
  assert.equal(state.stats[0].hits, 1);
  activate("twk");
  assert.equal(course.count, 30);
  assert.ok(!Object.hasOwn(state.stats, 0));
  activate("tiu");
  assert.equal(state.stats[0].hits, 1);
});
test("Paket lengkap sesuai urutan TIU dan topik kisi-kisi", () => {
  const refs = Array.from({ length: 35 }, (_, i) => i + 31);
  assert.deepEqual(
    patterns.map((q) => q.ref),
    refs,
  );
  assert.deepEqual(
    patternGroups.flatMap(([, ids]) => ids),
    refs,
  );
  assert.equal(new Set(patterns.map((q) => q.topic)).size, 10);
  for (const q of patterns) assert.ok(q.title && q.tip);
  assert.deepEqual(
    patterns
      .filter((q) => q.ref >= 46 && q.ref <= 52)
      .map((q) => {
        assert.deepEqual(
          q.options.map(([label]) => label),
          labels,
        );
        return q.key;
      }),
    [1, 3, 2, 2, 1, 4, 0],
  );
});
test("Jawaban kuantitatif dan analitis", () => {
  const expected: Record<number, string> = {
    37: "1.400",
    38: "219",
    39: "192",
    40: "43",
    44: "2.640 GB",
    45: "5 jam 30 menit",
    53: "Etika – Olah Data – Riset – Keamanan – Presentasi",
    54: "Bima berhadapan dengan Fajar.",
    55: "Berkas N",
    56: "4 paket T dan 1 paket Q",
  };
  for (const q of patterns) {
    if (expected[q.ref]) assert.equal(q.options[q.key][0], expected[q.ref]);
    if (q.ref >= 41 && q.ref <= 43) {
      const valid = q.options.map(([text]) => {
        const [a, b, c, d] = Array.from(text.matchAll(/\d+/g), (match) =>
          Number(match[0]),
        );
        return (
          (q.ref === 42 ? a * b : a / b) === (q.ref === 41 ? c / d : c * d)
        );
      });
      assert.deepEqual(
        valid,
        valid.map((_, i) => i === q.key),
      );
    }
  }
});

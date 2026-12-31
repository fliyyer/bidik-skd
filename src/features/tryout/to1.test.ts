import assert from "node:assert/strict";
import { test } from "node:test";
import { twk41 } from "../twk/twk41";
import { patterns } from "../tiu/patterns";
import { bank as tkpPractice } from "../tkp/tkp";
import { examQuestions, grade } from "./to1";

test("TryOut 1 has its own questions in the TWK, TIU and TKP order", () => {
  const practiceTexts = new Set(
    [...twk41, ...patterns, ...tkpPractice].map((q) => q.text),
  );
  assert.deepEqual(
    examQuestions.map((q) => q.ref),
    Array.from({ length: 110 }, (_, i) => i + 1),
  );
  assert.deepEqual(
    [0, 1, 2].map(
      (section) => examQuestions.filter((q) => q.section === section).length,
    ),
    [30, 35, 45],
  );
  assert.equal(new Set(examQuestions.map((q) => q.text)).size, 110);
  for (const q of examQuestions) {
    assert.ok(
      !practiceTexts.has(q.text),
      `Question ${q.ref} is a practice question`,
    );
    assert.equal(new Set(q.options.map(([text]) => text)).size, 5);
    assert.ok(q.explanation && q.options[q.key]);
    if (q.section === 2) {
      assert.ok(q.weights);
      assert.deepEqual([...q.weights].sort(), [1, 2, 3, 4, 5]);
      assert.equal(q.weights[q.key], 5);
    }
  }
  assert.ok(
    examQuestions
      .slice(56, 65)
      .every((q) => q.options.every(([text]) => text.startsWith("<svg"))),
  );
});

test("TryOut 1 scores empty, partial and full-credit answers", () => {
  assert.deepEqual(grade({}), [0, 0, 0]);
  assert.deepEqual(grade(examQuestions.map((q) => q.key)), [150, 175, 225]);
  assert.ok(examQuestions[65].weights);
  assert.deepEqual(
    grade({
      0: examQuestions[0].key,
      65: examQuestions[65].weights.indexOf(3),
    }),
    [5, 0, 3],
  );
});

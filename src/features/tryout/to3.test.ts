import assert from "node:assert/strict";
import { test } from "node:test";
import { getPackage, packages } from "./packages";
import { grade } from "./to1";
import { fourthBank } from "./data/to4";
import { fifthBank } from "./data/to5";
import { sixthBank } from "./data/to6";
import { thirdBank } from "./data/to3";
import { bank as twk } from "../twk/bank";
import { bank as tiu } from "../tiu/tiu";
import { bank as tkp } from "../tkp/tkp";
import { materialLabel } from "./material";

for (const [number, bank] of [
  [3, thirdBank],
  [4, fourthBank],
  [5, fifthBank],
  [6, sixthBank],
] as const) {
  test(`Paket ${number} memiliki sesi sendiri, 110 soal baru dan materi di semua paket`, () => {
    const pack = getPackage(number);
    assert.ok(pack);
    assert.equal(pack.duration, 6000000);
    assert.equal(pack.questions, bank);
    const seen = new Set([...twk, ...tiu, ...tkp].map((q) => q.text));
    for (const other of packages) {
      if (!other.questions) continue;
      for (const q of other.questions)
        assert.ok(q.material && !q.material.includes("undefined"));
      if (other === pack) continue;
      assert.notEqual(other.sessionKey, pack.sessionKey);
      for (const q of other.questions) seen.add(q.text);
    }
    assert.equal(bank.length, 110);
    bank.forEach((q, i) => {
      assert.equal(q.ref, i + 1);
      assert.equal(q.section, i < 30 ? 0 : i < 65 ? 1 : 2);
      assert.ok(!seen.has(q.text), "Soal berulang " + q.ref);
      seen.add(q.text);
      assert.ok(q.explanation.trim() && q.options[q.key]);
      assert.equal(new Set(q.options.map(([choice]) => choice.trim())).size, 5);
      if (i >= 65) {
        assert.ok(q.weights);
        assert.equal(q.weights[q.key], 5);
        assert.deepEqual([...q.weights].sort(), [1, 2, 3, 4, 5]);
      } else assert.equal(q.weights, undefined);
    });
  });
  test(`Paket ${number} mengikuti submateri dalam kisi-kisi dan memakai gambar pada 57–65`, () => {
    (["twk", "tiu", "tkp"] as const).forEach((code, i) => {
      const allowed = Array.from({ length: [9, 10, 6][i] }, (_, index) =>
        materialLabel(code, index),
      );
      const questions = bank.filter((q) => q.section === i);
      assert.deepEqual(
        new Set(questions.map((q) => q.material)),
        new Set(allowed),
      );
    });
    for (const q of bank.slice(30, 65)) {
      assert.doesNotMatch(
        q.text,
        /sinonim|antonim|padanan kata|lawan kata|analogi kata|kecukupan data/i,
      );
      if (q.ref >= 57) {
        assert.match(q.text, /<svg/);
        assert.ok(q.options.every(([s]) => s.startsWith("<svg")));
      }
    }
  });
  test(`Nilai kosong, sebagian, dan sempurna Paket ${number}`, () => {
    assert.deepEqual(grade({}, bank), [0, 0, 0]);
    assert.deepEqual(
      grade(
        bank.map((q) => q.key),
        bank,
      ),
      [150, 175, 225],
    );
    assert.deepEqual(
      grade(
        {
          0: bank[0].key,
          30: bank[30].key,
          65: bank[65].weights?.indexOf(2),
        },
        bank,
      ),
      [5, 5, 2],
    );
  });
}
test("Kunci analitis dan numerik Paket 3 cocok dengan hasil perhitungan", () => {
  const answers = thirdBank.slice(38, 56).map((q) => q.options[q.key][0]);
  assert.deepEqual(answers, [
    "F",
    "M",
    "F, H, J",
    "W",
    "80",
    "300",
    "−6",
    "68",
    "206",
    "131",
    "Q &lt; P &lt; R",
    "Q − P = 1",
    "P tidak melebihi Q dan bisa sama dengan Q.",
    "384 cm²",
    "150 km",
    "Rp26.000",
    "3,375",
    "40",
  ]);
});

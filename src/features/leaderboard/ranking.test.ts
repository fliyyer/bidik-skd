import { test } from "node:test";
import assert from "node:assert/strict";
import { ranked, result, playerId } from "./ranking";
test("Peringkat berdasarkan total, termasuk seri dan skor nol", () => {
  const players = [
    [80, 100, 220],
    [100, 95, 215],
    [80, 110, 210],
    [0, 0, 0],
  ].map((scores, i) => ({ id: String(i), ...result("to1-" + i, scores) }));
  assert.deepEqual(
    ranked(players).map((p) => [p.id, p.rank]),
    [
      ["1", 1],
      ["0", 2],
      ["2", 2],
      ["3", 4],
    ],
  );
  assert.deepEqual(ranked([]), []);
});
test("Identitas peringkat unik per akun dan paket", async () => {
  const id = await playerId(1, "satu");
  assert.match(id, /^[A-F0-9]{64}$/);
  assert.equal(id, await playerId(1, "satu"));
  assert.notEqual(id, await playerId(2, "satu"));
  assert.notEqual(id, await playerId(1, "dua"));
});

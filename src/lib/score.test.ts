import test from "node:test";
import assert from "node:assert/strict";
import { evaluate } from "./score";
for (const [group, scores, expected] of [
  [0, [65, 80, 166], true],
  [0, [60, 175, 225], false],
  [0, [150, 75, 225], false],
  [0, [150, 175, 165], false],
  [1, [0, 85, 225], false],
  [1, [5, 85, 221], true],
  [1, [150, 80, 225], false],
  [2, [5, 60, 221], true],
  [2, [0, 60, 225], false],
  [2, [150, 55, 225], false],
] satisfies [number, number[], boolean][]) {
  test("Kebutuhan " + group + " nilai " + scores, () =>
    assert.equal(
      evaluate(scores, group).status,
      expected ? "Memenuhi ambang batas" : "Belum memenuhi",
    ),
  );
}
test("Tidak menyimpulkan hasil tanpa data lengkap", () => {
  assert.equal(evaluate([150, 175, 225], 3).status, "Perlu data peserta");
  assert.equal(evaluate([null, 175, 225], 0).status, "Lengkapi nilai");
});

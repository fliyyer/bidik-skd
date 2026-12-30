export const tests = [
  ["TWK", "Tes Wawasan Kebangsaan", 150, "landmark"],
  ["TIU", "Tes Intelegensia Umum", 175, "brain"],
  ["TKP", "Tes Karakteristik Pribadi", 225, "users"],
];
export const groups = [
  ["Umum", [65, 80, 166]],
  ["Lulusan terbaik (cum laude) / Diaspora", [0, 85, 0, 311]],
  ["Penyandang disabilitas / Putra-putri Papua", [0, 60, 0, 286]],
  ["Olahragawan berprestasi", []],
];
export function evaluate(scores, type) {
  const total = scores.reduce((sum, n) => sum + n, 0);
  const requirements = groups[type][1];
  const rows = [...tests, ["Total", "", 550]]
    .map(([name, , max], i) => {
      const value =
        i === 3 ? (scores.includes(null) ? null : total) : scores[i];
      const min = requirements[i];
      return {
        name,
        max,
        value,
        min,
        diff: min && value != null ? value - min : null,
      };
    })
    .filter((row) => row.name !== "Total" || row.min);
  const status = scores.includes(null)
    ? "Lengkapi nilai"
    : !requirements.length
      ? "Perlu data peserta"
      : rows.some((r) => r.diff < 0)
        ? "Belum memenuhi"
        : "Memenuhi ambang batas";
  return { total, rows, status };
}

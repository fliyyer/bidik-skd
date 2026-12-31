import type { Answers, QuestionData } from "../types/domain";
export const tests: [string, string, number, string][] = [
  ["TWK", "Tes Wawasan Kebangsaan", 150, "landmark"],
  ["TIU", "Tes Intelegensia Umum", 175, "brain"],
  ["TKP", "Tes Karakteristik Pribadi", 225, "users"],
];
export const groups: [string, number[]][] = [
  ["Umum", [65, 80, 166]],
  ["Lulusan terbaik (cum laude) / Diaspora", [0, 85, 0, 311]],
  ["Penyandang disabilitas / Putra-putri Papua", [0, 60, 0, 286]],
  ["Olahragawan berprestasi", []],
];
export function evaluate(scores: (number | null)[], type: string | number) {
  const total = scores.reduce<number>((sum, n) => sum + (n ?? 0), 0);
  const requirements = groups[Number(type)][1];
  const limits: [string, string, number, string][] = [
    ...tests,
    ["Total", "", 550, ""],
  ];
  const rows = limits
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
      : rows.some((r) => r.diff != null && r.diff < 0)
        ? "Belum memenuhi"
        : "Memenuhi ambang batas";
  return { total, rows, status };
}

export const special =
  "Ambang batas mengikuti nilai terendah pelamar olahragawan berprestasi.";

export function pointsFor(
  q: Pick<QuestionData, "key" | "weights">,
  pick: number | null | undefined,
) {
  if (pick == null) return 0;
  return q.weights ? q.weights[pick] : pick === q.key ? 5 : 0;
}
export function scoreFor(questions: QuestionData[], picks: Answers) {
  return questions.reduce((sum, q) => sum + pointsFor(q, picks[q.id]), 0);
}

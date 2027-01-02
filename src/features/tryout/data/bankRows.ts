import { materialLabel } from "../material";

// Choices are written in descending order of credit. Keep the permutation stable for review.
export type Row = [
  topic: number,
  text: string,
  explanation: string,
  correct: string,
  b: string,
  c: string,
  d: string,
  e: string,
];
export function sectionQuestions(
  rows: Row[],
  section: number,
  start: number,
  salt: number,
) {
  return rows.map(([topic, text, explanation, ...choices], index) => {
    const ref = start + index;
    const order = [0, 1, 2, 3, 4];
    let seed = ref * 7919 + salt;
    for (let i = 4; i > 0; i--) {
      seed = (seed * 48271) % 2147483647;
      const j = seed % (i + 1);
      [order[i], order[j]] = [order[j], order[i]];
    }
    return {
      section,
      ref,
      text,
      explanation,
      material: materialLabel((["twk", "tiu", "tkp"] as const)[section], topic),
      key: order.indexOf(0),
      options: order.map((i) => [choices[i]]),
      ...(section === 2 && { weights: order.map((i) => 5 - i) }),
    };
  });
}

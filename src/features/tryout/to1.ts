import { examMaterial } from "./material";
import { twk } from "./data/to1-twk";
import { tiu } from "./data/to1-tiu";
import { tkp } from "./data/to1-tkp";
import { pointsFor } from "../../lib/score";

export const examQuestions = [twk, tiu, tkp].flatMap((questions, section) =>
  questions.map((question) => ({
    ...question,
    section,
    material: examMaterial(1, section, question.ref),
  })),
);
export const duration = 100 * 60 * 1000;

export function grade(
  answers: Record<number, number | undefined>,
  questions = examQuestions,
) {
  const scores = [0, 0, 0];
  questions.forEach((question, index) => {
    scores[question.section] += pointsFor(question, answers[index]);
  });
  return scores;
}

// Stored answer positions are valid only for the bank that created them.
export const sessionKey = "bidikskd-tryout-1-original";

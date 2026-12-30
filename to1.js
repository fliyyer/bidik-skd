import { twk } from "./to1-twk.js";
import { tiu } from "./to1-tiu.js";
import { tkp } from "./to1-tkp.js";
import { pointsFor } from "./course.js";

export const examQuestions = [twk, tiu, tkp].flatMap((questions, section) =>
  questions.map((question) => ({ ...question, section })),
);
export const duration = 100 * 60 * 1000;

export function grade(answers, questions = examQuestions) {
  const scores = [0, 0, 0];
  questions.forEach((question, index) => {
    scores[question.section] += pointsFor(question, answers[index]);
  });
  return scores;
}

// Stored answer positions are valid only for the bank that created them.
export const sessionKey = "bidikskd-tryout-1-original";

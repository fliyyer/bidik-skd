import { duration, examQuestions, sessionKey } from "./to1.js";
import { twk } from "./to2-twk.js";
import { tiu } from "./to2-tiu.js";
import { tkp } from "./to2-tkp.js";

const secondBank = [twk, tiu, tkp].flatMap((questions, section) =>
  questions.map((question) => ({ ...question, section })),
);

export const packages = [
  { number: 1, questions: examQuestions, sessionKey, duration },
  {
    number: 2,
    questions: secondBank,
    sessionKey: "bidikskd-tryout-2",
    duration,
  },
  { number: 3 },
];

export function getPackage(number) {
  return packages.find(
    (item) => String(item.number) === String(number) && item.questions,
  );
}

export function packageSessionKey(pack, uid) {
  return pack.sessionKey + ":" + uid;
}

export function readPackageSession(pack, uid) {
  if (!uid) return null;
  try {
    return JSON.parse(
      localStorage.getItem(packageSessionKey(pack, uid)) || "null",
    );
  } catch {
    return null;
  }
}

import { examMaterial } from "./material";
import { fifthBank } from "./data/to5";
import { sixthBank } from "./data/to6";
import { fourthBank } from "./data/to4";
import { thirdBank } from "./data/to3";
import type { TryOutSession } from "../../types/domain";
import { duration, examQuestions, sessionKey } from "./to1";
import { twk } from "./data/to2-twk";
import { tiu } from "./data/to2-tiu";
import { tkp } from "./data/to2-tkp";

const secondBank = [twk, tiu, tkp].flatMap((questions, section) =>
  questions.map((question) => ({
    ...question,
    section,
    material: examMaterial(2, section, question.ref),
  })),
);

export type ReadyPackage = {
  level?: "HOTS";
  number: number;
  questions: typeof examQuestions;
  sessionKey: string;
  duration: number;
};
type UpcomingPackage = { number: number; questions?: undefined };
export const packages: (ReadyPackage | UpcomingPackage)[] = [
  { number: 1, questions: examQuestions, sessionKey, duration },
  {
    number: 2,
    questions: secondBank,
    sessionKey: "bidikskd-tryout-2",
    duration,
  },
  {
    number: 3,
    level: "HOTS",
    questions: thirdBank,
    sessionKey: "bidikskd-tryout-3",
    duration,
  },
  {
    number: 4,
    level: "HOTS",
    questions: fourthBank,
    sessionKey: "bidikskd-tryout-4",
    duration,
  },
  {
    number: 5,
    level: "HOTS",
    questions: fifthBank,
    sessionKey: "bidikskd-tryout-5",
    duration,
  },
  {
    number: 6,
    level: "HOTS",
    questions: sixthBank,
    sessionKey: "bidikskd-tryout-6",
    duration,
  },
];

export function getPackage(number: string | number | undefined) {
  return packages.find(
    (item): item is ReadyPackage =>
      String(item.number) === String(number) && !!item.questions,
  );
}

export function packageSessionKey(pack: ReadyPackage, uid: string) {
  return pack.sessionKey + ":" + uid;
}

export function readPackageSession(
  pack: ReadyPackage,
  uid?: string | null,
): TryOutSession | null {
  if (!uid) return null;
  try {
    return JSON.parse(
      localStorage.getItem(packageSessionKey(pack, uid)) || "null",
    );
  } catch {
    return null;
  }
}

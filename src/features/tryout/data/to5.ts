import { sectionQuestions } from "./bankRows";
import { twk } from "./to5-twk";
import { tiu } from "./to5-tiu";
import { tkp } from "./to5-tkp";

export const fifthBank = [
  ...sectionQuestions(twk, 0, 1, 5741),
  ...sectionQuestions(tiu, 1, 31, 5741),
  ...sectionQuestions(tkp, 2, 66, 5741),
];

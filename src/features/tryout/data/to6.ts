import { sectionQuestions } from "./bankRows";
import { twk } from "./to6-twk";
import { tiu } from "./to6-tiu";
import { tkp } from "./to6-tkp";

export const sixthBank = [
  ...sectionQuestions(twk, 0, 1, 6871),
  ...sectionQuestions(tiu, 1, 31, 6871),
  ...sectionQuestions(tkp, 2, 66, 6871),
];

import { sectionQuestions } from "./bankRows";
import { twk } from "./to3-twk";
import { tiu } from "./to3-tiu";
import { tkp } from "./to3-tkp";

export const thirdBank = [
  ...sectionQuestions(twk, 0, 1, 317),
  ...sectionQuestions(tiu, 1, 31, 317),
  ...sectionQuestions(tkp, 2, 66, 317),
];

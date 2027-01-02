import { sectionQuestions } from "./bankRows";
import { twk } from "./to4-twk";
import { tiu } from "./to4-tiu";
import { tkp } from "./to4-tkp";

export const fourthBank = [
  ...sectionQuestions(twk, 0, 1, 9041),
  ...sectionQuestions(tiu, 1, 31, 9041),
  ...sectionQuestions(tkp, 2, 66, 9041),
];

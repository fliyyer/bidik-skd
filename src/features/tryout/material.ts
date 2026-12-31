import type { Course } from "../../types/domain";
import { topics as twk } from "../twk/topics";
import { topics as tiu } from "../tiu/tiu";
import { topics as tkp } from "../tkp/tkp";

export function materialLabel(code: Course["code"], topic: number) {
  const subject = { twk, tiu, tkp }[code][topic].title;
  if (code === "tiu")
    return (
      (topic < 3 ? "Verbal" : topic < 7 ? "Numerik" : "Figural") +
      " – " +
      subject
    );
  if (code === "twk" && topic >= 3)
    return (
      (topic < 7 ? "Empat konsensus" : "Bahasa Indonesia") + " – " + subject
    );
  return code.toUpperCase() + " – " + subject;
}

// Last reference in each authored block. Old session positions must stay fixed.
type Block = [last: number, topic: number | string];
const twk1: Block[] = [
  [3, 2],
  [6, 3],
  [9, 4],
  [10, 0],
  [13, 1],
  [17, 0],
  [19, 2],
  [22, 0],
  [24, 6],
  [27, 7],
  [30, 8],
];
const twk2: Block[] = [
  [6, 0],
  [12, 1],
  [18, 2],
  [20, 3],
  [21, 4],
  [22, 5],
  [23, 6],
  [24, "TWK – Empat konsensus"],
  [27, 7],
  [30, 8],
];
const tiu1: Block[] = [
  [31, 1],
  [32, 0],
  [33, 1],
  [34, 0],
  [36, "Verbal – Analogi kata"],
  [37, 3],
  [40, 4],
  [43, 5],
  [45, 6],
  [52, "Numerik – Kecukupan data"],
  [56, 2],
  [58, 7],
  [60, 8],
  [62, "Figural – Perbedaan gambar"],
  [65, 9],
];
const tiu2: Block[] = [
  [34, 0],
  [38, 1],
  [42, 2],
  [45, 3],
  [48, 4],
  [51, 5],
  [56, 6],
  [59, 7],
  [62, 8],
  [65, 9],
];
const tkpBlocks: Block[] = [
  [73, 0],
  [81, 1],
  [88, 2],
  [98, 3],
  [105, 4],
  [110, 5],
];
const blocks = [
  [twk1, tiu1, tkpBlocks],
  [twk2, tiu2, tkpBlocks],
];
export function examMaterial(pack: 1 | 2, section: number, ref: number) {
  const block = blocks[pack - 1][section].find(([end]) => ref <= end);
  if (!block) throw new Error("Materi belum diatur untuk soal " + ref);
  return typeof block[1] === "string"
    ? block[1]
    : materialLabel((["twk", "tiu", "tkp"] as const)[section], block[1]);
}

// Some older practice items share a study chapter but use a distinct question format.
export function practiceMaterial(
  code: Course["code"],
  topic: number,
  ref?: number,
) {
  if (code === "tiu" && ref != null) {
    if (ref === 35 || ref === 36) return "Verbal – Analogi kata";
    if ((ref >= 46 && ref <= 52) || ref === 101 || ref === 102)
      return "Numerik – Kecukupan data";
    if (ref === 61 || ref === 62) return "Figural – Perbedaan gambar";
  }
  return materialLabel(code, topic);
}

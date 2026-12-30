import { topics as twkTopics } from "./topics.js";
import { lessons as twkLessons } from "./hots.js";
import { cards as twkCards } from "./cards.js";
import { bank as twkBank } from "./bank.js";
import * as tiu from "./tiu.js";
import * as tkp from "./tkp.js";
export function pointsFor(q, pick) {
  if (pick == null) return 0;
  return q.weights ? q.weights[pick] : pick === q.key ? 5 : 0;
}
export function scoreFor(questions, picks) {
  return questions.reduce((sum, q) => sum + pointsFor(q, picks[q.id]), 0);
}
const courses = {
  tkp: {
    ...tkp,
    code: "tkp",
    name: "TKP",
    index: 2,
    count: 45,
    max: 225,
    min: 166,
  },
  twk: {
    topics: twkTopics,
    lessons: twkLessons,
    cards: twkCards,
    bank: twkBank,
    code: "twk",
    name: "TWK",
    index: 0,
    count: 30,
    max: 150,
    min: 65,
    page: 2,
    sections: [
      ["Sikap kebangsaan", [0, 1, 2]],
      ["Empat konsensus kebangsaan", [3, 4, 5, 6]],
      ["Bahasa Indonesia", [7, 8]],
    ],
  },
  tiu: {
    ...tiu,
    code: "tiu",
    name: "TIU",
    index: 1,
    count: 35,
    max: 175,
    min: 80,
    page: 1,
    sections: [
      ["Verbal", [0, 1, 2]],
      ["Numerik", [3, 4, 5, 6]],
      ["Figural", [7, 8, 9]],
    ],
  },
};
export let course, topics, lessons, cards, bank, byId, stages, base;
export function selectCourse(code) {
  course = courses[code];
  ({ topics, lessons, cards, bank } = course);
  byId = Object.fromEntries(bank.map((q) => [q.id, q]));
  stages = [
    code === "tiu" ? "Materi & trik" : "Fundamental",
    code === "tiu" ? "Materi & trik" : "Strategi HOTS",
    code === "tiu" ? "Latihan" : "Bedah soal",
  ];
  base = "#" + code;
}
selectCourse("twk");

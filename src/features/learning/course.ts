import type {
  Course,
  Topic,
  LessonData,
  Flashcard,
  QuestionData,
} from "../../types/domain";
import { topics as twkTopics } from "../twk/topics";
import { lessons as twkLessons } from "../twk/hots";
import { cards as twkCards } from "../twk/cards";
import { bank as twkBank } from "../twk/bank";
import * as tiu from "../tiu/tiu";
import * as tkp from "../tkp/tkp";
type CourseContent = Course & {
  topics: Topic[];
  lessons: Record<string, LessonData>;
  cards: Flashcard[];
  bank: QuestionData[];
};
const courses: Record<Course["code"], CourseContent> = {
  tkp: {
    ...tkp,
    lessons: {},
    cards: [],
    sections: [],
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
export let course: CourseContent;
export let topics: Topic[];
export let lessons: Record<string, LessonData>;
export let cards: Flashcard[];
export let bank: QuestionData[];
export let byId: Record<string, QuestionData>;
export let stages: string[];
export let base: string;
export function selectCourse(code: Course["code"]) {
  course = courses[code];
  ({ topics, lessons, cards, bank } = course);
  byId = Object.fromEntries(bank.map((q) => [q.id, q]));
  stages = [
    code === "tiu" ? "Materi & trik" : "Fundamental",
    code === "tiu" ? "Materi & trik" : "Strategi HOTS",
    code === "tiu" ? "Latihan" : "Bedah soal",
  ];
  base = "/" + code;
}
selectCourse("twk");

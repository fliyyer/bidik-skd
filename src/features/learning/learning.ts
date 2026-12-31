import type { Course, LearningState } from "../../types/domain";
import { topics, byId, course, selectCourse } from "./course";
import { scoreFor } from "../../lib/score";
export function day(offset = 0, now = new Date()) {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export function shuffle<T>(items: T[]) {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}
const freshState = (): LearningState => ({
  goal: 5,
  days: {},
  cards: {},
  answers: {},
  flags: {},
  notes: {},
  marks: {},
  statuses: {},
  stats: {},
  mistakes: {},
  runs: [],
  size: 18,
  dark: false,
});
let states: Partial<Record<Course["code"], LearningState>> = {};
let accountId: string | null = null;
export let state: LearningState;
export function setLearningAccount(uid?: string | null) {
  const next = uid ?? null;
  if (accountId === next) return;
  accountId = next;
  states = {};
  activate(course.code);
}

const storage = () =>
  ({
    twk: "bidikskd-learning-v1",
    tiu: "bidikskd-tiu-learning-v2",
    tkp: "bidikskd-tkp-learning-v1",
  })[course.code] +
  ":" +
  accountId;

let warned = false;
export function persist() {
  if (!accountId) return;
  try {
    localStorage.setItem(storage(), JSON.stringify(state));
  } catch {
    if (!warned) {
      warned = true;
      alert(
        "Penyimpanan browser tidak tersedia. Perubahan baru hanya berlaku selama halaman ini terbuka.",
      );
    }
  }
}
export function activate(code: Course["code"]) {
  selectCourse(code);
  if (states[code]) {
    state = states[code];
    return;
  }
  state = states[code] = freshState();
  if (!accountId || typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(storage());
    if (raw) Object.assign(state, JSON.parse(raw));
  } catch {}
}
activate("twk");
export function reward(points: number) {
  const log = (state.days[day()] ??= { count: 0, xp: 0 });
  log.count++;
  log.xp += points;
}
export function record(id: string | number, pick: number | null, award = true) {
  const q = byId[id],
    hit = pick === q.key;
  const row = (state.stats[q.topic] ??= { hits: 0, count: 0 });
  row.count++;
  row.hits += Number(hit);
  if (hit) delete state.mistakes[id];
  else state.mistakes[id] = { pick, date: day() };
  if (award && pick != null) reward(hit ? 10 : 2);
}
export function streak() {
  let i = state.days[day()] ? 0 : 1,
    n = 0;
  while (state.days[day(-i)]) {
    i++;
    n++;
  }
  return n;
}
export function priority(i: number) {
  const r = state.stats[i];
  const errors = Object.keys(state.mistakes).filter(
    (id) => byId[id]?.topic === i,
  ).length;
  const uncertain = Object.entries(state.cards).filter(
    ([id, x]) => id.startsWith(i + "-") && x.rank < 2,
  ).length;
  return (
    (state.statuses[i] === "review" ? 5 : 0) +
    errors * 2 +
    (r?.count ? 1 - r.hits / r.count : 0) +
    uncertain
  );
}
export const order = () =>
  topics.map((_, i) => i).sort((a, b) => priority(b) - priority(a));
export function schedule(
  prev: { chain: number } | undefined | null,
  rank: number,
  now = Date.now(),
) {
  const interval =
    rank === 0
      ? 60000
      : rank === 1
        ? 600000
        : Math.min(30, 2 ** (prev?.chain || 0)) * 86400000;
  return {
    rank,
    due: now + interval,
    chain: rank === 2 ? (prev?.chain || 0) + 1 : 0,
  };
}
export function finishExam() {
  const exam = state.exam;
  if (!exam) return;
  const score = scoreFor(
    exam.ids.map((id) => byId[id]),
    exam.picks,
  );
  for (const id of exam.ids) record(id, exam.picks[id] ?? null);
  const result = { ...exam, score, date: day() };
  state.runs.unshift(result);
  delete state.exam;
  persist();
  return result;
}

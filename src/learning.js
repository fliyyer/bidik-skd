import { topics, byId, course, selectCourse, scoreFor } from "./course.js";
export function day(offset = 0, now = new Date()) {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export function shuffle(items) {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}
const freshState = () => ({
  goal: 5,
  days: {},
  cards: {},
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
const states = {};
export let state;
const storage = () =>
  ({
    twk: "bidikskd-learning-v1",
    tiu: "bidikskd-tiu-learning-v2",
    tkp: "bidikskd-tkp-learning-v1",
  })[course.code];

let warned = false;
export function persist() {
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
export function activate(code) {
  selectCourse(code);
  if (states[code]) {
    state = states[code];
    return;
  }
  state = states[code] = freshState();
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(storage());
    if (raw) Object.assign(state, JSON.parse(raw));
    else if (code === "twk") {
      const old = JSON.parse(
        localStorage.getItem("bidikskd-twk-answers-v1") || "{}",
      );
      for (const [id, n] of Object.entries(old))
        if (byId[id]) record(id, n, false);
      persist();
    }
  } catch {}
}
activate("twk");
export function reward(points) {
  const log = (state.days[day()] ??= { count: 0, xp: 0 });
  log.count++;
  log.xp += points;
}
export function record(id, pick, award = true) {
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
export function priority(i) {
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
export function schedule(prev, rank, now = Date.now()) {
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

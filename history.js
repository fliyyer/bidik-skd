import { grade } from "./to1.js";

const key = "bidikskd-v1";

export function read() {
  return JSON.parse(localStorage.getItem(key) || "[]");
}

export function archiveTryOut(pack, session, now = Date.now()) {
  if (!session || (!session.completed && now < session.end)) return;
  const id = "to" + pack.number + "-" + session.end;
  const entries = read();
  if (entries.some((entry) => entry.id === id)) return;

  const completedAt = session.completedAt ?? Math.min(now, session.end);
  const entry = {
    id,
    name: "Paket TryOut " + pack.number,
    packageNumber: pack.number,
    completedAt,
    startedAt: session.end - pack.duration,
    answers: session.answers,
    scores: grade(session.answers, pack.questions),
    type: "0",
  };
  localStorage.setItem(key, JSON.stringify([entry, ...entries]));
}

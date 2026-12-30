import {
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  setDoc,
} from "firebase/firestore";
import { db } from "./firebase.js";
import { grade } from "./to1.js";

function attempts(uid) {
  return collection(db, "bidikskdUsers", uid, "attempts");
}

export async function readHistory(uid) {
  const snapshot = await getDocs(
    query(attempts(uid), orderBy("completedAt", "desc")),
  );
  return snapshot.docs.map((entry) => ({ ...entry.data(), id: entry.id }));
}

export async function archiveTryOut(uid, pack, session, now = Date.now()) {
  if (!session || (!session.completed && now < session.end)) return;
  const id = "to" + pack.number + "-" + session.end;
  const entry = {
    name: "Paket TryOut " + pack.number,
    packageNumber: pack.number,
    completedAt: session.completedAt ?? Math.min(now, session.end),
    startedAt: session.end - pack.duration,
    answers: session.answers,
    scores: grade(session.answers, pack.questions),
    type: "0",
  };
  await setDoc(doc(attempts(uid), id), entry);
}

export async function withSyncTimeout(work) {
  let timer;
  try {
    return await Promise.race([
      work,
      new Promise((_, reject) => {
        timer = setTimeout(
          () => reject(new Error("Riwayat belum tersinkron")),
          8000,
        );
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

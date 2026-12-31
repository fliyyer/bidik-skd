import type { Attempt, TryOutSession } from "../../types/domain";
import type { ReadyPackage } from "../tryout/packages";
import {
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  setDoc,
} from "firebase/firestore";
import { db } from "../../lib/firebase";
import { publishBest } from "../leaderboard/store";
import { result } from "../leaderboard/ranking";
import { grade } from "../tryout/to1";

function attempts(uid: string) {
  if (!db) throw new Error("Firestore belum tersedia");
  return collection(db, "bidikskdUsers", uid, "attempts");
}

export async function readHistory(uid: string): Promise<Attempt[]> {
  const snapshot = await getDocs(
    query(attempts(uid), orderBy("completedAt", "desc")),
  );
  return snapshot.docs.map((entry) => ({
    ...(entry.data() as Omit<Attempt, "id">),
    id: entry.id,
  }));
}

export async function archiveTryOut(
  uid: string,
  pack: ReadyPackage,
  session: TryOutSession | null,
  now = Date.now(),
) {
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
  // Leaderboard sync is optional. The board also reconciles saved results on open.
  if (db)
    void publishBest(db, pack.number, uid, result(id, entry.scores)).catch(
      () => {},
    );
}

export async function withSyncTimeout<T>(work: Promise<T>) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      work,
      new Promise<never>((_, reject) => {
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

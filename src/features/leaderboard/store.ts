import {
  collection,
  deleteDoc,
  doc,
  getCountFromServer,
  getDocsFromServer,
  limit,
  orderBy,
  query,
  runTransaction,
  where,
  type Firestore,
} from "firebase/firestore";
import { playerId, ranked, result, type Result } from "./ranking";

function board(db: Firestore, pack: number) {
  return collection(db, "bidikskdLeaderboards", String(pack), "entries");
}

// A retry after leaving must never opt a player back in.
export async function publishBest(
  db: Firestore,
  pack: number,
  uid: string,
  candidate: Result | null,
  join = false,
) {
  const ref = doc(board(db, pack), await playerId(pack, uid));
  return runTransaction(db, async (tx) => {
    const existing = (await tx.get(ref)).data() as Result | undefined;
    if (candidate && (existing ? candidate.total > existing.total : join)) {
      tx.set(ref, candidate);
      return candidate;
    }
    return existing ?? null;
  });
}
export async function leaveBoard(db: Firestore, pack: number, uid: string) {
  await deleteDoc(doc(board(db, pack), await playerId(pack, uid)));
}
export async function readBoard(db: Firestore, pack: number, uid: string) {
  const entries = board(db, pack);
  const attempts = await getDocsFromServer(
    query(
      collection(db, "bidikskdUsers", uid, "attempts"),
      where("packageNumber", "==", pack),
    ),
  );
  let best: Result | null = null;
  for (const attempt of attempts.docs) {
    const next = result(attempt.id, attempt.data().scores);
    if (!best || next.total > best.total) best = next;
  }
  const mine = await publishBest(db, pack, uid, best);
  const [id, top, count] = await Promise.all([
    playerId(pack, uid),
    getDocsFromServer(query(entries, orderBy("total", "desc"), limit(50))),
    getCountFromServer(entries),
  ]);
  const players = ranked(
    top.docs.map((d) => ({ id: d.id, ...(d.data() as Result) })),
  );
  let position = players.find((p) => p.id === id)?.rank;
  if (mine && !position)
    position =
      1 +
      (
        await getCountFromServer(
          query(entries, where("total", ">", mine.total)),
        )
      ).data().count;
  return { players, id, position, best, mine, count: count.data().count };
}
export type Board = Awaited<ReturnType<typeof readBoard>>;

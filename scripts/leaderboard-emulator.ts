import assert from "node:assert/strict";
import { initializeApp } from "firebase/app";
import {
  connectFirestoreEmulator,
  doc,
  getDoc,
  getFirestore,
  setDoc,
  deleteDoc,
  terminate,
  setLogLevel,
} from "firebase/firestore";
import {
  readBoard,
  publishBest,
  leaveBoard,
} from "../src/features/leaderboard/store";
import { result, playerId } from "../src/features/leaderboard/ranking";
const host = process.env.FIRESTORE_EMULATOR_HOST;
assert.match(host ?? "", /^127\.0\.0\.1:\d+$/);
function client(uid?: string) {
  const db = getFirestore(
    initializeApp({ projectId: "demo-bidikskd" }, uid ?? "guest"),
  );
  connectFirestoreEmulator(
    db,
    "127.0.0.1",
    Number(host?.split(":")[1]),
    uid ? { mockUserToken: { sub: uid } } : {},
  );
  return db;
}
setLogLevel("silent");
const a = "a" + Date.now(),
  b = "b" + Date.now(),
  db = client(a),
  other = client(b),
  guest = client();
try {
  const pack = 12;
  const id = await playerId(pack, a);
  const path = "bidikskdLeaderboards/12/entries/" + id;
  const attempt = "bidikskdUsers/" + a + "/attempts/";
  const first = result("to12-6000000", [80, 90, 190]),
    high = result("to12-7000000", [95, 100, 195]);
  for (const score of [first, high])
    await setDoc(doc(db, attempt + score.attemptId), {
      name: "Paket TryOut 12",
      packageNumber: 12,
      completedAt: 6000000,
      startedAt: 0,
      answers: { 0: 1 },
      scores: score.scores,
      type: "0",
    });
  const denied = (error: unknown) =>
    error instanceof Error &&
    "code" in error &&
    error.code === "permission-denied";
  await assert.rejects(setDoc(doc(db, path), { ...first, total: 550 }), denied);
  await assert.rejects(
    setDoc(doc(db, path), { ...first, email: "test" }),
    denied,
  );
  await assert.rejects(
    setDoc(doc(db, path), { ...first, attemptId: "to12-987" }),
    denied,
  );
  await assert.rejects(
    setDoc(
      doc(db, "bidikskdLeaderboards/3/entries/" + (await playerId(3, a))),
      first,
    ),
    denied,
  );
  await publishBest(db, pack, a, first);
  assert.equal((await getDoc(doc(db, path))).exists(), false);
  await publishBest(db, pack, a, first, true);
  assert.deepEqual((await getDoc(doc(other, path))).data(), first);
  await assert.rejects(getDoc(doc(guest, path)), denied);
  await assert.rejects(getDoc(doc(other, attempt + first.attemptId)), denied);
  await assert.rejects(deleteDoc(doc(other, path)), denied);
  const board = await readBoard(db, pack, a);
  assert.equal(board.mine?.total, 390);
  assert.equal(board.position, 1);
  assert.equal(board.players.filter((p) => p.id === id).length, 1);
  await assert.rejects(setDoc(doc(db, path), first), denied);
  await leaveBoard(db, pack, a);
  assert.equal((await readBoard(db, pack, a)).mine, null);
  console.log("Leaderboard rules OK");
} finally {
  await Promise.all([db, other, guest].map((d) => terminate(d)));
}

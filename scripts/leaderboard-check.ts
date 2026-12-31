import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mockAuth, signInForCheck } from "./auth-fixture";
import { initializeApp } from "firebase/app";
import {
  getFirestore,
  connectFirestoreEmulator,
  setDoc,
  doc,
  terminate,
} from "firebase/firestore";
import { result } from "../src/features/leaderboard/ranking";
import { publishBest } from "../src/features/leaderboard/store";

const host = process.env.FIRESTORE_EMULATOR_HOST;
assert.match(host ?? "", /^127\.0\.0\.1:\d+$/);
const port = Number(host?.split(":")[1]);
const uid = "test-board-" + Date.now();
async function seed(user: string, score: number, join: boolean) {
  const db = getFirestore(initializeApp({ projectId: "demo-bidikskd" }, user));
  connectFirestoreEmulator(db, "127.0.0.1", port, {
    mockUserToken: { sub: user },
  });
  const entry = result("to3-6000000", [score, 90, 175]);
  try {
    await setDoc(doc(db, "bidikskdUsers", user, "attempts", entry.attemptId), {
      packageNumber: 3,
      name: "Paket TryOut 3",
      completedAt: 6000000,
      startedAt: 0,
      scores: entry.scores,
      type: "0",
      answers: {},
    });
    if (join) await publishBest(db, 3, user, entry, true);
  } finally {
    await terminate(db);
  }
}
await seed(uid, 130, false);
await Promise.all(
  Array.from({ length: 12 }, (_, i) =>
    seed("board-player-" + i, 130 - i * 5, true),
  ),
);
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const errors: Error[] = [];
  page.on("pageerror", (e) => errors.push(e));
  page.setDefaultTimeout(10000);
  await mockAuth(page);
  await page.route("**/src/lib/firebase.ts*", async (route) => {
    const response = await route.fetch();
    const body =
      (await response.text())
        .replace(
          "import { getFirestore }",
          "import { getFirestore,connectFirestoreEmulator }",
        )
        .replace(/import\.meta\.env\.VITE_FIREBASE_([A-Z_]+)/g, (_, field) =>
          JSON.stringify(
            field === "PROJECT_ID" ? "demo-bidikskd" : "demo-" + field,
          ),
        ) +
      `\nconnectFirestoreEmulator(db,"127.0.0.1",${port},{mockUserToken:{sub:${JSON.stringify(uid)}}});`;
    await route.fulfill({ response, body });
  });
  await page.goto("http://localhost:5173/");
  await page.getByRole("link", { name: "Leaderboard Paket TryOut 3" }).click();
  await signInForCheck(page, uid);
  await page.waitForURL("**/tryout/3/leaderboard");
  await page.getByRole("button", { name: "Ikut peringkat" }).click();
  await page.getByText("Peringkatmu #1", { exact: true }).waitFor();
  assert.equal(await page.locator('.board-rank[data-rank="1"]').count(), 2);
  assert.equal(await page.locator(".board-me").count(), 1);
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    assert.ok(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <= innerWidth &&
          document.querySelector("table")!.getBoundingClientRect().right <=
            innerWidth,
      ),
      String(width),
    );
  }
  await page.getByLabel("Halaman berikutnya").click();
  assert.equal(await page.locator("tbody tr").count(), 3);
  await page.getByLabel("Pilih paket tryout").selectOption("2");
  await page.getByText("Belum ada peserta").waitFor();
  await page.getByLabel("Pilih paket tryout").selectOption("3");
  await page.getByRole("button", { name: "Keluar dari peringkat" }).click();
  await page.getByRole("button", { name: "Ikut peringkat" }).waitFor();
  assert.equal(await page.locator(".board-me").count(), 0);
  assert.deepEqual(errors, []);
  console.log("Leaderboard UI OK");
} finally {
  await browser.close();
}

import { chromium } from "playwright";
import assert from "node:assert/strict";
import { twk41 } from "../src/features/twk/twk41";
import { byId } from "../src/features/twk/bank";
import { mockAuth, signInForCheck, testUid } from "./auth-fixture";
const b = await chromium.launch();
try {
  const p = await b.newPage();
  const errors: Error[] = [];
  p.on("pageerror", (e) => {
    errors.push(e);
    console.error(e);
  });
  p.on("dialog", (d) => d.accept());
  p.setDefaultTimeout(4500);
  await mockAuth(p);
  const click = (s: string) => p.click(s);
  const txt = (s: string) => p.innerText(s);
  const goto = async (path: string) => {
    await p.goto("http://localhost:5173/twk" + path);
    await p.waitForSelector("#canvas");
  };
  const stored = () =>
    p.evaluate(
      (uid) =>
        JSON.parse(localStorage.getItem("bidikskd-learning-v1:" + uid) ?? "{}"),
      testUid,
    );
  await p.goto("http://localhost:5173/masuk/twk");
  await signInForCheck(p);
  await goto("");
  await click('.links [href="/twk/materi"]');
  await p.waitForSelector(".catalogue");
  assert.equal(await p.locator(".catalogue a").count(), 9);
  await goto("");
  await click('[href="/twk/latihan/part-41"]');
  await p.waitForSelector(".answerMap");
  assert.equal(await p.locator(".answerMap button").count(), 30);
  await p.setViewportSize({ width: 320, height: 820 });
  for (const q of twk41) {
    await p.waitForSelector('.question[data-ref="' + q.ref + '"]');
    await click('[data-answer="' + q.key + '"]');
    assert.equal(await txt(".questionTip p"), q.tip);
    await click(".explanation summary");
    assert.equal(await p.locator(".explanation details p").count(), 4);
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "TWK " + q.ref,
    );
    if (q.ref < 30) await click("#nextQ");
  }
  await click("#exitPractice");
  await p.waitForSelector('[href="/twk/latihan/part-41"]');
  await p.setViewportSize({ width: 1280, height: 780 });
  await goto("");
  await click("#changeGoal");
  await p.fill(".goalRow input", "8");
  await click(".goalRow button");
  assert.equal((await stored()).goal, 8);
  await click("#theme");
  await click(".welcome a");
  await click("#saveMark");
  await click("#noteButton");
  await p.fill("#notepad textarea", "Periksa <b>pasal</b>");
  await click("#highlight");
  await click(".steps p");
  await click("#highlight");
  await click("#larger");
  await click('[data-status="review"]');
  await click("#focus");
  await click("#focus");
  await click('.links a[href="/twk/koleksi"]');
  assert.match(await txt(".topicRow"), /<b>pasal/);
  await click(".topicRow");
  await p.waitForSelector(".highlighted");
  await p.reload();
  await p.waitForSelector(".highlighted");
  assert.ok(await p.locator(".night").count());
  await click("#theme");
  await click('.links a[href="/twk/kartu"]');
  await click(".flipCard");
  await click('[data-rank="0"]');
  await click(".flipCard");
  await click('[data-rank="2"]');
  assert.equal(Object.keys((await stored()).cards).length, 2);
  await goto("/latihan");
  await p.selectOption("#filterTopic", "1");
  await p.selectOption("#filterLevel", "0");
  await click("#random");
  await click('[data-answer="1"]');
  await p.waitForSelector(".verdict");
  await click("#nextQ");
  await click('a[href="/twk/salah"].primary');
  await click("#replay");
  await click('[data-answer="0"]');
  assert.equal(Object.keys((await stored()).mistakes).length, 0);
  await click("#nextQ");
  await click("#again");
  await click("#startExam");
  await p.waitForSelector("#clock");
  const run = (await stored()).exam;
  assert.deepEqual(
    run.ids,
    twk41.map((q) => q.id),
  );
  await click('[data-answer="' + byId[run.ids[0]].key + '"]');
  await click("#forward");
  await p.reload();
  await p.waitForSelector("#clock");
  assert.equal((await stored()).exam.pos, 1);
  await p.setViewportSize({ width: 360, height: 780 });
  assert(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  );
  await click("#finish");
  await p.waitForSelector(".examLayout .correct");
  assert.equal((await stored()).runs[0].score, 5);
  assert.equal(Object.keys((await stored()).mistakes).length, 29);
  await p.evaluate(() =>
    localStorage.setItem(
      "bidikskd-v1",
      JSON.stringify([
        { name: "Alfaiz 1", date: "2025-04-10", scores: [110, 80, 170] },
      ]),
    ),
  );
  await p.reload();
  await goto("/progres");
  assert.equal(await p.locator(".plot button").count(), 1);
  await click(".plot button:last-child");
  assert.match(await txt("#detail"), /5\/150/);
  await click("#calendar .played");
  assert.match(await txt("#activity"), /XP/);
  await goto("/latihan");
  await p.selectOption("select:has(option[value=acak])", "acak");
  await click("#startExam");
  await p.waitForSelector("#clock");
  assert.equal(new Set((await stored()).exam.ids).size, 30);
  await p.evaluate((uid) => {
    const key = "bidikskd-learning-v1:" + uid,
      data = JSON.parse(localStorage.getItem(key) ?? "{}");
    data.exam.end = Date.now() + 1000;
    localStorage.setItem(key, JSON.stringify(data));
  }, testUid);
  await p.reload();
  await p.waitForSelector(".examLayout .correct");
  assert.equal((await stored()).runs.length, 2);
  assert.equal((await stored()).exam, undefined);
  assert.deepEqual(errors, []);
  console.log("Academy OK");
} finally {
  await b.close();
}

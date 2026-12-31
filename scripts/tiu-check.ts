import { chromium } from "playwright";
import assert from "node:assert/strict";
import { bank, topics } from "../src/features/tiu/tiu";
import { mockAuth, signInForCheck, testUid } from "./auth-fixture";
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(4000);
  const errors: Error[] = [];
  page.on("pageerror", (e) => {
    console.error(e);
    errors.push(e);
  });
  page.on("dialog", (d) => d.accept());
  await mockAuth(page);
  await page.goto("http://localhost:5173/masuk/tiu");
  await signInForCheck(page);
  const open = async (path: string) => {
    await page.goto("http://localhost:5173/tiu" + path);
    await page.waitForSelector("#canvas");
  };
  const click = (s: string) => page.click(s);
  await open("");
  await page.waitForSelector(".welcome");
  for (const width of [1360, 390, 320, 840, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    for (const id of [
      "",
      "/materi",
      "/trik",
      "/perbandingan",
      "/matriks/soal",
      "/analogi/soal",
      "/serial/soal",
      "/latihan",
      "/progres",
    ]) {
      await open(id);
      if (
        [1360, 390].includes(width) &&
        ["", "/matriks/soal", "/trik"].includes(id)
      )
        await page.screenshot({
          path: "/tmp/tiu" + width + id.replaceAll("/", "") + ".png",
        });
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        width + id,
      );
    }
  }
  for (const width of [320, 1360]) {
    await page.setViewportSize({ width, height: 900 });
    const covered = [];
    for (const t of topics) {
      await open("/" + t.id + "/dasar");
      await page.waitForSelector(".foundation");
      covered.push(
        ...(await page
          .locator("[data-example]")
          .evaluateAll((nodes) => nodes.map((n) => Number(n.dataset.example)))),
      );
      await page
        .locator(".foundation details")
        .evaluateAll((nodes) =>
          nodes.forEach(
            (n) => n instanceof HTMLDetailsElement && (n.open = true),
          ),
        );
      assert.ok(
        await page.evaluate(async () => {
          await Promise.all(
            [
              ...document.querySelectorAll<HTMLImageElement>(".foundation img"),
            ].map((img) => img.decode()),
          );
          return (
            document.documentElement.scrollWidth <= innerWidth &&
            [...document.querySelectorAll(".foundation section")].every(
              (el) => el.scrollWidth <= el.clientWidth + 1,
            )
          );
        }),
        width + t.id,
      );
      assert.equal(await page.locator(".transfer details p").count(), 1);
    }
    assert.deepEqual(
      covered.sort((a, b) => a - b),
      Array.from({ length: 35 }, (_, i) => i + 31),
    );
  }
  await open("/trik/48");
  await page.waitForSelector(".concept[data-selected] details[open]");
  assert.match(page.url(), /cerita\/contoh-48/);
  assert.equal(await page.locator(".stagebar a").count(), 2);
  assert.doesNotMatch(
    await page.innerText(".foundation"),
    /(?:No\.|Nomor|Soal)\s*\d+/i,
  );
  await open("/silogisme/strategi");
  await page.waitForSelector(".quickExamples");
  assert.match(await page.innerText(".conceptMap"), /Semua \+ sebagian/);
  await page.setViewportSize({ width: 320, height: 860 });
  await click(".stagebar a:last-child");
  await click(".openMap");
  assert.equal(await page.locator(".answerMap button").count(), 2);
  await click('[data-no="1"]');
  await page.waitForSelector('.quizTop b:text-is("Soal Nomor 34 (PG)")');
  assert.equal(await page.locator(".explanation").count(), 0);
  await click('[data-answer="0"]');
  await page.waitForSelector(".explanation");
  assert.equal(await page.locator(".quizPaper .correct").count(), 1);
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  await click("#exitPractice");
  await page.waitForSelector(".foundation");
  await page.setViewportSize({ width: 1360, height: 900 });
  await open("/latihan");
  await click("#random");
  await click('[data-answer="1"]');
  await page.waitForSelector(".explanation");
  assert.ok(
    await page.evaluate(() => {
      const explanation = document.querySelector(".explanation");
      const answers = document.querySelector(".answers");
      return (
        !!explanation &&
        !!answers &&
        explanation.getBoundingClientRect().top >
          answers.getBoundingClientRect().bottom
      );
    }),
  );
  await click('[aria-label="Tandai soal"]');
  await click("#nextQ");
  await click('[data-no="0"]');
  assert.equal(await page.locator(".quizTools [aria-pressed=true]").count(), 1);
  assert.equal(await page.locator(".option button:disabled").count(), 5);
  await click(".explainToggle");
  assert.equal(await page.locator(".explanation").count(), 0);
  await open("/silogisme/soal");
  await page.waitForSelector(".answers");
  await click('[data-choice="0"]');
  await page.waitForSelector(".feedback button");
  await click("#saveMark");
  await click('nav [href="/twk"]');
  await page.waitForSelector(".welcome");
  await click('nav [href="/tiu"]');
  await page.waitForSelector('.heading h1:text-is("Ruang belajar TIU")');
  assert.match(await page.innerText(".heading"), /TIU/);
  await open("/kartu");
  await click(".flipCard");
  await click('[data-rank="1"]');
  await open("/latihan");
  await click("#startExam");
  await page.waitForSelector("#clock");
  const read = () =>
    page.evaluate(
      (uid) =>
        JSON.parse(
          localStorage.getItem("bidikskd-tiu-learning-v2:" + uid) ?? "{}",
        ),
      testUid,
    );
  const { exam } = await read();
  assert.equal(new Set(exam.ids).size, 35);
  for (const [i, id] of exam.ids.entries()) {
    const q = bank.find((q) => q.id === id);
    assert.ok(q);
    assert.equal(q.ref, 31 + i);
    const material = await page.innerText(".quiz-material");
    if (q.ref === 32) assert.equal(material, "Verbal – Silogisme");
    if (q.ref === 46) assert.equal(material, "Numerik – Kecukupan data");
    if (q.ref === 63) assert.equal(material, "Figural – Penalaran matriks");
    assert.equal(
      await page.innerText(".quizTop b"),
      "Soal Nomor " + q.ref + " (PG)",
    );
    assert.equal(await page.locator("[data-answer]").count(), 5);
    if (q.topic >= 7)
      assert.equal(await page.locator("[data-answer] svg.tile").count(), 5);
    await click('[data-answer="' + q.key + '"]');
    if (i !== 34) await click("#forward");
  }
  await click("#forward");
  await page.waitForSelector(".examLayout .correct");
  assert.equal((await read()).runs[0].score, 175);
  await page.evaluate(() =>
    localStorage.setItem(
      "bidikskd-v1",
      JSON.stringify([
        { name: "Alfaiz", scores: [65, 105, 190], date: "2026-01-02" },
      ]),
    ),
  );
  await open("/progres");
  assert.equal(await page.locator(".plot button").count(), 1);
  assert.match(await page.innerText("#detail"), /175\/175/);
  await click('nav [href="/twk"]');
  await page.waitForSelector(".welcome");
  assert.equal(
    await page.evaluate(
      (uid) =>
        JSON.parse(localStorage.getItem("bidikskd-learning-v1:" + uid) || "{}")
          .runs?.length ?? 0,
      testUid,
    ),
    0,
  );
  assert.deepEqual(errors, []);
  console.log("TIU OK");
} finally {
  await browser.close();
}

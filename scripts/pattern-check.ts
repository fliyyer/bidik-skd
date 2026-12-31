import { chromium } from "playwright";
import assert from "node:assert/strict";
import { patterns } from "../src/features/tiu/patterns";
const b = await chromium.launch();
try {
  const p = await b.newPage();
  const errors: Error[] = [];
  p.on("pageerror", (e) => errors.push(e));
  p.setDefaultTimeout(4000);
  await p.goto("http://localhost:5173/tiu/pola");
  await p.waitForSelector(".labRow");
  assert.equal(await p.locator(".labRow").count(), 35);
  await p.setViewportSize({ width: 320, height: 850 });
  for (const q of patterns) {
    await p.click('[data-lab="' + q.ref + '"]');
    assert.equal(await p.locator("[data-answer]").count(), 5);
    assert.equal(
      await p.innerText(".quizTop b"),
      "Soal Nomor " + q.ref + " (PG)",
    );
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "question " + q.ref,
    );
    if ([57, 59, 61, 63].includes(q.ref))
      await p.screenshot({ path: "/tmp/q" + q.ref + ".png" });
    await p.click('[data-answer="' + q.key + '"]');
    assert.ok(await p.locator(".correct").count());
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "answer " + q.ref,
    );
    await p.click("#exitPractice");
  }
  await p.goto("http://localhost:5173/tiu/cerita/strategi");
  await p.waitForSelector(".foundation");
  await p.click('[href="/tiu/pola/coba-48"]');
  await p.waitForSelector('.question[data-ref="48"]');
  await p.click("#exitPractice");
  await p.click('[href="/tiu/pola/fokus"]');
  await p.waitForSelector('#drill:text("9 soal")');
  assert.equal(await p.locator(".labRow").count(), 9);
  await p.click("#drill");
  await p.click('[data-answer="2"]');
  await p.click("#nextQ");
  assert.match(await p.innerText(".practice .split"), /2 \/ 9/);
  assert.deepEqual(errors, []);
  console.log("Pola OK");
} finally {
  await b.close();
}

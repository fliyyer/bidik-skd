import { chromium } from "playwright";
import assert from "node:assert/strict";
import { bank, topics } from "../src/features/tkp/tkp";
import { mockAuth, signInForCheck, testUid } from "./auth-fixture";
const browser = await chromium.launch();
try {
  const p = await browser.newPage();
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("dialog", (d) => d.accept());
  p.setDefaultTimeout(4500);
  const click = (s: string) => p.click(s);
  const fit = async (label: string | number) =>
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      String(label),
    );
  await mockAuth(p);
  await p.goto("http://localhost:5173/masuk/tkp");
  await signInForCheck(p);
  await p.waitForSelector('[href="/tkp/latihan/lengkap"]');
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: "/tmp/tkhome.png" });
  for (const width of [1360, 830, 390, 320]) {
    await p.setViewportSize({ width, height: 860 });
    await fit("home " + width);
  }
  const saved = () =>
    p.evaluate(
      (uid) => localStorage.getItem("bidikskd-tkp-learning-v1:" + uid),
      testUid,
    );
  const before = await saved();
  await click('.links [href="/tkp/materi"]');
  await p.waitForSelector(".tkpGuide");
  for (const width of [1360, 830, 390, 320]) {
    await p.setViewportSize({ width, height: 900 });
    await fit("guide " + width);
    if (width === 1360) await p.screenshot({ path: "/tmp/guide-desktop.png" });
  }
  for (const [index, t] of topics.entries()) {
    await click('.labFilters [href="/tkp/materi/' + t.id + '"]');
    const cases = bank.filter((q) => q.topic === index);
    await p.waitForSelector(
      '.labFilters [aria-current][href="/tkp/materi/' + t.id + '"]',
    );
    assert.equal(await p.locator(".tkpGuide option").count(), cases.length);
    for (const [i, q] of cases.entries()) {
      await p.selectOption(".tkpGuide select", String(i));
      assert.equal(await p.locator(".tkpReason").count(), 0);
      assert.equal(await p.innerText(".tkpCompare > p"), q.text);
      await click('[data-option="' + q.weights.indexOf(4) + '"]');
      assert.equal(await p.locator(".tkpReason").count(), 2);
      for (const weight of [4, 5]) {
        const n = q.weights.indexOf(weight);
        const option = p.locator('[data-option="' + n + '"]');
        assert.ok((await option.innerText()).includes(weight + " poin"));
        assert.equal(
          await option.locator(".tkpReason").innerText(),
          q.options[n][1],
        );
      }
      await fit("compare " + q.ref);
      assert.ok(
        await p
          .locator(".tkpChoice")
          .evaluateAll((nodes) =>
            nodes.every((n) => n.scrollHeight <= n.clientHeight + 1),
          ),
        "choice overflow " + q.ref,
      );
    }
    await click(".tkpCompare > button");
    await click(".tkpCompare > button");
    await fit(t.id);
    await click(".tkpGuide a.primary");
    await p.waitForSelector('.question[data-ref="' + cases[0].ref + '"]');
    assert.equal(await p.locator(".answerMap button").count(), cases.length);
    await click("#exitPractice");
    await click('.links [href="/tkp/materi"]');
  }
  assert.equal(await saved(), before);
  await click('.links [href="/tkp"]');
  await click('[href="/tkp/latihan/tik"]');
  await p.waitForSelector(".question");
  assert.equal(await p.locator(".answerMap button").count(), 8);
  await click("#exitPractice");
  await click('[href="/tkp/latihan/lengkap"]');
  let total = 0;
  for (const q of bank) {
    await p.waitForSelector('.question[data-ref="' + q.ref + '"]');
    assert.equal(await p.locator(".explanation").count(), 0);
    assert.equal(await p.innerText(".quizTop b"), q.title);
    assert.equal(
      await p.innerText(".quiz-material"),
      "TKP – " + topics[q.topic].title,
    );
    assert.equal(
      await p.innerText('.answerMap [aria-current="step"] span'),
      q.title,
    );
    const n = q.ref % 5;
    total += q.weights[n];
    await click('[data-answer="' + n + '"]');
    await p.waitForSelector(".explanation");
    assert.equal(await p.locator("[data-weight]").count(), 5);
    assert.match(
      await p.innerText(".verdict"),
      new RegExp(q.weights[n] + " poin"),
    );
    assert.equal(
      await p.innerText(".explanation h3"),
      "Pembahasan Nomor " + (bank.indexOf(q) + 1),
    );
    await fit(q.ref);
    await click("#nextQ");
  }
  await p.waitForSelector(".practice h1");
  assert.equal(await p.innerText(".practice h1"), "Skor " + total + " / 225");
  await click("#again");
  await click('.links [href="/tkp/latihan"]');
  await p.waitForSelector("#startExam");
  await fit("practice");
  await click("#startExam");
  await p.waitForSelector("#clock");
  assert.equal(await p.innerText(".quizTop b"), bank[0].title);
  await click('[data-answer="0"]');
  await click("#forward");
  await click('[data-answer="1"]');
  assert.equal(await p.locator(".explanation").count(), 0);
  await p.reload();
  await p.waitForSelector('.question[data-ref="67"]');
  await click("#finish");
  await p.waitForSelector(".explanation");
  assert.match(await p.innerText(".typeBox"), /Skor 8 \/ 225/);
  assert.match(await p.innerText(".typeBox"), /43 kosong/);
  await click("#forward");
  await click("#forward");
  assert.match(await p.innerText(".verdict"), /0 poin/);
  await fit("review");
  await click('.links [href="/tkp/salah"]');
  await p.waitForSelector("#replay");
  assert.equal(await p.locator(".panel > details").count(), 44);
  assert.deepEqual(errors, []);
  console.log("TKP OK");
} finally {
  await browser.close();
}

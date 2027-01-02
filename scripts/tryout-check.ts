import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mockAuth, signInForCheck, testUid } from "./auth-fixture";
import { thirdBank } from "../src/features/tryout/data/to3";

import { fourthBank } from "../src/features/tryout/data/to4";
import { fifthBank } from "../src/features/tryout/data/to5";
import { sixthBank } from "../src/features/tryout/data/to6";

const browser = await chromium.launch();
try {
  for (const [number, bank] of [
    [3, thirdBank],
    [4, fourthBank],
    [5, fifthBank],
    [6, sixthBank],
  ] as const) {
    const page = await browser.newPage({
      viewport: { width: 1366, height: 900 },
    });
    page.setDefaultTimeout(6000);
    const errors: Error[] = [];
    page.on("pageerror", (e) => errors.push(e));
    await mockAuth(page);
    await page.route("**/src/features/history/history.ts*", (route) =>
      route.fulfill({
        contentType: "application/javascript",
        body: `export const readHistory=async()=>[];
 export const withSyncTimeout=p=>p;
 export const archiveTryOut=async(uid,pack,session)=>{if(session?.completed)localStorage.setItem("test-archive",JSON.stringify([uid,pack.number,session.answers]));};`,
      }),
    );
    await page.goto("http://localhost:5173/");
    await page
      .getByRole("link", { name: `Buka Paket TryOut ${number}` })
      .click();
    await signInForCheck(page);
    await page.getByRole("button", { name: "Mulai tryout" }).click();
    await page.waitForSelector('.question[data-ref="1"]');
    assert.equal(await page.locator(".answerMap button").count(), 110);
    await page.locator('[data-answer="2"]').click();
    await page.getByRole("button", { name: "Simpan dan lanjutkan" }).click();
    await page.waitForSelector('.question[data-ref="2"]');
    await page.reload();
    await page.waitForSelector('.question[data-ref="2"]');
    for (const q of bank) {
      await page.locator('[data-no="' + (q.ref - 1) + '"]').click();
      await page.waitForSelector('.question[data-ref="' + q.ref + '"]');
      assert.equal(await page.innerText(".quiz-material"), q.material);
      assert.equal(await page.locator(".explanation").count(), 0);
      assert.equal(await page.locator(".option").count(), 5);
      if (q.ref >= 57 && q.ref <= 65)
        assert.equal(await page.locator(".option svg.tile").count(), 5);
      if ([1, 31, 49, 57, 63, 66, 110].includes(q.ref)) {
        await page.setViewportSize({ width: 320, height: 800 });
        assert.ok(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          "Overflow soal " + q.ref,
        );
        await page.setViewportSize({ width: 1366, height: 900 });
      }
    }
    await page.click("#finish");
    await page.getByRole("button", { name: "Akhiri dan lihat hasil" }).click();
    await page.getByRole("button", { name: "Tinjau jawaban" }).click();
    await page.waitForSelector(".explanation");
    assert.equal(await page.innerText(".quiz-material"), "TKP – Sosial budaya");
    assert.deepEqual(
      await page.evaluate(() =>
        JSON.parse(localStorage.getItem("test-archive") ?? "null"),
      ),
      [testUid, number, { 0: 2 }],
    );
    assert.deepEqual(errors, []);
    await page.close();
    console.log(`TryOut ${number} OK`);
  }
} finally {
  await browser.close();
}

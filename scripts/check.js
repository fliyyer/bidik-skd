import { chromium } from "playwright";
import assert from "node:assert/strict";
import { examQuestions } from "../src/to1.js";
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  page.on("pageerror", console.error);
  await page.goto("http://localhost:5173");
  await page.waitForSelector(".home-hero", { timeout: 4000 });
  await page.evaluate(() => document.fonts.ready);
  for (const width of [1280, 390, 320, 830]) {
    await page.setViewportSize({ width, height: 920 });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  }
  await page.getByRole("link", { name: "Buka Paket TryOut 1" }).click();
  await page.getByRole("button", { name: "Mulai tryout" }).click();
  await page.locator(`[data-answer="${examQuestions[0].key}"]`).click();
  await page.getByRole("button", { name: "Simpan dan lanjutkan" }).click();
  await page.getByRole("button", { name: "Akhiri simulasi" }).click();
  await page.getByRole("button", { name: "Akhiri dan lihat hasil" }).click();
  await page.getByRole("link", { name: "Lihat riwayat" }).click();
  await page.waitForSelector(".history-attempt");
  assert.match(await page.innerText(".meter.t0"), /5 \/ 150/);
  await page.reload();
  assert.equal(await page.locator(".history-attempt").count(), 1);
  assert.equal(await page.innerText(".status"), "Belum memenuhi");
  await page.click('nav a[href="#twk"]');
  await page.click(".welcome .primary");
  page.setDefaultTimeout(4000);
  await page.waitForSelector(".sheet");
  for (const width of [1440, 1024, 820, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.screenshot({ path: "/tmp/learn" + width + ".png" });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  }
  for (let i = 0; i < 9; i++) {
    await page.selectOption(".reader select", { index: i });
    await page.waitForFunction(
      (n) => document.querySelector(".reader select").selectedIndex === n,
      i,
    );
    for (const k of [0, 1, 2]) {
      await page.locator(".stagebar a").nth(k).click();
      await page.waitForSelector(
        ".stagebar a:nth-child(" + (k + 1) + ")[aria-current]",
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      assert.equal(await page.locator("#study [download]").count(), 0);
    }
    assert.equal(await page.locator(".option p:visible").count(), 0);
    await page.locator(".option button").first().click();
    assert.equal(await page.locator(".option p:visible").count(), 5);
    assert.equal(await page.locator(".option.correct").count(), 1);
    await page.locator(".stagebar a").first().click();
    await page.waitForSelector(".steps");
  }
  await page.reload();
  await page.waitForSelector(".mobileProgress");
  assert.match(await page.innerText(".mobileProgress"), /9 dari 9/);
  await page.click(".stagebar a:nth-child(3)");
  await page.click(".feedback button");
  assert.equal(await page.locator(".option p:visible").count(), 0);
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.click('.toc a[href="#twk/pancasila/soal"]');
  await page.waitForSelector('.landscape h1:text("Pancasila")');
  await page.click('nav a[href="#beranda"]');
  await page.waitForSelector(".home-hero");
  console.log("OK");
} finally {
  await browser.close();
}

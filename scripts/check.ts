import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mockAuth, signInForCheck, testUid } from "./auth-fixture";
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  page.on("pageerror", console.error);
  await mockAuth(page);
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
  assert.equal(
    await page
      .getByRole("banner")
      .getByRole("button", { name: "Panduan SKD" })
      .count(),
    0,
  );
  await page.getByRole("button", { name: "Panduan SKD", exact: true }).click();
  const guide = page.getByRole("dialog", { name: "Panduan SKD CPNS 2026" });
  await guide.waitFor();
  await page.keyboard.press("Escape");
  await guide.waitFor({ state: "hidden" });

  await page.getByRole("link", { name: "Jelajahi materi" }).click();
  await page.waitForURL("**/beranda/materi");
  await page.waitForFunction(
    () => document.activeElement?.id === "beranda/materi",
  );
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Beranda" })
    .click();
  await page.getByRole("link", { name: "Pilih paket tryout" }).click();
  await page.waitForURL("**/beranda/paket");
  await page.waitForFunction(
    () => document.activeElement?.id === "beranda/paket",
  );
  await page.getByRole("link", { name: "Buka Paket TryOut 1" }).click();
  await page.getByRole("heading", { name: "Masuk ke BidikSKD" }).waitFor();
  await page.getByRole("button", { name: "Lanjutkan dengan Google" }).waitFor();
  for (const width of [320, 390, 768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 920 });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  }
  await page.getByRole("button", { name: "Tampilkan kata sandi" }).click();
  assert.equal(
    await page.getByLabel("Kata sandi", { exact: true }).getAttribute("type"),
    "text",
  );
  await page.getByRole("button", { name: "Sembunyikan kata sandi" }).click();
  assert.equal(
    await page.getByRole("button", { name: "Mulai tryout" }).count(),
    0,
  );
  await page.waitForURL("**/masuk");
  assert.equal(await page.locator("header, footer").count(), 0);
  await page.getByRole("link", { name: "Kembali ke beranda" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Riwayat" })
    .click();
  await page.getByRole("heading", { name: "Masuk ke BidikSKD" }).waitFor();
  assert.equal(await page.locator(".history-attempt").count(), 0);
  await page.getByRole("link", { name: "Kembali ke beranda" }).click();
  await page.click('nav a[href="/twk"]');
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
      (n) =>
        document.querySelector<HTMLSelectElement>(".reader select")
          ?.selectedIndex === n,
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
  assert.match(await page.innerText(".mobileProgress"), /0 dari 9/);
  assert.equal(
    await page.evaluate(() =>
      Object.keys(localStorage).some(
        (key) =>
          key.startsWith("bidikskd-learning") ||
          key.startsWith("bidikskd-twk-answers"),
      ),
    ),
    false,
  );
  const lessonPath = new URL(page.url()).pathname;
  await page
    .getByRole("link", { name: "Masuk untuk menyimpan progres" })
    .click();
  await signInForCheck(page);
  await page.waitForURL("**" + lessonPath);
  await page.click(".stagebar a:nth-child(3)");
  await page.locator(".option button").first().click();
  await page.reload();
  await page.waitForSelector(".option.correct");
  assert.match(await page.innerText(".mobileProgress"), /1 dari 9/);
  const answerPath = new URL(page.url()).pathname;
  await page.getByRole("button", { name: "Keluar" }).click();
  await page.waitForURL("**/");
  await page.goto("http://localhost:5173/masuk/" + answerPath.slice(1));
  await signInForCheck(page, testUid + "-kedua");
  await page.waitForURL("**" + answerPath);
  await page.waitForSelector(".mobileProgress");
  assert.match(await page.innerText(".mobileProgress"), /0 dari 9/);
  assert.equal(await page.locator(".option.correct").count(), 0);
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.click('.toc a[href="/twk/pancasila/soal"]');
  await page.waitForSelector('.landscape h1:text("Pancasila")');
  await page.click('nav a[href="/"]');
  await page.waitForSelector(".home-hero");
  await page.goto("http://localhost:5173/#twk/pancasila/soal");
  await page.waitForURL("**/twk/pancasila/soal");
  await page.waitForSelector(".answers");
  await page.reload();
  await page.waitForSelector(".answers");
  console.log("OK");
} finally {
  await browser.close();
}

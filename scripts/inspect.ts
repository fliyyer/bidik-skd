import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const errors: Error[] = [];
  page.on("pageerror", (err) => errors.push(err));
  await page.goto("http://localhost:5173/twk");
  await page.evaluate(() => document.fonts.ready);
  for (const width of [1440, 390, 320, 1024, 820, 1240]) {
    await page.setViewportSize({ width, height: 930 });
    for (const id of [
      "",
      "/materi",
      "/nasionalisme",
      "/bhinneka/strategi",
      "/kartu",
      "/latihan",
      "/salah",
      "/progres",
      "/koleksi",
    ]) {
      await page.goto("http://localhost:5173/twk" + id);
      await page.waitForSelector("#canvas");
      await page.evaluate(
        () =>
          new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        width + " /twk" + id,
      );
    }
  }
  assert.deepEqual(errors, []);
  console.log("Responsive OK");
} finally {
  await browser.close();
}

import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mockAuth, signInForCheck } from "./auth-fixture";

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(7000);
  await mockAuth(page);
  const errors: Error[] = [];
  page.on("pageerror", (e) => errors.push(e));
  const entries = Array.from({ length: 16 }, (_, i) => ({
    id: "sample-" + i,
    name: "Paket TryOut " + (1 + (i % 2)),
    packageNumber: 1 + (i % 2),
    completedAt: Date.now() - i * 86400000,
    scores: [100 - i, 135 - i, 190 - i],
    type: "0",
    answers: {},
  }));
  await page.route("**/src/features/history/history.ts*", (route) =>
    route.fulfill({
      contentType: "application/javascript",
      body: `
 export const readHistory=async()=>${JSON.stringify(entries)};
 export const withSyncTimeout=p=>p;
 export const archiveTryOut=async()=>{};
 `,
    }),
  );
  await page.route("**/src/features/tryout/packages.ts*", async (route) => {
    const response = await route.fetch();
    await route.fulfill({
      response,
      body:
        (await response.text()) +
        "\npackages.push({number:5});for(let number=6;number<=15;number++) packages.push({...packages[0],number,sessionKey:'sample-'+number});",
    });
  });
  async function checkWidth() {
    for (const width of [1440, 970, 800, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        String(width),
      );
    }
  }
  await page.goto("http://localhost:5173/");
  await page.waitForSelector(".package-card");
  assert.equal(await page.locator(".package-card").count(), 6);
  await checkWidth();
  await page.getByLabel("Halaman berikutnya").click();
  await page
    .getByRole("heading", { name: "Paket TryOut 7", exact: true })
    .waitFor();
  await page.getByLabel("Cari paket").fill("14");
  assert.equal(await page.locator(".package-card").count(), 1);
  await page.getByLabel("Cari paket").fill("");
  await page.getByLabel("Status paket").selectOption("Segera hadir");
  assert.equal(await page.locator(".package-card a").count(), 0);
  await page.goto("http://localhost:5173/masuk/riwayat");
  await signInForCheck(page);
  await page.waitForSelector(".history-detail");
  await checkWidth();
  assert.equal(await page.locator(".history-chart a").count(), 8);
  assert.equal(await page.locator(".history-attempt").count(), 6);
  await page.locator(".history-chart a").first().click();
  await page.waitForURL("**/riwayat/sample-7");
  await page.locator(".gauge strong").filter({ hasText: "404" }).waitFor();
  assert.equal(await page.locator(".gauge strong").innerText(), "404");
  await page
    .locator('.history-attempt[href="/riwayat/sample-7"][aria-current]')
    .waitFor();
  await page
    .getByLabel("Filter daftar hasil berdasarkan paket")
    .selectOption("2");
  await page.getByLabel("Halaman berikutnya").click();
  assert.equal(await page.locator(".history-attempt").count(), 2);
  await page.locator(".history-attempt").last().click();
  await page.waitForURL("**/riwayat/sample-15");
  await page
    .locator('.history-attempt[href="/riwayat/sample-15"][aria-current]')
    .waitFor();
  assert.equal(
    await page.getByRole("link", { name: "Pembahasan" }).getAttribute("href"),
    "/tryout/2/sample-15",
  );
  await page.getByLabel("Jenis kebutuhan").selectOption("1");
  await checkWidth();
  assert.deepEqual(errors, []);
  console.log("Katalog dan riwayat OK");
} finally {
  await browser.close();
}

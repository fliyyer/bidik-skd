import type { Page } from "playwright";
const testIdentity = (email: string) => ({
  email,
  localId: email.split("@")[0],
  displayName: "Peserta Uji BidikSKD",
  emailVerified: true,
  providerUserInfo: [{ providerId: "password", email }],
});

export const testUid = "peserta-uji";

export async function mockAuth(page: Page) {
  // Exercise the Firebase client without using real accounts or cloud data.
  await page.route("**/src/lib/firebase.ts", async (route) => {
    const response = await route.fetch();
    const body = (await response.text()).replace(
      /import\.meta\.env\.VITE_FIREBASE_([A-Z_]+)/g,
      (_, field) => JSON.stringify("bidikskd-test-" + field.toLowerCase()),
    );
    await route.fulfill({ response, body });
  });
  await page.route("https://*.googleapis.com/**", async (route) => {
    const { pathname, hostname } = new URL(route.request().url());
    if (hostname !== "identitytoolkit.googleapis.com") {
      await route.abort();
      return;
    }

    const data = route.request().postDataJSON();
    if (pathname.endsWith(":signInWithPassword")) {
      const user = testIdentity(data.email);
      const payload = Buffer.from(
        JSON.stringify({ sub: user.localId }),
      ).toString("base64url");
      await route.fulfill({
        json: {
          ...user,
          idToken: "test." + payload + ".test",
          refreshToken: "test",
          expiresIn: "3600",
        },
      });
    } else if (pathname.endsWith(":lookup")) {
      const { sub } = JSON.parse(
        Buffer.from(data.idToken.split(".")[1], "base64url").toString("utf8"),
      );
      await route.fulfill({
        json: { users: [testIdentity(sub + "@example.test")] },
      });
    } else {
      await route.abort();
    }
  });
}

export async function signInForCheck(page: Page, uid = testUid) {
  await page.getByLabel("Email", { exact: true }).fill(uid + "@example.test");
  await page.getByLabel("Kata sandi", { exact: true }).fill("test-password");
  await page.getByRole("button", { name: "Masuk", exact: true }).click();
  await page.getByRole("button", { name: "Keluar", exact: true }).waitFor();
}

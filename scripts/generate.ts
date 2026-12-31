import { chromium } from "playwright";
import { readFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { topics } from "../src/features/twk/topics";
import { Lesson, slugs } from "../src/features/learning/Lesson";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { compile } from "@tailwindcss/node";
const font = readFileSync(
  "node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
).toString("base64");
const compiler = await compile(
  '@import "tailwindcss/theme.css"; @import "./src/styles/sheet.css";',
  { base: process.cwd(), onDependency() {} },
);
const css = compiler.build([]);
const browser = await chromium.launch();
const files = [];
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 1600 },
    deviceScaleFactor: 2,
  });
  mkdirSync("exports/twk", { recursive: true });
  for (const [i, t] of topics.entries())
    for (const [s, slug] of slugs.entries()) {
      const file = t.id + (s ? "-" + slug : "") + ".png";
      await page.setContent(`<meta charset="utf-8"><style>
 @font-face{font-family:Jakarta;src:url(data:font/woff2;base64,${font});font-weight:100 900}
 *{box-sizing:border-box;margin:0}
 body{font:550 18px Jakarta}
 ${css}
 .sheet{padding:36px;width:1000px;border-top:12px solid var(--ink);font-size:21px}
 .eyeline,.credit{font-size:17px}.sheet h2{font-size:37px}
 </style>${renderToStaticMarkup(createElement(Lesson, { topic: t, index: i, s, print: true }))}`);
      await page.evaluate(() => document.fonts.ready);
      await page.locator(".sheet").screenshot({ path: "exports/twk/" + file });
      files.push(file);
    }
  execFileSync("zip", ["-q", "-FS", "../BidikSKD-TWK.zip", ...files], {
    cwd: "exports/twk",
  });
} finally {
  await browser.close();
}

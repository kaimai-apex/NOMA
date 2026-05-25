import { chromium } from "playwright";
import { mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputDir = join(__dirname, "../docs/design-review");
mkdirSync(outputDir, { recursive: true });

const pdfPath = join(outputDir, "noma-travel-homepage.pdf");
const pngPath = join(outputDir, "noma-travel-homepage-full.png");

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 2,
});

await page.goto("http://localhost:3000", {
  waitUntil: "networkidle",
  timeout: 60000,
});

await page.waitForTimeout(2500);

const height = await page.evaluate(() => document.documentElement.scrollHeight);

await page.screenshot({
  path: pngPath,
  fullPage: true,
});

await page.pdf({
  path: pdfPath,
  width: "1440px",
  height: `${height}px`,
  printBackground: true,
  margin: { top: "0", right: "0", bottom: "0", left: "0" },
  preferCSSPageSize: false,
});

await browser.close();

console.log(`PDF saved: ${pdfPath}`);
console.log(`PNG saved: ${pngPath}`);
console.log(`Page height: ${height}px`);

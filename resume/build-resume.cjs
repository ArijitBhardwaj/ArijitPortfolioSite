// Renders resume/resume.html to the PDF shown on the /resume page.
// Usage: node resume/build-resume.cjs   (needs Playwright with Chromium installed)
const path = require("path");
const { chromium } = require("playwright");

const src = path.join(__dirname, "resume.html");
const out = path.join(__dirname, "..", "attached_assets", "resume", "Arijit_Bhardwaj_Resume.pdf");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto("file://" + src, { waitUntil: "load" });
  await page.pdf({ path: out, format: "Letter", printBackground: true, preferCSSPageSize: true });
  await browser.close();
  console.log("Wrote " + out);
})();

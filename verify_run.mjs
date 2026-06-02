import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

const errors = [];
page.on("console", msg => { if (msg.type() === "error") errors.push(msg.text()); });
page.on("pageerror", err => errors.push(err.message));

await page.goto("http://localhost:5173", { waitUntil: "networkidle", timeout: 30000 });

// Step 1: Capture loader
await page.screenshot({ path: "verify_01_loader.png" });
const loaderText = await page.evaluate(() => document.body.innerText.substring(0, 300));
console.log("BODY TEXT ON LOAD:", loaderText);

// Wait up to 8s for loader to complete
try {
  await page.waitForTimeout(4000);
} catch(e) {}

await page.screenshot({ path: "verify_02_after_loader.png" });

const heroContent = await page.evaluate(() => {
  const h1 = document.querySelector("h1");
  const nav = document.querySelector("nav");
  return {
    h1: h1 ? h1.innerText : "NO H1",
    navText: nav ? nav.innerText.substring(0, 120) : "NO NAV",
    hasCanvas: !!document.querySelector("canvas"),
    whyBtn: !!document.querySelector('button'),
    pageTitle: document.title,
  };
});
console.log("HERO CONTENT:", JSON.stringify(heroContent, null, 2));

// Scroll through sections
const sections = ["about", "skills", "projects", "ai-lab", "achievements", "contact"];
for (const id of sections) {
  await page.evaluate((sid) => {
    document.getElementById(sid)?.scrollIntoView({ behavior: "instant" });
  }, id);
  await page.waitForTimeout(600);
  await page.screenshot({ path: `verify_${id}.png` });
  const exists = await page.evaluate((sid) => !!document.getElementById(sid), id);
  console.log(`SECTION #${id}: ${exists ? "EXISTS" : "MISSING"}`);
}

// Test Why Hire Me button
await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
await page.waitForTimeout(400);
const buttons = await page.$$eval('button', btns => btns.map(b => b.textContent?.trim()));
console.log("ALL BUTTONS:", buttons.join(" | "));

const whyBtn = await page.$('button:has-text("Why Hire Me")');
if (whyBtn) {
  await whyBtn.click();
  await page.waitForTimeout(700);
  await page.screenshot({ path: "verify_recruiter_panel.png" });
  const panelVisible = await page.evaluate(() => {
    const els = document.querySelectorAll('[style*="right: 0"]');
    return els.length > 0 || !!document.querySelector('.fixed.right-0');
  });
  console.log("RECRUITER PANEL VISIBLE:", panelVisible);
} else {
  console.log("WHY HIRE ME BUTTON: NOT FOUND in DOM");
}

console.log("CONSOLE ERRORS:", errors.length > 0 ? errors.slice(0, 5).join("\n") : "NONE");
await browser.close();

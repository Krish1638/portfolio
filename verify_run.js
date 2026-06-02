const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  
  const errors = [];
  page.on("console", msg => { if (msg.type() === "error") errors.push(msg.text()); });
  page.on("pageerror", err => errors.push(err.message));

  await page.goto("http://localhost:5173", { waitUntil: "networkidle", timeout: 30000 });

  // Step 1: Check loader
  await page.screenshot({ path: "verify_01_loader.png" });
  const loaderText = await page.evaluate(() => document.body.innerText.substring(0, 200));
  console.log("LOADER TEXT:", loaderText);

  // Wait for loader to finish (up to 5s)
  await page.waitForFunction(() => {
    const loader = document.querySelector('[class*="fixed inset-0 z-[9999]"]');
    return !loader || loader.style.opacity === '0';
  }, { timeout: 8000 }).catch(() => console.log("Loader wait timed out - ok"));

  // Wait for hero to appear
  await page.waitForTimeout(2000);
  await page.screenshot({ path: "verify_02_hero.png" });
  
  const heroContent = await page.evaluate(() => {
    const h1 = document.querySelector("h1");
    const nav = document.querySelector("nav");
    return {
      h1: h1 ? h1.innerText : "NO H1",
      nav: nav ? nav.innerText.substring(0, 100) : "NO NAV",
      hasCanvas: !!document.querySelector("canvas"),
    };
  });
  console.log("HERO CONTENT:", JSON.stringify(heroContent));

  // Step 2: Scroll through sections
  const sections = ["about", "skills", "projects", "ai-lab", "achievements", "contact"];
  for (const id of sections) {
    await page.evaluate((sid) => {
      document.getElementById(sid)?.scrollIntoView({ behavior: "instant" });
    }, id);
    await page.waitForTimeout(800);
    await page.screenshot({ path: `verify_section_${id}.png` });
    const text = await page.evaluate((sid) => {
      const el = document.getElementById(sid);
      return el ? el.innerText.substring(0, 80) : "SECTION NOT FOUND";
    }, id);
    console.log(`SECTION ${id}:`, text);
  }

  // Step 3: Test Why Hire Me button
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(500);
  const whyBtn = await page.$('button:has-text("Why Hire Me")');
  if (whyBtn) {
    await whyBtn.click();
    await page.waitForTimeout(600);
    await page.screenshot({ path: "verify_recruiter_panel.png" });
    const panelText = await page.evaluate(() => {
      const panel = document.querySelector('[class*="fixed right-0"]');
      return panel ? panel.innerText.substring(0, 150) : "PANEL NOT FOUND";
    });
    console.log("RECRUITER PANEL:", panelText);
  } else {
    console.log("WHY HIRE ME BUTTON: NOT FOUND");
  }

  console.log("CONSOLE ERRORS:", errors.length > 0 ? errors.join("\n") : "NONE");
  await browser.close();
})();

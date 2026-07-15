import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(600);

const results = {};

results.lenisActive = await page.evaluate(() =>
  document.documentElement.classList.contains("lenis")
);

results.revealHiddenBeforeScroll = await page.evaluate(() => {
  const el = document.querySelector("#thesis [data-reveal]");
  return parseFloat(getComputedStyle(el).opacity) < 0.05;
});

// Team collapsed: 8 visible cards on desktop
results.teamCollapsedCount = await page.evaluate(
  () =>
    [...document.querySelectorAll("#team [data-reveal-group] .group")].filter(
      (el) => el.getBoundingClientRect().height > 0
    ).length
);

// Wheel scroll → Lenis smooth scrolls the page
await page.mouse.move(720, 450);
for (let i = 0; i < 12; i++) {
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(80);
}
await page.waitForTimeout(1500);
results.scrolledY = await page.evaluate(() => Math.round(window.scrollY));

results.revealVisibleAfterScroll = await page.evaluate(() => {
  const el = document.querySelector("#thesis [data-reveal]");
  return parseFloat(getComputedStyle(el).opacity) > 0.9;
});

results.chartBarsShown = await page.evaluate(() => {
  const bar = document.querySelector("[data-bar]");
  return bar.getBoundingClientRect().height > 10;
});

// Hero counters land on their final formatted values
await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
await page.waitForTimeout(2200);
results.counterValues = await page.evaluate(() =>
  [...document.querySelectorAll("[data-counter]")].map((el) => el.textContent)
);

// Anchor nav glides to #team
await page.click('a[href="#team"]');
await page.waitForTimeout(2500);
results.anchorScroll = await page.evaluate(() => {
  const team = document.querySelector("#team").getBoundingClientRect().top;
  return Math.abs(team) < 300;
});

results.navSwapped = await page.evaluate(() =>
  Boolean(document.querySelector('header img[src*="logo-flucta-dark"]'))
);

// View full team → all 14 cards, button gone, overlay faded
await page.click("#team button:has-text('View full team')");
await page.waitForTimeout(1200);
results.teamExpandedCount = await page.evaluate(
  () =>
    [...document.querySelectorAll("#team [data-reveal-group] .group")].filter(
      (el) => el.getBoundingClientRect().height > 0
    ).length
);
results.viewTeamButtonGone = await page.evaluate(
  () => !document.querySelector("#team button")
);

// FAQ accordion: second question opens
const faqBtn = page.locator("main button[aria-expanded]").nth(1);
await faqBtn.scrollIntoViewIfNeeded();
await page.waitForTimeout(800);
await faqBtn.click();
await page.waitForTimeout(700);
results.faqSecondOpens = (await faqBtn.getAttribute("aria-expanded")) === "true";

console.log(JSON.stringify(results, null, 2));
await browser.close();

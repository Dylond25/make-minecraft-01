// Drives the real game in headless Chromium and captures the four R1 shots.
// Serve the repo first (python3 -m http.server 8123) or set GAME_URL.
// Exits non-zero if a shot throws or the page logs any error.
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const URL = process.env.GAME_URL || "http://127.0.0.1:8123/game/index.html";
const OUT = "screenshots";

const errors = [];
let browser;

async function shot(page, name) {
  await page.screenshot({ path: `${OUT}/${name}`, type: "jpeg", quality: 88 });
  console.log(`  ${name}`);
}

try {
  await mkdir(OUT, { recursive: true });

  browser = await chromium.launch({ args: ["--no-sandbox", "--disable-gpu"] });
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });

  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);

  console.log(`capturing from ${URL}`);

  // 1. key art: player mid-air between the islands during a flip
  await page.click("#start-btn");
  await page.waitForTimeout(900);
  await page.evaluate(() => {
    const d = window.__dua;
    d.setStars(3);
    const p = d.player();
    p.x = 40.5; p.y = 37; p.vx = 0; p.vy = -2;
    d.gravity().dir = -1;          // falling upward
    d.gravity().timer = 19;        // above 5s, so the HUD warning pulse stays off in the key art
    d.gravity().flash = 0.9;
  });
  await page.waitForTimeout(420);
  await shot(page, "1-gravity-flip.jpg");

  // 2. bridge: a bamboo walkway the player built between the islands
  await page.evaluate(() => {
    const d = window.__dua;
    const w = d.world();
    const { ID } = d;
    const g = w.grid;
    const set = (x, y, id) => { if (x >= 0 && y >= 0 && x < d.W && y < d.H) g[y * d.W + x] = id; };
    for (let y = 50; y >= 26; y--) set(40, y, ID.BAMBOO);          // the climb
    for (let x = 34; x <= 58; x++) set(x, 30, ID.BAMBOO);          // the span at the top
    for (let x = 40; x <= 58; x++) set(x, 50, ID.BAMBOO);          // a deck back home
    const p = d.player();
    p.x = 48.5; p.y = 28.4; p.vx = 0; p.vy = 0;
    d.gravity().dir = 1; d.gravity().flash = 0;
    d.setStars(4);
  });
  await page.waitForTimeout(1100);
  await shot(page, "3-bridge.jpg");

  // 3. lose screen with restart button
  await page.evaluate(() => window.__dua.lose("void"));
  await page.waitForTimeout(500);
  await shot(page, "4-fail.jpg");

  // 4. title screen
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  await shot(page, "2-title.jpg");

  if (errors.length) {
    console.error("PAGE ERRORS:\n" + errors.join("\n"));
    process.exitCode = 1;
  } else {
    console.log("screenshots written");
  }
} catch (err) {
  console.error(`screenshot run failed: ${err instanceof Error ? err.message : String(err)}`);
  if (errors.length) console.error("page errors:\n" + errors.join("\n"));
  process.exitCode = 1;
} finally {
  await browser?.close().catch(() => {});
}

import { chromium } from "@playwright/test";
import { readFile } from "node:fs/promises";
import path from "node:path";

async function main() {
  const logoSvg = await readFile(path.resolve("public/brand/as-logo.svg"), "utf8");
  const logoDataUri = `data:image/svg+xml;base64,${Buffer.from(logoSvg).toString("base64")}`;

  const html = `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="UTF-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 630px;
    background: #030713;
    color: #ffffff;
    font-family: "Segoe UI", Arial, sans-serif;
    overflow: hidden;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 72px 84px;
  }
  .grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(170,183,204,0.06) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(170,183,204,0.06) 1px, transparent 1px);
    background-size: 64px 64px;
    mask-image: radial-gradient(ellipse 80% 80% at 50% 40%, #000 35%, transparent 100%);
  }
  .glow {
    position: absolute;
    top: -180px;
    left: 160px;
    width: 900px;
    height: 520px;
    background: radial-gradient(ellipse, rgba(7,91,255,0.28), transparent 68%);
    pointer-events: none;
  }
  .top {
    position: relative;
    display: flex;
    align-items: center;
    gap: 20px;
  }
  .brand-text {
    font-size: 28px;
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  .eyebrow {
    margin-top: 4px;
    font-size: 13px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #00D9FF;
  }
  .center {
    position: relative;
    max-width: 940px;
  }
  h1 {
    font-size: 74px;
    line-height: 1.04;
    font-weight: 700;
    letter-spacing: -0.035em;
  }
  .accent {
    background: linear-gradient(90deg, #00D9FF 0%, #65D4FF 45%, #FFD21C 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .sub {
    margin-top: 26px;
    font-size: 25px;
    line-height: 1.45;
    color: #AAB7CC;
    max-width: 820px;
  }
  .bottom {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 1px solid rgba(255,255,255,0.12);
    padding-top: 24px;
    font-size: 17px;
    color: #AAB7CC;
  }
  .pill {
    padding: 8px 20px;
    border-radius: 999px;
    border: 1px solid rgba(0,217,255,0.35);
    color: #00D9FF;
    font-size: 14px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
</style>
</head>
<body>
  <div class="grid"></div>
  <div class="glow"></div>
  <div class="top">
    <img src="${logoDataUri}" width="84" height="44" alt="AS logo" />
    <div>
      <div class="brand-text">Avijit Sarkar</div>
      <div class="eyebrow">Web Designer &amp; Digital Growth Expert</div>
    </div>
  </div>
  <div class="center">
    <h1>Transform Your Online Presence.<br/><span class="accent">Grow Your Business.</span></h1>
    <p class="sub">Website Design, Development, SEO &amp; Lead Generation Services for Businesses Across India.</p>
  </div>
  <div class="bottom">
    <span>Creative Thinking. Strategic Execution. Measurable Growth.</span>
    <span class="pill">India · Digital Growth</span>
  </div>
</body>
</html>`;

  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await page.setContent(html, { waitUntil: "load" });
    await page.screenshot({ path: path.resolve("public/brand/og-cover.png") });
    console.log("Generated public/brand/og-cover.png (1200x630)");
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

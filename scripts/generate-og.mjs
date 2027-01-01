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
    background: #0E0F11;
    color: #F7F4EE;
    font-family: Georgia, "Times New Roman", serif;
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
      linear-gradient(to right, rgba(198,161,91,0.06) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(198,161,91,0.06) 1px, transparent 1px);
    background-size: 72px 72px;
    mask-image: radial-gradient(ellipse 80% 80% at 50% 40%, #000 30%, transparent 100%);
  }
  .glow {
    position: absolute;
    top: -180px;
    right: -120px;
    width: 820px;
    height: 540px;
    background: radial-gradient(ellipse, rgba(198,161,91,0.22), transparent 68%);
    pointer-events: none;
  }
  .top {
    position: relative;
    display: flex;
    align-items: center;
    gap: 20px;
  }
  .brand-text {
    font-size: 32px;
    font-weight: 600;
    letter-spacing: 0.01em;
  }
  .eyebrow {
    margin-top: 4px;
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 12px;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: #DFBE7E;
  }
  .center {
    position: relative;
    max-width: 960px;
  }
  h1 {
    font-size: 80px;
    line-height: 1.03;
    font-weight: 500;
    letter-spacing: -0.02em;
  }
  .accent {
    color: #DFBE7E;
  }
  .sub {
    margin-top: 24px;
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 23px;
    line-height: 1.45;
    color: #B8B2A6;
    max-width: 820px;
  }
  .bottom {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 1px solid rgba(255,255,255,0.14);
    padding-top: 24px;
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 16px;
    color: #B8B2A6;
  }
  .pill {
    padding: 8px 20px;
    border-radius: 2px;
    border: 1px solid rgba(198,161,91,0.45);
    color: #DFBE7E;
    font-size: 13px;
    letter-spacing: 0.18em;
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

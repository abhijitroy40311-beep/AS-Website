import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";
import { chromium } from "@playwright/test";

const DIST_DIR = path.resolve("dist");
const PORT = 4173;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const ROUTES = [
  { route: "/", output: path.join(DIST_DIR, "index.html") },
  { route: "/privacy", output: path.join(DIST_DIR, "privacy", "index.html") },
];

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await wait(250);
  }
  throw new Error(`Preview server did not respond at ${url}`);
}

async function maybeWriteSitemap() {
  const rawUrl = (process.env.VITE_SITE_URL ?? "").trim();
  if (!rawUrl) {
    console.log("[prerender] VITE_SITE_URL not set — skipping sitemap.xml.");
    return;
  }

  let base;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return;
    base = parsed.origin;
  } catch {
    console.warn("[prerender] Invalid VITE_SITE_URL — skipping sitemap.xml.");
    return;
  }

  const lastmod = new Date().toISOString().split("T")[0];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${base}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${base}/privacy</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
</urlset>
`;
  await writeFile(path.join(DIST_DIR, "sitemap.xml"), xml, "utf8");
  console.log(`[prerender] Wrote dist/sitemap.xml for ${base}`);
}

async function main() {
  const server = spawn(
    process.execPath,
    ["node_modules/vite/bin/vite.js", "preview", "--port", String(PORT), "--host", "127.0.0.1"],
    { stdio: "pipe" }
  );

  let browser;
  try {
    await waitForServer(BASE_URL);
    browser = await chromium.launch({ headless: true });

    for (const item of ROUTES) {
      const page = await browser.newPage();
      await page.goto(`${BASE_URL}${item.route}`, { waitUntil: "networkidle" });
      // Allow lazy-loaded sections to mount so crawlers get complete HTML
      await page.waitForTimeout(800);

      // Inject canonical & absolute OG URL only when VITE_SITE_URL is configured
      const rawSiteUrl = (process.env.VITE_SITE_URL ?? "").trim();
      if (rawSiteUrl) {
        try {
          const origin = new URL(rawSiteUrl).origin;
          const canonicalHref = item.route === "/" ? `${origin}/` : `${origin}${item.route}`;
          await page.evaluate(
            ({ href, originUrl }) => {
              let canonical = document.querySelector('link[rel="canonical"]');
              if (!canonical) {
                canonical = document.createElement("link");
                canonical.setAttribute("rel", "canonical");
                document.head.appendChild(canonical);
              }
              canonical.setAttribute("href", href);

              const ogImg = document.querySelector('meta[property="og:image"]');
              if (ogImg) ogImg.setAttribute("content", `${originUrl}/brand/og-cover.png`);
              const twImg = document.querySelector('meta[name="twitter:image"]');
              if (twImg) twImg.setAttribute("content", `${originUrl}/brand/og-cover.png`);
            },
            { href: canonicalHref, originUrl: origin }
          );
        } catch {
          // Invalid VITE_SITE_URL skipped
        }
      }

      const html = await page.content();
      await mkdir(path.dirname(item.output), { recursive: true });
      await writeFile(item.output, html, "utf8");
      console.log(`[prerender] Captured ${item.route} -> ${path.relative(process.cwd(), item.output)}`);
      await page.close();
    }

    await maybeWriteSitemap();
  } finally {
    if (browser) await browser.close();
    server.kill("SIGTERM");
  }
}

main().catch((err) => {
  console.error("[prerender] Failed:", err);
  process.exit(1);
});

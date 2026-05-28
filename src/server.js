import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { categories } from "./feeds.js";
import { parseFeed, sortItems } from "./rss.js";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const publicDir = normalize(join(__dirname, "..", "public"));
const snapshotPath = normalize(join(__dirname, "..", "data", "news.json"));
const port = Number(process.env.PORT || 8123);
const host = process.env.HOST || "0.0.0.0";
const cacheTtlMs = Number(process.env.CACHE_TTL_MS || 15 * 60 * 1000);
let cache = null;

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml; charset=utf-8"
};

async function fetchWithTimeout(url, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { "user-agent": "personal-news-dashboard/1.0 (+https://github.com/Gandalf-The-IT-Wizard/personal-news-dashboard)" }
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.text();
  } finally {
    clearTimeout(timer);
  }
}

export async function collectNews(now = new Date()) {
  const results = await Promise.all(categories.map(async category => {
    const settled = await Promise.allSettled(category.feeds.map(async feed => {
      const xml = await fetchWithTimeout(feed.url);
      return parseFeed(xml, feed.name).map(item => ({ ...item, feedUrl: feed.url }));
    }));
    const items = [];
    const errors = [];
    settled.forEach((result, index) => {
      if (result.status === "fulfilled") items.push(...result.value);
      else errors.push({ source: category.feeds[index].name, message: result.reason?.message || "Feed failed" });
    });
    return {
      id: category.id,
      name: category.name,
      accent: category.accent,
      rationale: category.rationale || null,
      items: sortItems(items).slice(0, 9),
      errors
    };
  }));
  return { generatedAt: now.toISOString(), categories: results };
}

async function getSnapshotNews() {
  try {
    return JSON.parse(await readFile(snapshotPath, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

async function getNews() {
  const snapshot = await getSnapshotNews();
  if (snapshot) return snapshot;
  if (cache && Date.now() - cache.fetchedAt < cacheTtlMs) return cache.payload;
  const payload = await collectNews();
  cache = { fetchedAt: Date.now(), payload };
  return payload;
}

async function serveStatic(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const requested = url.pathname === "/" ? "/index.html" : url.pathname;
  const path = normalize(join(publicDir, requested));
  if (!path.startsWith(publicDir)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  try {
    const body = await readFile(path);
    res.writeHead(200, { "content-type": contentTypes[extname(path)] || "application/octet-stream", "cache-control": "public, max-age=300" });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
}

export function createServer() {
  return http.createServer(async (req, res) => {
    try {
      if (req.url?.startsWith("/health")) {
        res.writeHead(200, { "content-type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ ok: true }));
        return;
      }
      if (req.url?.startsWith("/api/news")) {
        const payload = await getNews();
        res.writeHead(200, { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=300" });
        res.end(JSON.stringify(payload));
        return;
      }
      await serveStatic(req, res);
    } catch (error) {
      res.writeHead(500, { "content-type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ ok: false, error: error.message }));
    }
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  createServer().listen(port, host, () => {
    console.log(`personal-news-dashboard listening on ${host}:${port}`);
  });
}

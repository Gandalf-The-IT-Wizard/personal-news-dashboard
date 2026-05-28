const ENTITY_MAP = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

export function stripCdata(value = "") {
  return value.replace(/^\s*<!\[CDATA\[/, "").replace(/\]\]>\s*$/, "").trim();
}

export function decodeEntities(value = "") {
  return value
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-zA-Z]+);/g, (_, name) => ENTITY_MAP[name] ?? `&${name};`);
}

export function cleanText(value = "") {
  return decodeEntities(stripCdata(value))
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,!?;:])/g, "$1")
    .trim();
}

function firstTag(block, names) {
  for (const name of names) {
    const re = new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)<\/${name}>`, "i");
    const found = block.match(re);
    if (found) return cleanText(found[1]);
  }
  return "";
}

function firstLink(block) {
  const atom = block.match(/<link[^>]+href=["']([^"']+)["'][^>]*>/i);
  if (atom) return decodeEntities(atom[1].trim());
  return firstTag(block, ["link", "guid"]);
}

export function parseFeed(xml, source = "Unknown") {
  const blocks = [...xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)].map(m => m[1]);
  const atomBlocks = blocks.length ? [] : [...xml.matchAll(/<entry(?:\s[^>]*)?>([\s\S]*?)<\/entry>/gi)].map(m => m[1]);
  return (blocks.length ? blocks : atomBlocks).map(block => {
    const title = firstTag(block, ["title"]);
    const link = firstLink(block);
    const publishedRaw = firstTag(block, ["pubDate", "published", "updated", "dc:date"]);
    const summary = firstTag(block, ["description", "summary", "content:encoded", "content"]);
    const timestamp = Date.parse(publishedRaw);
    return {
      title,
      link,
      source,
      published: Number.isFinite(timestamp) ? new Date(timestamp).toISOString() : null,
      summary: summary.slice(0, 260)
    };
  }).filter(item => item.title && item.link);
}

export function sortItems(items) {
  return [...items].sort((a, b) => {
    const at = a.published ? Date.parse(a.published) : 0;
    const bt = b.published ? Date.parse(b.published) : 0;
    return bt - at;
  });
}

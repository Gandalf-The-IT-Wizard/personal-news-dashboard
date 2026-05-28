import test from "node:test";
import assert from "node:assert/strict";
import { cleanText, parseFeed, sortItems } from "../src/rss.js";
import { categories } from "../src/feeds.js";

test("cleanText removes markup, CDATA, and common entities", () => {
  assert.equal(cleanText("<![CDATA[Hello &amp; <b>Shire</b>]]>"), "Hello & Shire");
});

test("cleanText removes entity-encoded HTML markup", () => {
  assert.equal(cleanText("&lt;p&gt;Simon says &lt;strong&gt;hello&lt;/strong&gt;.&lt;/p&gt;"), "Simon says hello.");
});

test("parseFeed extracts RSS items", () => {
  const items = parseFeed(`<rss><channel><item><title>One &amp; Two</title><link>https://example.com/a</link><pubDate>Mon, 20 May 2024 10:00:00 GMT</pubDate><description><![CDATA[<p>Body</p>]]></description></item></channel></rss>`, "Example");
  assert.equal(items.length, 1);
  assert.equal(items[0].title, "One & Two");
  assert.equal(items[0].source, "Example");
  assert.equal(items[0].summary, "Body");
});

test("parseFeed extracts Atom entries", () => {
  const items = parseFeed(`<feed><entry><title>Atom</title><link href="https://example.com/atom"/><updated>2024-05-21T10:00:00Z</updated><summary>Short</summary></entry></feed>`, "AtomSrc");
  assert.equal(items[0].link, "https://example.com/atom");
  assert.equal(items[0].title, "Atom");
});

test("dashboard has broad feed coverage and Interesting Topics section", () => {
  const interesting = categories.find(category => category.id === "interesting");
  assert.equal(interesting?.name, "Interesting Topics");
  assert.ok(interesting.feeds.length >= 6);
  assert.ok(categories.every(category => category.feeds.length >= 5));
});

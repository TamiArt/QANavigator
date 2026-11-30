import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const searchSource = fs.readFileSync("src/app/components/handbook/SearchHighlights.tsx", "utf8");
const handbookSource = fs.readFileSync("src/app/features/handbook/HandbookModule.tsx", "utf8");
const markdownSource = fs.readFileSync("src/app/components/shared.tsx", "utf8");
const learningSource = fs.readFileSync("src/app/features/handbook/HandbookLearningMode.tsx", "utf8");
const networkSource = fs.readFileSync("src/app/data/handbook/topics/web-net-basics.md", "utf8");
const storageSource = fs.readFileSync("src/app/data/handbook/topics/webtest4.md", "utf8");
const dataSource = fs.readFileSync("src/app/handbook-data.ts", "utf8");

test("knowledge base search results are actionable buttons", () => {
  assert.match(searchSource, /onSelect\?: \(matchIndex: number\) => void/);
  assert.match(searchSource, /<button[\s\S]*?onSelect\?\.\(matchIndex\)/);
  assert.match(handbookSource, /onSelect=\{\(matchIndex\) => \{ setExpandedId\(topic\.id\); setActiveSearchMatch\(matchIndex\); \}\}/);
});

test("selected search result opens the topic and scrolls to its highlighted occurrence", () => {
  assert.match(handbookSource, /setExpandedId\(topic\.id\)/);
  assert.match(handbookSource, /setActiveSearchMatch\(matchIndex\)/);
  assert.match(handbookSource, /scrollIntoView\(\{ behavior: "smooth", block: "center" \}\)/);
  assert.match(markdownSource, /highlightMatchIndex\?: number \| null/);
  assert.match(markdownSource, /id="handbook-search-target"/);
  assert.match(handbookSource, /highlightMatchIndex=\{activeSearchMatch\}/);
});

test("search navigation changes only the Knowledge Base, not Learning Mode", () => {
  assert.doesNotMatch(learningSource, /handbook-search-target|highlightMatchIndex|onSelect=\{\(matchIndex\)/);
});

test("network fundamentals include URL parts, IPv4 conversion, IPv6 and DNS", () => {
  for (const phrase of ["Uniform Resource Locator", "Порт", "Параметры", "Фрагмент", "IPv4", "IPv6", "11000000", "DNS-резолвер", "TTL", "MAC-адрес"]) {
    assert.ok(networkSource.includes(phrase), "missing network topic detail: " + phrase);
  }
});

test("cookie topic covers lifecycle, tracking and browser restrictions", () => {
  for (const phrase of ["Сессионные", "persistent cookies", "clickid", "third-party cookies", "блокируются", "согласия на аналитику"]) {
    assert.ok(storageSource.includes(phrase), "missing cookie topic detail: " + phrase);
  }
});

test("knowledge base normalization removes hidden characters and repeated spacing", () => {
  assert.ok(dataSource.includes("\\u00AD"));
  assert.ok(dataSource.includes("\\u00A0"));
  assert.ok(dataSource.includes("tags: topic.tags.map(normalizeHandbookLabel)"));
  assert.match(dataSource, /replace\(\/\[ \\t\]\{2,\}\/g/);
});

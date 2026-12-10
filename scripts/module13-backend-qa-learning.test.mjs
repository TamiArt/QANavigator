import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const registryPath = "src/app/features/handbook/handbook-learning.ts";
const modulePath = "src/app/features/handbook/handbook-learning-module13.ts";
const visualsPath = "src/app/features/handbook/handbook-learning-module13-visuals.ts";
const rendererPath = "src/app/features/handbook/LearningInfographic.tsx";

test("Backend QA interview module is registered after Module 12", () => {
  const registry = fs.readFileSync(registryPath, "utf8");
  const source = fs.readFileSync(modulePath, "utf8");
  assert.match(registry, /from "\.\/handbook-learning-module13"/);
  assert.match(registry, /id: "module-13-backend-qa-interview"/);
  assert.match(registry, /lessons: HANDBOOK_LEARNING_MODULE_13_LESSONS/);
  assert.ok(registry.indexOf('id: "module-12-ai-agents-automation"') < registry.indexOf('id: "module-13-backend-qa-interview"'));
  for (const id of ["m13-01", "m13-02", "m13-03", "m13-04", "m13-05"]) {
    assert.ok(source.includes(`id: "${id}"`), `Missing lesson ${id}`);
  }
});

test("Module focuses on interview gaps and reuses existing backend lessons", () => {
  const source = fs.readFileSync(modulePath, "utf8").toLowerCase();
  for (const term of ["нетривиальные проверки", "foreign key", "unique", "check", "default", "explain", "миграция", "exists", "row_number", "partition by", "race condition", "lost update", "read committed", "serializable", "пробное backend qa-собеседование", "2,5%", "at-most-once", "at-least-once", "exactly-once", "dead letter queue", "dlq"]) {
    assert.ok(source.includes(term), `Missing coverage: ${term}`);
  }
  assert.ok(source.includes("#learning/module-7-sql/"), "SQL lesson references are missing");
  assert.match(source, /модуль 9/);
  assert.ok(source.includes("ddl (data definition language)"), "DDL definition is missing");
  assert.ok(source.includes("dml (data manipulation language)"), "DML definition is missing");
  assert.ok(source.includes("неповторяемое чтение"), "Isolation anomalies need explanation");
  assert.ok(source.includes("фантомное чтение"), "Phantom reads need explanation");
  assert.ok(source.includes("join — соединение таблиц"), "JOIN explanation is missing");
  assert.ok(source.includes("всё вместе или ничего") || source.includes("все вместе или ничего"), "Transaction explanation is missing");
});

test("Repeated topics link to exact in-app lessons and handbook articles", () => {
  const module13 = fs.readFileSync(modulePath, "utf8");
  const registry = fs.readFileSync(registryPath, "utf8");
  const module7 = fs.readFileSync("src/app/features/handbook/handbook-learning-module7.ts", "utf8");
  const module9 = fs.readFileSync("src/app/features/handbook/handbook-learning-module9.ts", "utf8");
  const articleRegistry = fs.readFileSync("src/app/handbook-data-part-6.ts", "utf8");
  const lessonSources = [registry, module7, module9].join("\n");

  const learningLinks = [...module13.matchAll(/\]\(#learning\/([^/]+)\/([^ )]+)\)/g)];
  assert.ok(learningLinks.length >= 10, "Expected direct links to existing learning lessons");
  for (const [, moduleId, lessonId] of learningLinks) {
    assert.ok(lessonSources.includes(`id: "${moduleId}"`), `Unknown learning module: ${moduleId}`);
    assert.ok(lessonSources.includes(`id: "${lessonId}"`), `Unknown learning lesson: ${lessonId}`);
  }

  const articleLinks = [...module13.matchAll(/\]\(#handbook-article\/([^ )]+)\)/g)];
  assert.ok(articleLinks.some(([, topicId]) => topicId === "db1"), "SQL article link is missing");
  assert.ok(articleLinks.some(([, topicId]) => topicId === "fundamentals-requirements"), "Requirements article link is missing");
  assert.ok(articleRegistry.includes('id: "db1"'), "SQL article target does not exist");
  assert.ok(fs.readFileSync("src/app/handbook-curriculum.ts", "utf8").includes('id: "fundamentals-requirements"'));
});

test("Knowledge base and Learning Mode resolve shareable deep links", () => {
  const deepLinks = fs.readFileSync("src/app/features/handbook/handbook-deep-links.ts", "utf8");
  const app = fs.readFileSync("src/app/App.tsx", "utf8");
  const handbook = fs.readFileSync("src/app/features/handbook/HandbookModule.tsx", "utf8");
  const learning = fs.readFileSync("src/app/features/handbook/HandbookLearningMode.tsx", "utf8");
  assert.match(deepLinks, /parseLearningDeepLink/);
  assert.match(deepLinks, /parseHandbookArticleDeepLink/);
  assert.match(app, /isHandbookDeepLink\(window\.location\.hash\)/);
  assert.match(handbook, /hashchange/);
  assert.match(learning, /hashchange/);
  assert.match(learning, /getLearningDeepLink/);
});

test("MarkdownView renders safe in-app links used by the module", () => {
  const renderer = fs.readFileSync("src/app/components/shared.tsx", "utf8");
  const source = fs.readFileSync(modulePath, "utf8");
  assert.ok(renderer.includes("a-zA-Z0-9/_-"), "MarkdownView must restrict internal link targets");
  assert.ok(renderer.includes("font-medium text-primary underline"), "In-app links need visible link styling");
  assert.ok(renderer.includes("cursor-pointer") && renderer.includes("hover:bg-primary/10"), "In-app links need a pointer cursor and hover highlight");
  assert.ok(source.includes("\\n```sql"), "SQL examples must use MarkdownView-supported code fences");
  assert.doesNotMatch(source, /~~~sql/);
});

test("Every new lesson has a dedicated infographic", () => {
  const visuals = fs.readFileSync(visualsPath, "utf8");
  const renderer = fs.readFileSync(rendererPath, "utf8");
  for (const id of ["m13-01", "m13-02", "m13-03", "m13-04", "m13-05"]) {
    assert.ok(visuals.includes(`"${id}"`), `Missing visual for ${id}`);
  }
  assert.match(renderer, /MODULE_13_LESSON_VISUALS/);
  assert.match(renderer, /\.\.\.MODULE_13_LESSON_VISUALS/);
});

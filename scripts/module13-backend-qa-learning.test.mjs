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
  assert.match(source, /модуле 7 — sql/);
  assert.match(source, /модуль 9/);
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

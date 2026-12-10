import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const registryPath = "src/app/features/handbook/handbook-learning.ts";
const modulePath = "src/app/features/handbook/handbook-learning-module13.ts";
const visualsPath = "src/app/features/handbook/handbook-learning-module13-visuals.ts";
const rendererPath = "src/app/features/handbook/LearningInfographic.tsx";
const markdownPath = "src/app/components/shared.tsx";

const lessonIds = Array.from({ length: 11 }, (_, index) => "m13-" + String(index + 1).padStart(2, "0"));
const expectedTitles = [
  "Где искать логи: инструменты и первые шаги диагностики",
  "Как Backend QA исследует систему и находит источник проблемы",
  "База данных для Backend QA: структура, целостность и миграции",
  "SQL для расследования: JOIN, EXISTS, дубликаты и оконные функции",
  "Транзакции и параллельные запросы: как искать Race Condition",
  "Безопасность API: аутентификация, права и типовые уязвимости",
  "Кэширование и пагинация: устаревшие данные, пропуски и дубликаты",
  "Устойчивость микросервисов: timeout, retry, circuit breaker и fallback",
  "Распределённые транзакции: Saga, Outbox и согласованность сервисов",
  "Сквозное расследование Backend-дефекта: от симптома до первопричины",
  "Пробное Backend QA-собеседование: комплексный кейс",
];

test("Backend QA interview module is registered after Module 12 and has eleven ordered lessons", () => {
  const registry = fs.readFileSync(registryPath, "utf8");
  const source = fs.readFileSync(modulePath, "utf8");
  assert.match(registry, /from "\.\/handbook-learning-module13"/);
  assert.match(registry, /id: "module-13-backend-qa-interview"/);
  assert.match(registry, /lessons: HANDBOOK_LEARNING_MODULE_13_LESSONS/);
  assert.ok(registry.indexOf('id: "module-12-ai-agents-automation"') < registry.indexOf('id: "module-13-backend-qa-interview"'));
  assert.equal((source.match(/id: "m13-\d{2}"/g) || []).length, 11);
  const positions = expectedTitles.map((title, index) => {
    const idPosition = source.indexOf('id: "' + lessonIds[index] + '"');
    assert.notEqual(idPosition, -1, "Missing lesson " + lessonIds[index]);
    const titlePosition = source.indexOf('title: ' + JSON.stringify(title), idPosition);
    assert.notEqual(titlePosition, -1, "Missing title " + title);
    return idPosition;
  });
  for (let i = 1; i < positions.length; i += 1) assert.ok(positions[i - 1] < positions[i], "Incorrect lesson order");
});

test("Module avoids re-teaching foundations and focuses on backend QA practice", () => {
  const source = fs.readFileSync(modulePath, "utf8").toLowerCase();
  for (const term of [
    "модуль 5", "модуль 6", "где искать логи", "devtools", "network",
    "kibana", "grafana", "sentry", "jaeger", "traceid", "requestid",
    "observability", "metrics", "traces", "foreign key", "unique",
    "миграция", "exists", "row_number", "race condition", "lost update",
    "idor", "bola", "mass assignment", "redis", "ttl", "cursor",
    "circuit breaker", "backoff", "saga", "outbox", "inbox",
    "первопричина", "idempotency key", "consumer"
  ]) assert.ok(source.includes(term), "Missing coverage: " + term);
  assert.ok(source.includes("#learning/module-5-network-api/m5-01"));
  assert.ok(source.includes("#learning/module-6-api/m6-05"));
  assert.ok(source.includes("#learning/module-7-sql/m7-10"));
  assert.ok(source.includes("#learning/module-9-distributed-systems/m9-01"));
});

test("External learning resources open in a new tab and internal links remain supported", () => {
  const renderer = fs.readFileSync(markdownPath, "utf8");
  assert.ok(renderer.includes("target=\"_blank\""), "External links must open in a new tab");
  assert.ok(renderer.includes("rel=\"noopener noreferrer\""), "External links must be isolated from opener");
  assert.ok(renderer.includes("cursor-pointer") && renderer.includes("hover:bg-primary/10"), "Internal links need pointer and hover style");
  const source = fs.readFileSync(modulePath, "utf8");
  assert.ok(source.includes("https://www.postman.com/"));
  assert.ok(source.includes("https://www.elastic.co/kibana"));
});

test("Repeated topics link to existing lessons and articles", () => {
  const module13 = fs.readFileSync(modulePath, "utf8");
  const registry = fs.readFileSync(registryPath, "utf8");
  const module7 = fs.readFileSync("src/app/features/handbook/handbook-learning-module7.ts", "utf8");
  const module9 = fs.readFileSync("src/app/features/handbook/handbook-learning-module9.ts", "utf8");
  const module5 = fs.readFileSync("src/app/features/handbook/handbook-learning-module5.ts", "utf8");
  const module6 = fs.readFileSync("src/app/features/handbook/handbook-learning-module6.ts", "utf8");
  const sources = [registry, module5, module6, module7, module9].join("\n");
  const links = [...module13.matchAll(/\]\(#learning\/([^/]+)\/([^ )]+)\)/g)];
  assert.ok(links.length >= 12, "Expected direct links to earlier lessons");
  for (const [, moduleId, lessonId] of links) {
    assert.ok(sources.includes('id: "' + moduleId + '"'), "Unknown module: " + moduleId);
    assert.ok(sources.includes('id: "' + lessonId + '"'), "Unknown lesson: " + lessonId);
  }
});

test("Every Backend QA lesson has its own infographic", () => {
  const visuals = fs.readFileSync(visualsPath, "utf8");
  const renderer = fs.readFileSync(rendererPath, "utf8");
  for (const id of lessonIds) assert.ok(visuals.includes('"' + id + '": V('), "Missing visual for " + id);
  assert.match(renderer, /MODULE_13_LESSON_VISUALS/);
  assert.match(renderer, /\.\.\.MODULE_13_LESSON_VISUALS/);
});

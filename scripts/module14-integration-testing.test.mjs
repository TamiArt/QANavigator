import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const registryPath = "src/app/features/handbook/handbook-learning.ts";
const modulePath = "src/app/features/handbook/handbook-learning-module14.ts";
const visualsPath = "src/app/features/handbook/handbook-learning-module14-visuals.ts";
const rendererPath = "src/app/features/handbook/LearningInfographic.tsx";
const modePath = "src/app/features/handbook/HandbookLearningMode.tsx";

const titles = [
  "Как начать проверку интеграции: участники, поток и ожидаемый результат",
  "Синхронная интеграция: проверяем запрос от сервиса к сервису",
  "Контракт и преобразование данных: что проверить на стыке",
  "Асинхронная интеграция: проверяем публикацию и обработку события",
  "Согласованность данных между сервисами: проверяем бизнес-состояние",
  "Негативные сценарии интеграции: сбои, частичный успех и восстановление",
  "Локализация сбоя: как пройти цепочку и собрать доказательства",
  "Сквозная проверка интеграции: практический кейс и чек-лист QA",
];

test("Module 14 is registered after Module 13 with eight ordered lessons", () => {
  const registry = fs.readFileSync(registryPath, "utf8");
  const source = fs.readFileSync(modulePath, "utf8");
  assert.match(registry, /id: "module-14-integration-testing"/);
  assert.match(registry, /lessons: HANDBOOK_LEARNING_MODULE_14_LESSONS/);
  assert.match(registry, /from "\.\/handbook-learning-module14"/);
  assert.equal((source.match(/id: "m14-\d{2}"/g) || []).length, 8);
  let previous = -1;
  for (const title of titles) {
    const position = source.indexOf("title: " + JSON.stringify(title));
    assert.ok(position > previous, "Missing or out-of-order lesson: " + title);
    previous = position;
  }
});

test("Module 14 links to existing foundation lessons instead of re-teaching them", () => {
  const source = fs.readFileSync(modulePath, "utf8");
  for (const href of [
    "#learning/module-9-distributed-systems/m9-01",
    "#learning/module-5-network-api/m5-13",
    "#learning/module-6-api/m6-08",
    "#learning/module-5-network-api/m5-06",
    "#learning/module-5-network-api/m5-07",
    "#learning/module-5-network-api/m5-08",
    "#learning/module-9-distributed-systems/m9-02",
    "#learning/module-9-distributed-systems/m9-03",
    "#learning/module-9-distributed-systems/m9-04",
    "#learning/module-9-distributed-systems/m9-05",
    "#learning/module-13-backend-qa-interview/m13-08",
    "#learning/module-13-backend-qa-interview/m13-09",
    "#learning/module-7-sql/m7-07",
    "#learning/module-7-sql/m7-08",
    "#learning/module-13-backend-qa-interview/m13-03",
    "#learning/module-13-backend-qa-interview/m13-04",
  ]) assert.ok(source.includes(href), "Missing foundation link: " + href);
});

test("Every Module 14 lesson has a dedicated infographic", () => {
  const visuals = fs.readFileSync(visualsPath, "utf8");
  const renderer = fs.readFileSync(rendererPath, "utf8");
  for (let index = 1; index <= 8; index += 1) {
    const id = "m14-" + String(index).padStart(2, "0");
    assert.ok(visuals.includes('"' + id + '": V('), "Missing visual for " + id);
  }
  assert.match(renderer, /MODULE_14_LESSON_VISUALS/);
  assert.match(renderer, /\.\.\.MODULE_14_LESSON_VISUALS/);
});

test("Quick navigation pin is opt-in and prevents automatic collapsing", () => {
  const source = fs.readFileSync(modePath, "utf8");
  assert.match(source, /isQuickNavigationPinned, setIsQuickNavigationPinned/);
  assert.match(source, /aria-pressed=\{isQuickNavigationPinned\}/);
  assert.match(source, /<Pin className=/);
  assert.ok(source.includes("aria-expanded={isQuickNavigationExpanded}"));
  assert.match(source, /aria-expanded=\{isQuickNavigationExpanded\}[\s\S]*?<\/button>\s*<button[\s\S]*?aria-pressed=\{isQuickNavigationPinned\}/, "Pin must be an adjacent sibling of the navigation toggle button");
  assert.ok(source.includes("aria-pressed={isQuickNavigationPinned}"));
  assert.match(source, /if \(!isQuickNavigationPinned\) setIsQuickNavigationExpanded\(false\)/);
  assert.match(source, /if \(!isQuickNavigationPinned\) setIsQuickNavigationExpanded\(\(expanded\) => !expanded\)/);
  assert.match(source, /setIsQuickNavigationExpanded\(true\)/);
});

test("Markdown renderer scopes ordered list counters to each contiguous list", () => {
  const source = fs.readFileSync("src/app/components/shared.tsx", "utf8");
  assert.match(source, /<ol class="my-1">/);
  assert.match(source, /<ul class="my-1">/);
  assert.match(source, /list-decimal/);
  assert.match(source, /ordered counters reset/);
});

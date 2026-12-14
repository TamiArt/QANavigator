import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";

const learningPath = "src/app/features/handbook/handbook-learning.ts";
const performancePath = "src/app/features/handbook/handbook-learning-module11.ts";
const agentsPath = "src/app/features/handbook/handbook-learning-module12.ts";
const visualsPath = "src/app/features/handbook/handbook-learning-module11-12-visuals.ts";

test("Modules 11 and 12 are registered after Module 10 in Learning Mode", () => {
  const registry = fs.readFileSync(learningPath, "utf8");
  for (const [id, title, file] of [
    ["module-11-performance-testing", "Модуль 11 — Нагрузочное тестирование", "handbook-learning-module11"],
    ["module-12-ai-agents-automation", "Модуль 12 — Автотесты с ИИ-агентами", "handbook-learning-module12"],
  ]) {
    assert.ok(registry.includes(`id: "${id}"`), `Missing module ${id}`);
    assert.ok(registry.includes(`title: "${title}"`), `Missing title ${title}`);
    assert.ok(registry.includes(`from "./${file}"`), `Missing import ${file}`);
    assert.ok(registry.includes(`lessons: HANDBOOK_LEARNING_MODULE_${id.includes("11") ? "11" : "12"}_LESSONS`));
  }
  assert.ok(registry.indexOf('id: "module-10-git-github-bash"') < registry.indexOf('id: "module-11-performance-testing"'));
  assert.ok(registry.indexOf('id: "module-11-performance-testing"') < registry.indexOf('id: "module-12-ai-agents-automation"'));
});

test("Performance testing module teaches core concepts through ten ordered lessons", () => {
  const source = fs.readFileSync(performancePath, "utf8");
  const titles = [
    "Что такое нагрузочное тестирование и зачем оно QA",
    "Виды тестирования и модели нагрузки",
    "Метрики, SLA, SLI и SLO: как оценивать результат",
    "Подготовка сценария, окружения и тестовых данных",
    "Инструменты: k6, JMeter и как QA выбрать подходящий",
    "Запуск теста: ramp-up, thresholds и контроль во время прогона",
    "Поиск узких мест: мониторинг, логи и трассировка",
    "Анализ результатов и отчёт по нагрузочному тесту",
    "Web performance: Core Web Vitals, RUM и synthetic monitoring",
    "Нагрузочное тестирование в CI/CD и cloud-native системах",
  ];
  assert.equal((source.match(/id: "m11-\d{2}"/g) ?? []).length, 10);
  let previous = -1;
  for (const title of titles) {
    const position = source.indexOf(`title: "${title}"`);
    assert.ok(position > previous, `Missing or misordered lesson: ${title}`);
    previous = position;
  }
  for (const term of ["p95", "p99", "RPS", "Throughput", "Ramp-up", "Soak", "Spike", "k6", "JMeter", "SLO", "traceId", "error rate", "стоп-критерии", "LCP", "INP", "CLS", "RUM", "Autoscaling", "Kubernetes"]) {
    assert.ok(source.includes(term), `Missing performance topic: ${term}`);
  }
});

test("AI agents module covers IDE, test creation, Jenkins, reports, harness, MCP and RAG", () => {
  const source = fs.readFileSync(agentsPath, "utf8");
  const titles = [
    "Виды ИИ-агентов для QA: IDE, фреймворки, платформы и специнструменты",
    "IDE для QA: проект, терминал, Git и отладка",
    "Создание бесплатного ИИ-агента для QA: Antigravity и Codex",
    "Создание автотестов с агентом: от требования до проверенного теста",
    "Автотестовый фреймворк: Playwright, структура и поддержка",
    "GitHub Actions и Jenkins: запуск автотестов в CI",
    "Отчёты автотестов: JUnit, Allure, trace и анализ падений",
    "Harness engineering: надёжная рабочая среда для ИИ-агента",
    "MCP: подключение агента к инструментам и данным",
    "RAG и память агента: как использовать знания проекта",
    "Контроль качества, безопасность и ежедневный workflow QA с агентом",
  ];
  assert.equal((source.match(/id: "m12-\d{2}"/g) ?? []).length, 11);
  let previous = -1;
  for (const title of titles) {
    const position = source.indexOf(`title: "${title}"`);
    assert.ok(position > previous, `Missing or misordered lesson: ${title}`);
    previous = position;
  }
  for (const term of ["Playwright", "Jenkinsfile", "JUnit XML", "Allure", "Harness", "MCP", "RAG", "Model Context Protocol", "Permissions", "Prompt injection", "traceId", "Google Antigravity", "OpenAI Codex", "Claude Code", "Qwen Code", "AGENTS.md", "antigravity.google/download", "Request Review", "еженедельно", "Codex Cloud", "15.04.2026", "KaneAI", "mabl", "Applitools Eyes", "self-healing", "GitHub Actions", ".github/workflows/playwright.yml", "pull_request", "workflow_dispatch", "playwright-results", "retention-days", "SKILL.md", "evaluation", "multi-agent", "Human-in-the-loop"]) {
    assert.ok(source.includes(term), `Missing AI-agent topic: ${term}`);
  }
});

test("Module 12 gives a no-payment beginner path to configure and use an agent", () => {
  const source = fs.readFileSync(agentsPath, "utf8");
  const lesson = source.match(/id: "m12-03",[\s\S]*?content: String\.raw`([\s\S]*?)`,\n  },/);
  assert.ok(lesson, "Missing practical agent setup lesson");
  const content = lesson[1];
  for (const term of ["Windows", "личный Google-аккаунт", "API-ключ", "AGENTS.md", "Open Folder", "Request Review", "Пока ничего не изменяй", "git clone", "git switch", "git diff", "Codex", "Claude Code", "Qwen OAuth"]) {
    assert.ok(content.includes(term), `Missing beginner setup step: ${term}`);
  }
  assert.match(content, /платным планам Pro\/Max/);
  assert.match(content, /не подключай платную подписку/i);
  assert.match(content, /Не делай commit, push или deploy/);
  assert.match(content, /дождись сброса/);
});

test("Every new lesson has a dedicated infographic and visual maps are registered", () => {
  const visuals = fs.readFileSync(visualsPath, "utf8");
  const renderer = fs.readFileSync("src/app/features/handbook/LearningInfographic.tsx", "utf8");
  assert.match(renderer, /MODULE_11_LESSON_VISUALS, MODULE_12_LESSON_VISUALS/);
  assert.match(renderer, /\.\.\.MODULE_11_LESSON_VISUALS/);
  assert.match(renderer, /\.\.\.MODULE_12_LESSON_VISUALS/);
  for (let i = 1; i <= 10; i += 1) assert.ok(visuals.includes(`"m11-${String(i).padStart(2, "0")}": V(`));
  for (let i = 1; i <= 11; i += 1) assert.ok(visuals.includes(`"m12-${String(i).padStart(2, "0")}": V(`));
});

test("New lesson template literals are balanced", () => {
  for (const path of [performancePath, agentsPath]) {
    const source = fs.readFileSync(path, "utf8");
    assert.ok(!source.includes("```"), `Use tilde fences inside template literals: ${path}`);
    let count = 0;
    for (let index = 0; index < source.length; index += 1) {
      if (source.charCodeAt(index) !== 96) continue;
      let slashes = 0;
      for (let cursor = index - 1; cursor >= 0 && source[cursor] === String.fromCharCode(92); cursor -= 1) slashes += 1;
      if (slashes % 2 === 0) count += 1;
    }
    assert.equal(count % 2, 0, `Unbalanced template literal in ${path}`);
  }
});

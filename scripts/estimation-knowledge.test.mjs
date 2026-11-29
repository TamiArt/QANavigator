import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";

test("QA estimation is available in the knowledge base under the requested title", () => {
  const source = fs.readFileSync("src/app/handbook-data-part-10.ts", "utf8");
  for (const term of [
    'id: "qa-estimation"',
    "Оценка трудозатрат (эстимация) в тестировании",
    "На глаз (экспертная прикидка)",
    "Процент от разработки",
    "Распределение по SDLC и STLC",
    "Оценка по аналогии",
    "Декомпозиция (WBS",
    "Оценка по трём точкам (PERT)",
    "E = (O + 4 × M + P) / 6",
    "σ = (P − O) / 6",
    "Story Points",
    "календарный срок",
    "повторные проверки",
  ]) assert.ok(source.includes(term), "Missing estimation concept: " + term);
});

test("QA estimation is not registered in learning mode", () => {
  const module = fs.readFileSync("src/app/features/handbook/handbook-learning-module2.ts", "utf8");
  const visual = fs.readFileSync("src/app/features/handbook/LearningInfographic.tsx", "utf8");
  assert.ok(!module.includes('id: "m2-12"'));
  assert.ok(!visual.includes('"m2-12": V('));
});

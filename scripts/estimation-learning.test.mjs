import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";

test("QA estimation lesson covers six methods and a clear decision guide", () => {
  const source = fs.readFileSync("src/app/features/handbook/handbook-learning-module2.ts", "utf8");
  for (const term of [
    'id: "m2-12"',
    "Оценка трудозатрат в тестировании",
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

test("PERT example and infographic are registered for the lesson", () => {
  const source = fs.readFileSync("src/app/features/handbook/handbook-learning-module2.ts", "utf8");
  const visual = fs.readFileSync("src/app/features/handbook/LearningInfographic.tsx", "utf8");
  assert.ok(source.includes("E = (4 + 4 × 6 + 14) / 6 = **7 ч**"));
  assert.ok(source.includes("σ = (14 − 4) / 6 = **1,67 ч**"));
  assert.ok(visual.includes('"m2-12": V("layers"'));
});

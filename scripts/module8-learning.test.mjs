import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";

test("Module 8 is registered after SQL and contains ten ordered Mobile QA lessons", () => {
  const registry = fs.readFileSync("src/app/features/handbook/handbook-learning.ts", "utf8");
  const source = fs.readFileSync("src/app/features/handbook/handbook-learning-module8.ts", "utf8");
  const expected = [
    "База мобильного тестирования, сенсоры и окружение",
    "Виды мобильных приложений и тестирование WebView",
    "Push-уведомления: устройство работы и тестирование",
    "Android vs iOS: платформенные особенности для QA",
    "Из чего состоит мобильное приложение и что проверяет QA",
    "Снифферы мобильного трафика: Charles Proxy и Proxyman",
    "Установка и начальная настройка Git",
    "ADB, Firebase, Developer Options и расширенный доступ",
    "Вопросы с собеседований по мобильному тестированию",
    "Практика с нуля: как тестировать мобильное банковское приложение",
  ];
  assert.ok(registry.includes('id: "module-8-mobile-testing"'));
  assert.ok(registry.includes('title: "Модуль 8 — Мобильное тестирование"'));
  assert.ok(registry.includes("lessons: HANDBOOK_LEARNING_MODULE_8_LESSONS"));
  assert.ok(registry.includes('from "./handbook-learning-module8"'));
  assert.equal(source.split('id: "m8-').length - 1, 10);
  const positions = expected.map((title) => {
    const position = source.indexOf('title: "' + title + '"');
    assert.notEqual(position, -1, "Missing lesson: " + title);
    return position;
  });
  for (let i = 1; i < positions.length; i += 1) assert.ok(positions[i - 1] < positions[i], "Incorrect order: " + expected[i]);
});

test("Every Module 8 lesson has its own infographic model", () => {
  const visuals = fs.readFileSync("src/app/features/handbook/LearningInfographic.tsx", "utf8");
  for (let i = 1; i <= 10; i += 1) {
    const id = "m8-" + String(i).padStart(2, "0");
    assert.ok(visuals.includes('"' + id + '": V('), "Missing infographic for " + id);
  }
});

test("Module 8 lesson templates contain only the expected template delimiters", () => {
  const source = fs.readFileSync("src/app/features/handbook/handbook-learning-module8.ts", "utf8");
  let unescapedCount = 0;
  for (let index = 0; index < source.length; index += 1) {
    if (source.charCodeAt(index) !== 96) continue;
    let precedingBackslashes = 0;
    for (let cursor = index - 1; cursor >= 0 && source[cursor] === String.fromCharCode(92); cursor -= 1) precedingBackslashes += 1;
    if (precedingBackslashes % 2 === 0) unescapedCount += 1;
  }
  assert.equal(unescapedCount, 20, "Only ten lesson template openings and closings may use unescaped backticks");
});

test("Module 8 banking practice lesson covers the end-to-end beginner workflow", () => {
  const source = fs.readFileSync("src/app/features/handbook/handbook-learning-module8.ts", "utf8");
  const start = source.indexOf('id: "m8-10"');
  assert.notEqual(start, -1);
  const lesson = source.slice(start);
  for (const phrase of [
    "тестовую сборку",
    "Postman",
    "Charles Proxy",
    "тестовые данные",
    "Авторизация и безопасность входа",
    "Перевод между своими счетами",
    "идемпотентности",
    "безопасность банковского приложения",
    "баг-репорт",
    "план первого дня",
  ]) assert.ok(lesson.toLocaleLowerCase("ru-RU").includes(phrase.toLocaleLowerCase("ru-RU")), "Missing practical topic: " + phrase);
  assert.match(lesson, /Не проводи реальные переводы/);
  assert.match(lesson, /Не записывай в баг-репорт пароль/);
});

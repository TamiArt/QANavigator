import type { HandbookTopic } from "./handbook-data";
import web3Content from "./data/handbook/topics/web3.md?raw";
import f5Content from "./data/handbook/topics/f5.md?raw";
import f6Content from "./data/handbook/topics/f6.md?raw";
import f7Content from "./data/handbook/topics/f7.md?raw";
import f8Content from "./data/handbook/topics/f8.md?raw";
import td6Content from "./data/handbook/topics/td6.md?raw";
import tt4Content from "./data/handbook/topics/tt4.md?raw";
import tt5Content from "./data/handbook/topics/tt5.md?raw";
import tt6Content from "./data/handbook/topics/tt6.md?raw";
import tt7Content from "./data/handbook/topics/tt7.md?raw";
import doc3Content from "./data/handbook/topics/doc3.md?raw";
import doc4Content from "./data/handbook/topics/doc4.md?raw";

export const HANDBOOK_PART_2: HandbookTopic[] = [
  {
    id: "web3",
    title: "Chrome DevTools для QA-инженера",
    category: "Web и API тестирование",
    level: "beginner",
    tags: ["DevTools", "Chrome", "Network", "Console"],
    content: web3Content,
  },
  // ── ОСНОВЫ ТЕСТИРОВАНИЯ (дополнительные) ──────────────────────────────
  {
    id: "f5",
    title: "Уровни тестирования: Unit → Acceptance",
    category: "Основы тестирования",
    level: "beginner",
    tags: ["Unit", "Integration", "System", "UAT", "уровни"],
    content: f5Content,
  },
  {
    id: "f6",
    title: "SDLC и STLC: от требований до релиза",
    category: "Основы тестирования",
    level: "beginner",
    tags: ["SDLC", "STLC", "жизненный цикл", "этапы"],
    content: f6Content,
  },
  {
    id: "f7",
    title: "Валидация vs Верификация",
    category: "Основы тестирования",
    level: "beginner",
    tags: ["валидация", "верификация", "проверка", "соответствие"],
    content: f7Content,
  },
  {
    id: "f8",
    title: "Agile и Scrum для тестировщика",
    category: "Основы тестирования",
    level: "intermediate",
    tags: ["Agile", "Scrum", "Kanban", "спринт", "итерация"],
    content: f8Content,
  },
  // ── ТЕХНИКИ ТЕСТ-ДИЗАЙНА (дополнительные) ────────────────────────────
  {
    id: "td6",
    title: "Попарное тестирование (Pairwise)",
    category: "Техники тест-дизайна",
    level: "intermediate",
    tags: ["Pairwise", "попарное", "комбинаторика", "OATS"],
    content: td6Content,
  },
  // ── ВИДЫ ТЕСТИРОВАНИЯ (дополнительные) ──────────────────────────────
  {
    id: "tt4",
    title: "Нагрузочное тестирование: 6 видов",
    category: "Виды тестирования",
    level: "intermediate",
    tags: ["performance", "load", "stress", "spike", "нагрузка", "JMeter", "k6"],
    content: tt4Content,
  },
  {
    id: "tt5",
    title: "Чёрный, белый, серый ящик",
    category: "Виды тестирования",
    level: "beginner",
    tags: ["black-box", "white-box", "grey-box", "ящик", "структурное"],
    content: tt5Content,
  },
  {
    id: "tt6",
    title: "Тестирование безопасности: XSS, CSRF, SQL Injection",
    category: "Виды тестирования",
    level: "intermediate",
    tags: ["security", "XSS", "CSRF", "SQL injection", "OWASP", "безопасность"],
    content: tt6Content,
  },
  {
    id: "tt7",
    title: "Локализация и интернационализация (L10n / i18n)",
    category: "Виды тестирования",
    level: "intermediate",
    tags: ["L10n", "i18n", "локализация", "интернационализация", "язык"],
    content: tt7Content,
  },
  // ── ТЕСТОВАЯ ДОКУМЕНТАЦИЯ (дополнительные) ────────────────────────────
  {
    id: "doc3",
    title: "Тест-план: структура и ключевые разделы",
    category: "Тестовая документация",
    level: "intermediate",
    tags: ["тест-план", "test plan", "планирование", "документация"],
    content: doc3Content,
  },
  {
    id: "doc4",
    title: "Матрица трассировки требований (RTM)",
    category: "Тестовая документация",
    level: "intermediate",
    tags: ["RTM", "трассировка", "требования", "покрытие"],
    content: doc4Content,
  },
];

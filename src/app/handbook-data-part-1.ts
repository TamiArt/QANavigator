import type { HandbookTopic } from "./handbook-data";
import f1Content from "./data/handbook/topics/f1.md?raw";
import f2Content from "./data/handbook/topics/f2.md?raw";
import f3Content from "./data/handbook/topics/f3.md?raw";
import f4Content from "./data/handbook/topics/f4.md?raw";
import td1Content from "./data/handbook/topics/td1.md?raw";
import td2Content from "./data/handbook/topics/td2.md?raw";
import td3Content from "./data/handbook/topics/td3.md?raw";
import td4Content from "./data/handbook/topics/td4.md?raw";
import td5Content from "./data/handbook/topics/td5.md?raw";
import tt1Content from "./data/handbook/topics/tt1.md?raw";
import tt2Content from "./data/handbook/topics/tt2.md?raw";
import tt3Content from "./data/handbook/topics/tt3.md?raw";
import doc1Content from "./data/handbook/topics/doc1.md?raw";
import doc2Content from "./data/handbook/topics/doc2.md?raw";
import auto1Content from "./data/handbook/topics/auto1.md?raw";
import auto2Content from "./data/handbook/topics/auto2.md?raw";
import web1Content from "./data/handbook/topics/web1.md?raw";
import web2Content from "./data/handbook/topics/web2.md?raw";

export const HANDBOOK_PART_1: HandbookTopic[] = [
  {
    id: "f1",
    title: "QA vs QC vs Тестирование: в чём разница?",
    category: "Основы тестирования",
    level: "beginner",
    tags: ["QA", "QC", "Testing", "Basics"],
    content: f1Content,
  },
  {
    id: "f2",
    title: "7 принципов тестирования (ISTQB CTFL v4.0)",
    category: "Основы тестирования",
    level: "beginner",
    tags: ["ISTQB", "Principles", "Fundamentals"],
    content: f2Content,
  },
  {
    id: "f3",
    title: "STLC: Жизненный цикл тестирования ПО",
    category: "Основы тестирования",
    level: "beginner",
    tags: ["STLC", "Lifecycle", "Process"],
    content: f3Content,
  },
  {
    id: "f4",
    title: "Shift-Left тестирование и психология тестировщика",
    category: "Основы тестирования",
    level: "intermediate",
    tags: ["Shift-Left", "Psychology", "Strategy"],
    content: f4Content,
  },
  {
    id: "td1",
    title: "Эквивалентное разбиение (Equivalence Partitioning)",
    category: "Техники тест-дизайна",
    level: "beginner",
    tags: ["EP", "Black-box", "Test Design", "ISTQB"],
    content: td1Content,
  },
  {
    id: "td2",
    title: "Граничные значения (Boundary Value Analysis)",
    category: "Техники тест-дизайна",
    level: "beginner",
    tags: ["BVA", "Boundary", "Black-box", "Test Design"],
    content: td2Content,
  },
  {
    id: "td3",
    title: "Таблицы решений (Decision Tables)",
    category: "Техники тест-дизайна",
    level: "intermediate",
    tags: ["Decision Tables", "Black-box", "Test Design"],
    content: td3Content,
  },
  {
    id: "td4",
    title: "Тестирование переходов состояний",
    category: "Техники тест-дизайна",
    level: "intermediate",
    tags: ["State Transition", "Black-box", "Test Design"],
    content: td4Content,
  },
  {
    id: "td5",
    title: "Исследовательское тестирование и угадывание ошибок",
    category: "Техники тест-дизайна",
    level: "intermediate",
    tags: ["Exploratory", "Error Guessing", "Experience-based"],
    content: td5Content,
  },
  {
    id: "tt1",
    title: "Функциональное vs Нефункциональное тестирование",
    category: "Виды тестирования",
    level: "beginner",
    tags: ["Functional", "Non-functional", "ISO 25010"],
    content: tt1Content,
  },
  {
    id: "tt2",
    title: "Архитектура и классификация видов тестирования ПО",
    category: "Виды тестирования",
    level: "beginner",
    tags: ["виды тестирования", "functional", "non-functional", "black-box", "gray-box", "white-box", "Smoke", "Sanity", "Regression", "Re-testing", "static", "dynamic", "manual", "automated", "exploratory", "Unit", "Integration", "System", "Acceptance"],
    content: tt2Content,
  },
  {
    id: "tt3",
    title: "OWASP Top 10: Основы безопасности для QA",
    category: "Виды тестирования",
    level: "intermediate",
    tags: ["OWASP", "Security", "Vulnerabilities"],
    content: tt3Content,
  },
  {
    id: "doc1",
    title: "Анатомия идеального баг-репорта",
    category: "Тестовая документация",
    level: "beginner",
    tags: ["Bug Report", "Defect", "Documentation"],
    content: doc1Content,
  },
  {
    id: "doc2",
    title: "Чек-лист vs Тест-кейс: когда что использовать?",
    category: "Тестовая документация",
    level: "beginner",
    tags: ["Checklist", "Test Case", "Documentation"],
    content: doc2Content,
  },
  {
    id: "auto1",
    title: "Page Object Model (POM)",
    category: "Основы автотестирования",
    level: "intermediate",
    tags: ["POM", "Automation", "Pattern", "Playwright"],
    content: auto1Content,
  },
  {
    id: "auto2",
    title: "Сравнение фреймворков автотестирования 2026",
    category: "Основы автотестирования",
    level: "intermediate",
    tags: ["Playwright", "Selenium", "Cypress", "Frameworks"],
    content: auto2Content,
  },
  {
    id: "web1",
    title: "HTTP методы и коды статусов: шпаргалка",
    category: "Web и API тестирование",
    level: "beginner",
    tags: ["HTTP", "API", "Status Codes", "REST"],
    content: web1Content,
  },
  {
    id: "web2",
    title: "REST API тестирование: практическое руководство",
    category: "Web и API тестирование",
    level: "intermediate",
    tags: ["REST", "API Testing", "Postman", "JSON"],
    content: web2Content,
  },
];

import type { HandbookTopic } from "./handbook-data";
import web8Content from "./data/handbook/topics/web8.md?raw";
import web9Content from "./data/handbook/topics/web9.md?raw";
import web10Content from "./data/handbook/topics/web10.md?raw";
import web11Content from "./data/handbook/topics/web11.md?raw";
import webtest1Content from "./data/handbook/topics/webtest1.md?raw";
import webtest2Content from "./data/handbook/topics/webtest2.md?raw";

export const HANDBOOK_PART_4: HandbookTopic[] = [
  {
    id: "web8",
    title: "Мобильное тестирование: виды приложений и специфика",
    category: "Web и API тестирование",
    level: "intermediate",
    tags: ["мобильное", "iOS", "Android", "native", "hybrid", "PWA", "Appium"],
    content: web8Content,
  },
  {
    id: "web9",
    title: "Docker и Git: основы для QA",
    category: "Web и API тестирование",
    level: "beginner",
    tags: ["Docker", "Git", "контейнер", "версионирование", "DevOps"],
    content: web9Content,
  },
  {
    id: "web10",
    title: "Инструменты тестировщика: Jira, TestRail, Postman",
    category: "Web и API тестирование",
    level: "beginner",
    tags: ["Jira", "TestRail", "Postman", "Qase", "инструменты", "трекинг"],
    content: web10Content,
  },
  {
    id: "web11",
    title: "WebSocket тестирование",
    category: "Web и API тестирование",
    level: "intermediate",
    tags: ["WebSocket", "real-time", "ws", "чат", "уведомления"],
    content: web11Content,
  },
  // ══ ТЕСТИРОВАНИЕ ВЕБ-ПРИЛОЖЕНИЙ ═══════════════════════════════════════
  {
    id: "webtest1",
    title: "Тестирование веб-форм: полный чеклист",
    category: "Тестирование веб-приложений",
    level: "beginner",
    tags: ["форма", "валидация", "input", "submit", "веб"],
    content: webtest1Content,
  },
  {
    id: "webtest2",
    title: "Кросс-браузерное и адаптивное тестирование",
    category: "Тестирование веб-приложений",
    level: "beginner",
    tags: ["кросс-браузерное", "responsive", "браузер", "мобильный", "viewport"],
    content: webtest2Content,
  },
];

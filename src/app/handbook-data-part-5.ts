import type { HandbookTopic } from "./handbook-data";
import webtest3Content from "./data/handbook/topics/webtest3.md?raw";
import webtest4Content from "./data/handbook/topics/webtest4.md?raw";
import api1Content from "./data/handbook/topics/api1.md?raw";
import api2Content from "./data/handbook/topics/api2.md?raw";
import api3Content from "./data/handbook/topics/api3.md?raw";

export const HANDBOOK_PART_5: HandbookTopic[] = [
  {
    id: "webtest3",
    title: "Web Vitals и производительность веб-приложений",
    category: "Тестирование веб-приложений",
    level: "intermediate",
    tags: ["Core Web Vitals", "Lighthouse", "LCP", "CLS", "FID", "производительность"],
    content: webtest3Content,
  },
  {
    id: "webtest4",
    title: "Cookie, LocalStorage, SessionStorage: тестирование",
    category: "Тестирование веб-приложений",
    level: "intermediate",
    tags: ["cookie", "localStorage", "sessionStorage", "хранилище", "сессия"],
    content: webtest4Content,
  },
  // ══ ТЕСТИРОВАНИЕ API ══════════════════════════════════════════════════
  {
    id: "api1",
    title: "REST API тестирование: полное руководство",
    category: "Тестирование API",
    level: "beginner",
    tags: ["REST", "API", "HTTP", "статус коды", "тестирование"],
    content: api1Content,
  },
  {
    id: "api2",
    title: "Postman: коллекции, переменные, тесты, Newman",
    category: "Тестирование API",
    level: "beginner",
    tags: ["Postman", "коллекции", "переменные", "Newman", "автоматизация"],
    content: api2Content,
  },
  {
    id: "api3",
    title: "Swagger / OpenAPI: читать и тестировать по документации",
    category: "Тестирование API",
    level: "beginner",
    tags: ["Swagger", "OpenAPI", "документация", "спецификация", "контракт"],
    content: api3Content,
  },
];

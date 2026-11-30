import type { HandbookTopic } from "./handbook-data";
import doc5Content from "./data/handbook/topics/doc5.md?raw";
import auto3Content from "./data/handbook/topics/auto3.md?raw";
import auto4Content from "./data/handbook/topics/auto4.md?raw";
import web4Content from "./data/handbook/topics/web4.md?raw";
import webNetBasicsContent from "./data/handbook/topics/web-net-basics.md?raw";
import web5Content from "./data/handbook/topics/web5.md?raw";
import web6Content from "./data/handbook/topics/web6.md?raw";
import web7Content from "./data/handbook/topics/web7.md?raw";

export const HANDBOOK_PART_3: HandbookTopic[] = [
  {
    id: "doc5",
    title: "Жизненный цикл дефекта и Severity vs Priority",
    category: "Тестовая документация",
    level: "beginner",
    tags: ["дефект", "bug", "severity", "priority", "жизненный цикл", "статусы"],
    content: doc5Content,
  },
  // ── ОСНОВЫ АВТОТЕСТИРОВАНИЯ (дополнительные) ─────────────────────────
  {
    id: "auto3",
    title: "Пирамида тестирования и стратегия автоматизации",
    category: "Основы автотестирования",
    level: "intermediate",
    tags: ["пирамида", "стратегия", "автоматизация", "E2E", "unit"],
    content: auto3Content,
  },
  {
    id: "auto4",
    title: "CI/CD и QA: автотесты в пайплайне",
    category: "Основы автотестирования",
    level: "intermediate",
    tags: ["CI/CD", "pipeline", "GitHub Actions", "Jenkins", "GitLab CI"],
    content: auto4Content,
  },
  // ── WEB И API ТЕСТИРОВАНИЕ (дополнительные) ───────────────────────────
  {
    id: "web4",
    title: "Клиент-серверная архитектура и поиск проблем",
    category: "Web и API тестирование",
    level: "beginner",
    tags: ["клиент-сервер", "архитектура", "DNS", "HTTP", "HTTPS", "трассировка"],
    content: web4Content,
  },
  {
    id: "web-net-basics",
    title: "URL, IP, DNS и MAC-адрес: основы сети для QA",
    category: "Web и сети",
    level: "beginner",
    tags: ["URL", "IP", "DNS", "MAC", "сети", "адресация"],
    content: webNetBasicsContent,
  },
  {
    id: "web5",
    title: "Аутентификация: Basic Auth, Bearer Token, OAuth 2.0, JWT",
    category: "Web и API тестирование",
    level: "intermediate",
    tags: ["аутентификация", "Authorization", "JWT", "OAuth", "Bearer", "Basic Auth"],
    content: web5Content,
  },
  {
    id: "web6",
    title: "GraphQL и gRPC: специфика тестирования",
    category: "Web и API тестирование",
    level: "intermediate",
    tags: ["GraphQL", "gRPC", "API", "тестирование API", "mutation", "query"],
    content: web6Content,
  },
  {
    id: "web7",
    title: "Базы данных для QA: SQL основы",
    category: "Web и API тестирование",
    level: "beginner",
    tags: ["SQL", "база данных", "SELECT", "JOIN", "PostgreSQL", "MySQL"],
    content: web7Content,
  },
];

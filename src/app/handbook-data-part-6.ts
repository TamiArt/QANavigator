import type { HandbookTopic } from "./handbook-data";
import api4Content from "./data/handbook/topics/api4.md?raw";
import db1Content from "./data/handbook/topics/db1.md?raw";
import db2Content from "./data/handbook/topics/db2.md?raw";
import db3Content from "./data/handbook/topics/db3.md?raw";
import bash1Content from "./data/handbook/topics/bash1.md?raw";

export const HANDBOOK_PART_6: HandbookTopic[] = [
  {
    id: "api4",
    title: "Тестирование аутентификации и авторизации в API",
    category: "Тестирование API",
    level: "intermediate",
    tags: ["авторизация", "JWT", "OAuth", "RBAC", "токен", "безопасность"],
    content: api4Content,
  },
  // ══ РАБОТА С БАЗАМИ ДАННЫХ ════════════════════════════════════════════
  {
    id: "db1",
    title: "SQL для тестировщика: от SELECT до JOIN",
    category: "Работа с базами данных",
    level: "beginner",
    tags: ["SQL", "SELECT", "JOIN", "WHERE", "AND", "OR", "приоритет операторов", "PostgreSQL", "MySQL"],
    content: db1Content,
  },
  {
    id: "db2",
    title: "NoSQL и MongoDB: основы для тестировщика",
    category: "Работа с базами данных",
    level: "intermediate",
    tags: ["NoSQL", "MongoDB", "документы", "коллекции", "JSON"],
    content: db2Content,
  },
  {
    id: "db3",
    title: "Тестовые данные и среды: подготовка и управление",
    category: "Работа с базами данных",
    level: "intermediate",
    tags: ["тестовые данные", "data management", "seed", "миграции", "среды"],
    content: db3Content,
  },
  // ══ ОСНОВЫ РАБОТЫ С BASH ══════════════════════════════════════════════
  {
    id: "bash1",
    title: "Bash для тестировщика: основные команды",
    category: "Основы работы с bash",
    level: "beginner",
    tags: ["bash", "terminal", "linux", "командная строка", "shell"],
    content: bash1Content,
  },
];

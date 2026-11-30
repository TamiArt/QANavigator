import type { HandbookTopic } from "./handbook-data";
import env1Content from "./data/handbook/topics/env1.md?raw";
import tools1Content from "./data/handbook/topics/tools1.md?raw";
import input1Content from "./data/handbook/topics/input1.md?raw";

export const HANDBOOK_PART_9: HandbookTopic[] = [
  {
    id: "env1",
    title: "Окружения: local, dev, test, staging и production",
    category: "Инструменты и DevOps",
    level: "beginner",
    tags: ["окружение", "local", "dev", "test", "stage", "production", "релиз"],
    content: env1Content,
  },
  {
    id: "tools1",
    title: "Инструменты тестировщика: карта задач и программ",
    category: "Инструменты и DevOps",
    level: "beginner",
    tags: ["инструменты", "DevTools", "Postman", "Bruno", "JMeter", "Git", "Docker", "логи"],
    content: tools1Content,
  },
  {
    id: "input1",
    title: "Поля ввода: последовательность проверок от требований до безопасности",
    category: "Web и сети",
    level: "beginner",
    tags: ["поле ввода", "форма", "валидация", "границы", "UX", "безопасность", "чек-лист"],
    content: input1Content,
  },
];

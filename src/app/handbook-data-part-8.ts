import type { HandbookTopic } from "./handbook-data";
import mob2Content from "./data/handbook/topics/mob2.md?raw";
import mob3Content from "./data/handbook/topics/mob3.md?raw";
import game1Content from "./data/handbook/topics/game1.md?raw";
import game2Content from "./data/handbook/topics/game2.md?raw";

export const HANDBOOK_PART_8: HandbookTopic[] = [
  {
    id: "mob2",
    title: "Инструменты мобильного тестирования",
    category: "Тестирование мобильных приложений",
    level: "beginner",
    tags: ["Appium", "XCUITest", "Espresso", "эмулятор", "Charles Proxy"],
    content: mob2Content,
  },
  {
    id: "mob3",
    title: "Тестирование производительности и безопасности мобильных приложений",
    category: "Тестирование мобильных приложений",
    level: "intermediate",
    tags: ["производительность", "безопасность", "аккумулятор", "память", "crashes"],
    content: mob3Content,
  },
  // ══ ТЕСТИРОВАНИЕ ИГР ══════════════════════════════════════════════════
  {
    id: "game1",
    title: "Специфика тестирования игр: обзор",
    category: "Тестирование игр",
    level: "beginner",
    tags: ["игры", "game testing", "QA", "геймплей", "баги"],
    content: game1Content,
  },
  {
    id: "game2",
    title: "Производительность и платформенное тестирование игр",
    category: "Тестирование игр",
    level: "intermediate",
    tags: ["fps", "производительность", "платформа", "console", "ПК", "мобильные игры"],
    content: game2Content,
  },
];

import type { HandbookTopic } from "./handbook-data";
import foundationFundamentalsTestingContent from "./data/handbook/foundations/fundamentals-testing.md?raw";
import foundationFundamentalsRequirementsContent from "./data/handbook/foundations/fundamentals-requirements.md?raw";
import foundationFundamentalsClassificationContent from "./data/handbook/foundations/fundamentals-classification.md?raw";
import foundationFundamentalsDevelopmentModelsContent from "./data/handbook/foundations/fundamentals-development-models.md?raw";
import foundationItGlossaryContent from "./data/handbook/foundations/it-glossary.md?raw";
import foundationLogsContent from "./data/handbook/foundations/logs.md?raw";
import curatedF6Content from "./data/handbook/overrides/f6.md?raw";
import curatedF8Content from "./data/handbook/overrides/f8.md?raw";
import curatedAuto3Content from "./data/handbook/overrides/auto3.md?raw";
import curatedGit1Content from "./data/handbook/overrides/git1.md?raw";
import curatedTools1Content from "./data/handbook/overrides/tools1.md?raw";
import curatedTt6Content from "./data/handbook/overrides/tt6.md?raw";

export const FOUNDATION_TOPICS: HandbookTopic[] = [
  {
    id: "fundamentals-testing",
    title: "Что такое тестирование ПО",
    category: "Основы тестирования",
    level: "beginner",
    tags: ["тестирование", "основы", "качество", "дефект", "ожидаемый результат"],
    content: foundationFundamentalsTestingContent,
  },
  {
    id: "fundamentals-requirements",
    title: "Требования: основа тестирования",
    category: "Основы тестирования",
    level: "beginner",
    tags: ["требования", "SRS", "functional", "non-functional", "testability", "RTM"],
    content: foundationFundamentalsRequirementsContent,
  },
  {
    id: "fundamentals-classification",
    title: "Классификация видов тестирования ПО",
    category: "Основы тестирования",
    level: "beginner",
    tags: ["виды тестирования", "functional", "non-functional", "static", "dynamic", "levels", "black box"],
    content: foundationFundamentalsClassificationContent,
  },
  {
    id: "fundamentals-development-models",
    title: "Модели разработки ПО",
    category: "Основы тестирования",
    level: "beginner",
    tags: ["SDM", "Waterfall", "V-model", "Iterative", "Incremental", "Spiral", "Agile"],
    content: foundationFundamentalsDevelopmentModelsContent,
  },
  {
    id: "it-glossary",
    title: "Словарь IT-терминов и жаргона",
    category: "IT-термины и процессы",
    level: "beginner",
    tags: ["словарь", "IT", "жаргон", "термины", "разработка", "тестирование", "DevOps", "Scrum", "безопасность", "профессии"],
    images: [],
    content: foundationItGlossaryContent,
  },
  {
    id: "fundamentals-logs",
    title: "Логи: виды, уровни и применение в QA",
    category: "Основы тестирования",
    level: "beginner",
    tags: ["логи", "logging", "log levels", "DEBUG", "ERROR", "мониторинг", "отладка", "безопасность"],
    content: foundationLogsContent,
  },
];

export const CURATED_CONTENT: Record<string, string> = {
  f6: curatedF6Content,

  f8: curatedF8Content,

  auto3: curatedAuto3Content,

  git1: curatedGit1Content,

  tools1: curatedTools1Content,

  tt6: curatedTt6Content,
};

export const MERGED_TOPIC_IDS = new Set([
  "f3",
  "f5",
  "tt1",
  "tt5",
  "tt3",
  "web2",
  "auto4",
  "git2",
  "web10",
]);

export const CURRICULUM_ORDER = [
  "fundamentals-testing",
  "fundamentals-requirements",
  "fundamentals-classification",
  "f7",
  "f1",
  "f2",
  "fundamentals-development-models",
  "fundamentals-logs",
  "f6",
  "f8",
  "f4",
  "tt2",
  "td1",
  "td2",
  "td3",
  "td4",
  "td6",
  "td5",
  "web1",
  "web4",
  "web-net-basics",
  "network-sniffer",
  "web3",
  "webtest1",
  "input1",
  "webtest2",
  "webtest4",
  "webtest3",
  "api1",
  "api2",
  "api3",
  "api4",
  "web5",
  "web6",
  "web11",
  "db1",
  "web7",
  "db2",
  "db3",
  "env1",
  "doc2",
  "doc3",
  "doc4",
  "doc1",
  "doc5",
  "auto3",
  "auto1",
  "auto2",
  "tools1",
  "web9",
  "git1",
  "bash1",
  "bash2",
  "tt6",
  "tt7",
  "tt4",
  "web8",
  "mob1",
  "mob2",
  "mob3",
  "crowdtesting",
  "game1",
  "game2",
  "it-glossary",
  "qa-estimation",
];
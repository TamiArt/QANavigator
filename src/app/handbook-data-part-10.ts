import type { HandbookTopic } from "./handbook-data";
import qaEstimationContent from "./data/handbook/topics/qa-estimation.md?raw";

export const HANDBOOK_PART_10: HandbookTopic[] = [
  {
    id: "qa-estimation",
    title: "Оценка трудозатрат (эстимация) в тестировании",
    category: "Основы тестирования",
    level: "intermediate",
    tags: ["QA", "эстимация", "оценка трудозатрат", "PERT", "WBS", "SDLC", "STLC", "Story Points"],
    content: qaEstimationContent,
  },
];

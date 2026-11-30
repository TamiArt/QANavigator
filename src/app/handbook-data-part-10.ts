import type { HandbookTopic } from "./handbook-data";
import qaEstimationContent from "./data/handbook/topics/qa-estimation.md?raw";
import networkSnifferContent from "./data/handbook/topics/network-sniffer.md?raw";

export const HANDBOOK_PART_10: HandbookTopic[] = [
  {
    id: "network-sniffer",
    title: "Сниффер: перехват и анализ сетевого трафика",
    category: "Web и сети",
    level: "beginner",
    tags: ["сниффер", "sniffer", "Wireshark", "Fiddler", "Charles Proxy", "tcpdump", "Network", "сетевой трафик"],
    content: networkSnifferContent,
  },
  {
    id: "qa-estimation",
    title: "Оценка трудозатрат (эстимация) в тестировании",
    category: "Основы тестирования",
    level: "intermediate",
    tags: ["QA", "эстимация", "оценка трудозатрат", "PERT", "WBS", "SDLC", "STLC", "Story Points"],
    content: qaEstimationContent,
  },
];

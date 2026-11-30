import type { HandbookTopic } from "./handbook-data";
import bash2Content from "./data/handbook/topics/bash2.md?raw";
import git1Content from "./data/handbook/topics/git1.md?raw";
import git2Content from "./data/handbook/topics/git2.md?raw";
import mob1Content from "./data/handbook/topics/mob1.md?raw";

export const HANDBOOK_PART_7: HandbookTopic[] = [
  {
    id: "bash2",
    title: "Bash-скрипты для автоматизации QA-задач",
    category: "Основы работы с bash",
    level: "intermediate",
    tags: ["bash", "скрипт", "автоматизация", "CI", "логи"],
    content: bash2Content,
  },
  // ══ ОСНОВЫ РАБОТЫ С GIT ═══════════════════════════════════════════════
  {
    id: "git1",
    title: "Git для тестировщика: базовые команды",
    category: "Основы работы с git",
    level: "beginner",
    tags: ["git", "версионирование", "commit", "branch", "clone"],
    content: git1Content,
  },
  {
    id: "git2",
    title: "Git: ветвление, слияние, Pull Request и Git Flow",
    category: "Основы работы с git",
    level: "intermediate",
    tags: ["git flow", "merge", "rebase", "pull request", "code review"],
    content: git2Content,
  },
  // ══ ТЕСТИРОВАНИЕ МОБИЛЬНЫХ ПРИЛОЖЕНИЙ ════════════════════════════════
  {
    id: "mob1",
    title: "Виды мобильных приложений и стратегия тестирования",
    category: "Тестирование мобильных приложений",
    level: "beginner",
    tags: ["мобильное", "native", "hybrid", "PWA", "iOS", "Android"],
    content: mob1Content,
  },
];

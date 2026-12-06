import { Gauge, Activity, Network, Timer, ShieldCheck, Bot, BrainCircuit, Workflow, Code2, Terminal, GitPullRequest, FileText, Plug, LockKeyhole, ClipboardList } from "lucide-react";
import type { LessonVisual } from "./handbook-learning-visual-types";

const V = (
  kind: LessonVisual["kind"],
  labels: string[],
  icon: LessonVisual["icon"],
  accent: LessonVisual["accent"],
  cards: LessonVisual["cards"],
  callout?: string,
): LessonVisual => ({ kind, labels, icon, accent, cards, callout });

export const MODULE_11_LESSON_VISUALS: Partial<Record<string, LessonVisual>> = {
  "m11-01": V("flow", ["Цель", "Нагрузка", "Метрики", "Вывод"], Gauge, "blue", [
    { title: "Цель", text: "Проверить скорость, стабильность и масштабируемость системы." },
    { title: "Нагрузка", text: "Реалистичный сценарий с известным профилем пользователей и запросов." },
    { title: "Результат", text: "Метрики, бизнес-корректность и подтверждённые ограничения." },
  ], "Нагрузка без критериев и измерений — не тест, а эксперимент без вывода."),
  "m11-02": V("compare", ["Load", "Stress", "Spike", "Soak", "Capacity"], Activity, "lavender", [
    { title: "Load", text: "Ожидаемая рабочая нагрузка." },
    { title: "Stress / Spike", text: "Пределы системы и реакция на резкий пик." },
    { title: "Soak / Capacity", text: "Длительная стабильность и устойчивая ёмкость." },
  ]),
  "m11-03": V("layers", ["Latency", "p95 / p99", "RPS", "Errors", "SLO"], Activity, "mint", [
    { title: "Скорость", text: "p50, p90, p95 и p99 показывают распределение времени ответа." },
    { title: "Пропускная способность", text: "RPS и throughput показывают объём обработки." },
    { title: "Надёжность", text: "Error rate и SLO задают границы приемлемого поведения." },
  ], "Среднее время может скрыть медленный хвост запросов."),
  "m11-04": V("flow", ["Цель", "Сценарий", "Данные", "Окружение", "Разрешение"], ClipboardList, "blue", [
    { title: "Сценарий", text: "Реальные пользовательские потоки и распределение действий." },
    { title: "Подготовка", text: "Достаточные тестовые данные и окружение, близкое к целевому." },
    { title: "Безопасность", text: "Разрешение, лимиты, стоп-критерии и ответственный." },
  ]),
  "m11-05": V("compare", ["k6", "JMeter", "CLI", "GUI", "CI"], Terminal, "lavender", [
    { title: "k6", text: "Кодовые сценарии, JavaScript, API и CI." },
    { title: "JMeter", text: "GUI Test Plan и широкий набор компонентов." },
    { title: "Выбор", text: "Протокол, масштаб генераторов, отчётность и стек команды." },
  ]),
  "m11-06": V("timeline", ["Smoke", "Ramp-up", "Steady", "Ramp-down", "Review"], Timer, "mint", [
    { title: "До старта", text: "Проверить адрес, данные, сценарий и метрики на малой нагрузке." },
    { title: "Во время", text: "Контролировать нагрузку, latency, ошибки и ресурсы." },
    { title: "Остановка", text: "Соблюдать стоп-критерии и фиксировать отклонения." },
  ]),
  "m11-07": V("network", ["API", "Service", "Database", "Queue", "Trace"], Network, "blue", [
    { title: "Симптом", text: "Рост p95, таймауты, ошибки или падение throughput." },
    { title: "Наблюдаемость", text: "Метрики, логи и distributed traces по traceId." },
    { title: "Причина", text: "Подтверждённое узкое место, а не предположение по одному графику." },
  ]),
  "m11-09": V("layers", ["LCP", "INP", "CLS", "RUM", "Lab"], Gauge, "mint", [
    { title: "Core Web Vitals", text: "LCP, INP и CLS оценивают загрузку, отзывчивость и визуальную стабильность." },
    { title: "Измерения", text: "Synthetic воспроизводит сценарий; RUM показывает опыт реальных пользователей." },
    { title: "QA", text: "Проверяй mobile/desktop, сеть, cache и регрессии после релиза." },
  ]),
  "m11-10": V("flow", ["Pipeline", "Smoke", "Baseline", "Threshold", "Report"], Workflow, "blue", [
    { title: "CI/CD", text: "Короткие performance gates и регулярные baseline-прогоны." },
    { title: "Cloud-native", text: "Autoscaling, container limits, cold starts, queues и rate limits." },
    { title: "Валидность", text: "Проверяй генераторы, окружение, параллельные прогоны и стоимость." },
  ]),
  "m11-08": V("checklist", ["Setup", "Profile", "Metrics", "Findings", "Report"], FileText, "lavender", [
    { title: "Воспроизводимость", text: "Сохранить конфигурацию, версии, данные и сценарий." },
    { title: "Доказательства", text: "Графики, сырые результаты, логи и trace IDs." },
    { title: "Вывод", text: "Pass/fail по согласованным критериям и ограничениям." },
  ]),
};

export const MODULE_12_LESSON_VISUALS: Partial<Record<string, LessonVisual>> = {
  "m12-01": V("compare", ["IDE / Git", "Framework", "Cloud", "Specialized"], Bot, "lavender", [
    { title: "IDE и репозиторий", text: "Агент создаёт обычные тесты в вашем Git-проекте." },
    { title: "Фреймворки", text: "Playwright и Cypress добавляют AI-возможности в знакомый стек." },
    { title: "Платформы и спецагенты", text: "Облачные платформы, визуальные и API-проверки решают узкие задачи." },
  ]),
  "m12-02": V("layers", ["Explorer", "Editor", "Terminal", "Debug", "Git"], Code2, "blue", [
    { title: "IDE", text: "Код, структура проекта, отладка и интеграции." },
    { title: "Терминал", text: "Запуск тестов и диагностических команд." },
    { title: "Git", text: "Контроль ветки, diff и незакоммиченных изменений." },
  ]),
  "m12-03": V("flow", ["Codespaces", "Hermes Agent", "Local model", "AGENTS.md", "Review"], ClipboardList, "mint", [
    { title: "Среда", text: "Открой репозиторий в Codespaces или локальном WSL2 и создай feature-ветку." },
    { title: "Агент", text: "Hermes может работать с локальной моделью без API-ключа и оплаты провайдеру." },
    { title: "Контроль", text: "AGENTS.md, подтверждение команд, diff review и независимый CI." },
  ]),
  "m12-04": V("flow", ["Requirement", "Cases", "Code", "Run", "Review"], Workflow, "blue", [
    { title: "Тест-дизайн", text: "Позитивные, негативные и граничные сценарии." },
    { title: "Реализация", text: "Существующие fixtures, assertions и изоляция данных." },
    { title: "Проверка", text: "Повторяемость, отрицательный эксперимент и cleanup." },
  ]),
  "m12-05": V("layers", ["Runner", "Fixtures", "Pages", "Assertions", "Reporter"], Code2, "lavender", [
    { title: "Структура", text: "Runner, fixtures, page objects, helpers и тестовые данные." },
    { title: "Playwright", text: "Browser contexts, auto-waiting, API, trace и HTML report." },
    { title: "Поддержка", text: "Устойчивые селекторы и независимые тесты." },
  ]),
  "m12-06": V("flow", ["GitHub Actions", "Workflow", "Runner", "Tests", "Artifacts"], Workflow, "mint", [
    { title: "GitHub Actions", text: "Workflow в .github/workflows запускается по push, pull request или вручную." },
    { title: "Jenkins", text: "Альтернативный CI-сервер с pipeline на controller и agent." },
    { title: "QA", text: "Тесты хранятся в Git, отчёты — в artifacts, результат проверяется по commit." },
  ]),
  "m12-07": V("layers", ["JUnit XML", "Allure", "HTML", "Trace", "Artifacts"], FileText, "blue", [
    { title: "Результаты", text: "Статусы, длительность, ошибки и история." },
    { title: "Диагностика", text: "Шаги, screenshots, trace, network и логи." },
    { title: "Отчёт", text: "Commit, окружение, причины падений и открытые риски." },
  ]),
  "m12-08": V("cycle", ["Plan", "Tools", "Guardrails", "Verify", "Feedback"], ShieldCheck, "lavender", [
    { title: "Harness", text: "Инструкции, контекст, инструменты и разрешения агента." },
    { title: "Guardrails", text: "Ограничения опасных действий и минимальные права." },
    { title: "Verification", text: "Независимые тесты, diff review и журнал действий." },
  ]),
  "m12-09": V("network", ["Host", "Client", "MCP Server", "Tools", "Resources"], Plug, "mint", [
    { title: "Протокол", text: "Стандартизированный доступ AI-клиента к инструментам и ресурсам." },
    { title: "Интеграции", text: "GitHub, браузер, документация, CI и тестовая БД." },
    { title: "Безопасность", text: "Проверка источника сервера, scopes и каждого действия." },
  ]),
  "m12-10": V("flow", ["Docs", "Chunks", "Retrieval", "Context", "Answer"], BrainCircuit, "blue", [
    { title: "RAG", text: "Находит релевантные фрагменты знаний и добавляет их в контекст модели." },
    { title: "Память", text: "Хранит рабочий контекст, решения и факты проекта." },
    { title: "Контроль", text: "Актуальность, источники, изоляция данных и prompt injection." },
  ]),
  "m12-11": V("checklist", ["Task", "Permissions", "Diff", "Tests", "Report"], LockKeyhole, "lavender", [
    { title: "Безопасность", text: "Секреты, персональные данные и доступы под контролем." },
    { title: "Проверка", text: "Diff и независимые тесты подтверждают работу." },
    { title: "Ответственность", text: "QA принимает решение, агент предоставляет помощь." },
  ]),
};

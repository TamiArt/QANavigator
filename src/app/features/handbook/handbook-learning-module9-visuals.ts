import { ClipboardCheck, Database, FileText, GitBranch, Network, Search, ShieldCheck, Workflow } from "lucide-react";
import type { LessonVisual } from "./handbook-learning-visual-types";

const V = (
  kind: LessonVisual["kind"],
  labels: string[],
  icon: LessonVisual["icon"],
  accent: LessonVisual["accent"],
  cards: LessonVisual["cards"],
  callout?: string,
): LessonVisual => ({ kind, labels, icon, accent, cards, callout });

export const MODULE_9_LESSON_VISUALS: Partial<Record<string, LessonVisual>> = {
  "m9-01": V("flow", ["Frontend", "Reverse proxy", "Payment", "Antifraud", "Accounts", "Kafka"], Network, "blue", [
    { title: "Синхронный этап", text: "Запрос проходит проверку и списание до ответа клиенту." },
    { title: "Асинхронный этап", text: "Событие передаётся consumer, который выполняет последующую обработку." },
    { title: "Проверка QA", text: "HTTP-ответ не подтверждает завершение всей распределённой операции." },
  ], "Проверяй цепочку целиком, включая асинхронные последствия."),
  "m9-02": V("layers", ["Сервис", "stdout", "fluent-bit", "Elasticsearch", "Kibana"], FileText, "lavender", [
    { title: "Уровни", text: "OFF → FATAL → ERROR → WARN → INFO → DEBUG → TRACE → ALL." },
    { title: "Структура", text: "JSON-поля: время, сервис, окружение, статус и traceId." },
    { title: "Диагностика", text: "Централизованный сбор объединяет источники; проверь порог, доставку и индекс." },
  ], "Лог — свидетельство этапа, а не самостоятельное доказательство дефекта."),
  "m9-03": V("flow", ["Время", "Окружение", "KQL", "GlitchTip", "traceId"], Search, "mint", [
    { title: "Discover", text: "Search bar, Time picker, Available fields, Histogram и Document table для поиска документов Elasticsearch." },
    { title: "GlitchTip", text: "Error tracking: issue groups, stack trace, breadcrumbs, release и environment помогают расследовать исключения приложений." },
    { title: "Корреляция", text: "Сопоставляй время, release, environment, request_id и trace_id в GlitchTip и Kibana, если приложение передаёт общие идентификаторы." },
    { title: "Контекст", text: "Сравни событие с запросом, тестовыми данными и ожидаемым результатом; маскируй секреты и персональные данные." },
  ], "GlitchTip группирует ошибки приложений, Kibana помогает искать централизованные логи Elasticsearch."),
  "m9-04": V("network", ["Cluster", "Brokers", "Topics", "Partitions", "Replicas", "Messages / Offsets"], Network, "blue", [
    { title: "Иерархия", text: "Cluster состоит из brokers; внутри кластера размещаются topics; каждый topic разделён на partitions." },
    { title: "Распределение", text: "Partition — отдельный журнал; replicas — копии этой partition на других brokers. У каждой partition свой leader." },
    { title: "Путь события", text: "Producer отправляет key + payload в topic; partitioner выбирает partition; сообщение получает offset." },
    { title: "Чтение", text: "Consumer group получает partitions; разные groups читают один topic независимо." },
  ], "Cluster → Brokers → Topics → Partitions → Messages. Replicas копируют partitions, а не создают новые topics.");
    { title: "Producer", text: "Публикует событие в топик." },
    { title: "Topic / Partition", text: "Топик содержит партиции; у каждой свои копии, Leader и Followers." },
    { title: "Consumer", text: "Читает события; offset хранит позицию чтения." },
  ], "Чтение сообщения не удаляет его из топика."),
  "m9-05": V("compare", ["acks=0", "acks=1", "acks=all", "Retry", "Idempotency"], ShieldCheck, "orange", [
    { title: "Подтверждения", text: "Разные acks задают уровень подтверждения записи producer." },
    { title: "Повторная доставка", text: "Падение до commit offset может привести к повторной доставке и дублям." },
    { title: "Защита от дублей", text: "Идемпотентный обработчик не создаёт повторный бизнес-эффект." },
  ], "Проверяй не только доставку, но и результат повторной обработки."),
  "m9-06": V("cycle", ["Checkout", "Lint", "Test", "Build", "Deploy", "Approval"], GitBranch, "lavender", [
    { title: "CI", text: "Автоматическая проверка изменений: lint, тесты и сборка." },
    { title: "CD", text: "Доставка проверенного артефакта на окружение." },
    { title: "QA", text: "Сверяет build, версию, окружение и результат после deploy." },
  ], "Rollback кода не отменяет автоматически миграции базы данных."),
  "m9-07": V("network", ["Frontend", "Auth", "Payments", "Accounts", "Antifraud", "Notifications"], Database, "blue", [
    { title: "Сервисы", text: "Каждый сервис отвечает за отдельную бизнес-область и контракт." },
    { title: "Хранилища", text: "PostgreSQL, MySQL и MongoDB используются для разных типов данных." },
    { title: "Swagger / OpenAPI", text: "Контракт помогает проверить методы, схемы, параметры и коды ответов." },
  ], "Сначала определи владельца функции и её API-контракт."),
  "m9-08": V("flow", ["Запрос", "Проверка карты", "Antifraud", "Списание", "Kafka"], ShieldCheck, "pink", [
    { title: "Платёж", text: "Проверь статус, проводки, событие и уведомление." },
    { title: "P2P", text: "Проверь получателя, лимит, атомарность и отсутствие повторного списания." },
    { title: "Антифрод", text: "Проверь правила, пороги, аудит и согласованную политику отказа." },
  ], "Сверяй HTTP-код, бизнес-статус и реальные изменения данных."),
  "m9-09": V("timeline", ["Воспроизвести", "API", "Kibana", "Kafka", "БД", "Версия"], ClipboardCheck, "mint", [
    { title: "Найти разрыв", text: "Ищи первый отсутствующий или некорректный этап цепочки." },
    { title: "Собрать evidence", text: "Сохрани безопасные request/response, traceId, логи и состояние данных." },
    { title: "Оформить результат", text: "Тест-кейс описывает проверку; баг-репорт фиксирует отклонение от ожиданий." },
  ], "Не назначай виноватый сервис без подтверждающих данных."),
  "m9-10": V("network", ["Источники", "Metrics", "Logs", "Traces", "Dashboards", "Alerts"], Network, "mint", [
    { title: "Prometheus собирает метрики", text: "Prometheus опрашивает targets и exporters по scrape interval, хранит samples в TSDB и отвечает на PromQL-запросы." },
    { title: "Grafana визуализирует", text: "Grafana подключается к Prometheus как datasource, выполняет запросы и показывает метрики на dashboards и в Explore." },
    { title: "Другие источники", text: "Loki, Tempo, Elasticsearch и другие системы предоставляют Grafana логи, traces и дополнительные данные." },
    { title: "Исследование", text: "Explore, PromQL и LogQL помогают найти аномалию и связать её с конкретным временем." },
    { title: "QA-практика", text: "Сопоставляй latency, RPS, ошибки, ресурсы, CI-результаты, логи и trace ID." },
    { title: "Оповещения", text: "Alert rules, contact points и policies сообщают о нарушении согласованных порогов." },
  ], "Grafana визуализирует данные источников; график указывает направление расследования, но не доказывает первопричину."),
  "m9-11": V("flow", ["Start Event", "BPMN", "DMN Gateway", "Service Task", "Worker", "User Task", "Incident"], Workflow, "blue", [
    { title: "Модель процесса", text: "BPMN описывает шаги и переходы; DMN задаёт проверяемые бизнес-решения." },
    { title: "Исполнение", text: "Движок ведёт process instance, передаёт задания workers и ожидает события или пользовательские действия." },
    { title: "Сбои и повторы", text: "Проверяй retries, incidents, идемпотентность и восстановление после ошибки внешнего сервиса." },
    { title: "Сквозной контроль", text: "Сверяй маршрут процесса, переменные, API, БД, права и конечный бизнес-результат." },
  ], "HTTP 200 одного шага не доказывает успешное завершение всего процесса."),
};

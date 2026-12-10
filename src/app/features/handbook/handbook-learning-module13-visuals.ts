import { Database, GitBranch, ListChecks, Search, ShieldCheck, LockKeyhole, Gauge, Workflow, Server, ArrowLeftRight, FileSearch } from "lucide-react";
import type { LessonVisual } from "./handbook-learning-visual-types";

const V = (
  kind: LessonVisual["kind"],
  labels: string[],
  icon: LessonVisual["icon"],
  accent: LessonVisual["accent"],
  cards: LessonVisual["cards"],
  callout?: string,
): LessonVisual => ({ kind, labels, icon, accent, cards, callout });

export const MODULE_13_LESSON_VISUALS: Partial<Record<string, LessonVisual>> = {
  "m13-01": V("flow", ["Действие", "Network", "Trace ID", "Логи", "Доказательства"], Search, "blue", [
    { title: "Начни с браузера", text: "DevTools Console и Network показывают ошибки клиента и отправленные HTTP-запросы." },
    { title: "Найди запись", text: "Kibana, Grafana Loki или Sentry — в зависимости от стека проекта." },
    { title: "Свяжи события", text: "Сопоставь время, окружение, requestId и traceId между сервисами." },
  ], "Первый урок не повторяет основы Backend: он учит находить и читать логи."),
  "m13-02": V("flow", ["Контракт", "Logs", "Metrics", "Traces", "Root cause"], FileSearch, "blue", [
    { title: "Собери контекст", text: "Требование, окружение, сервисы, данные и ожидаемый результат." },
    { title: "Сопоставь сигналы", text: "Логи объясняют событие, метрики показывают масштаб, traces — путь запроса." },
    { title: "Найди расхождение", text: "Определи первый этап, где факт перестал совпадать с ожиданием." },
  ], "Симптом — не то же самое, что первопричина."),
  "m13-03": V("layers", ["Schema", "Constraints", "Indexes", "Migration"], Database, "lavender", [
    { title: "Структура", text: "Таблицы, типы, ключи и связи." },
    { title: "Целостность", text: "PK, FK, UNIQUE, NOT NULL, CHECK и DEFAULT." },
    { title: "Изменение", text: "Сохрани данные и совместимость при переходе схемы." },
  ], "Проверь не только миграцию, но и данные до и после неё."),
  "m13-04": V("compare", ["EXISTS", "JOIN", "Duplicates", "ROW_NUMBER"], ListChecks, "mint", [
    { title: "Наличие связи", text: "EXISTS / NOT EXISTS проверяет, есть ли связанная запись." },
    { title: "Сопоставление", text: "JOIN объединяет строки и может размножить результат." },
    { title: "Ранжирование", text: "Оконные функции находят последнюю/первую запись без схлопывания строк." },
  ], "SQL должен отвечать на конкретную гипотезу расследования."),
  "m13-05": V("flow", ["Parallel requests", "Race", "Locking", "Idempotency"], GitBranch, "orange", [
    { title: "Конфликт", text: "Одновременные запросы конкурируют за один ресурс." },
    { title: "Защита", text: "Транзакции, блокировки, версии и уникальные ограничения." },
    { title: "Инвариант", text: "Проверь общее конечное состояние всех запросов." },
  ], "Два успешных ответа могут вместе нарушить бизнес-правило."),
  "m13-06": V("layers", ["Identity", "Role", "Resource", "Permission"], LockKeyhole, "orange", [
    { title: "Кто?", text: "Authentication подтверждает личность." },
    { title: "Что можно?", text: "Authorization проверяет право на действие и объект." },
    { title: "Проверь API", text: "Скрытая кнопка в UI не заменяет серверную проверку доступа." },
  ], "Проверяй доступ к конкретному ресурсу, а не только наличие токена."),
  "m13-07": V("compare", ["Cache", "TTL", "Invalidation", "Pagination"], Gauge, "mint", [
    { title: "Кэш", text: "Копия данных ускоряет чтение, но может устареть." },
    { title: "Пагинация", text: "Offset или cursor делит большой список на страницы." },
    { title: "Риск", text: "Проверяй устаревшие данные, пропуски и повторяющиеся записи." },
  ], "Изменение данных между страницами может изменить состав выдачи."),
  "m13-08": V("flow", ["Timeout", "Retry", "Circuit breaker", "Fallback"], Server, "blue", [
    { title: "Ограничь ожидание", text: "Timeout не позволяет запросу бесконечно ждать зависимый сервис." },
    { title: "Повторяй безопасно", text: "Backoff, jitter и идемпотентность уменьшают риск повторных операций." },
    { title: "Изолируй сбой", text: "Circuit breaker и bulkhead защищают остальную систему." },
  ], "Устойчивость включает контролируемое восстановление."),
  "m13-09": V("flow", ["Local transaction", "Outbox", "Event", "Compensation"], Workflow, "lavender", [
    { title: "Saga", text: "Несколько локальных транзакций связываются шагами и компенсациями." },
    { title: "Outbox", text: "Бизнес-изменение и запись события фиксируются одной локальной транзакцией." },
    { title: "Inbox", text: "Дедупликация защищает от повторной обработки сообщения." },
  ], "Распределённая операция может завершиться частично — проверяй компенсацию."),
  "m13-10": V("flow", ["Symptom", "Network", "Trace", "Database", "Root cause"], ArrowLeftRight, "blue", [
    { title: "Собери факты", text: "Запрос, идентификаторы, окружение и время." },
    { title: "Проследи путь", text: "Gateway, сервисы, брокер, БД и кэш." },
    { title: "Подтверди причину", text: "Найди первое расхождение с ожидаемым поведением." },
  ], "Баг-репорт должен содержать доказательства, а не догадки."),
  "m13-11": V("checklist", ["Requirements", "API", "Logs", "Kafka", "SQL", "Evidence"], ShieldCheck, "blue", [
    { title: "Уточни инварианты", text: "Определи, что должно быть истинно для заказа, резерва и платежа." },
    { title: "Проверь отказные сценарии", text: "Повторы, параллельность, задержки, дубликаты и недоступность сервиса." },
    { title: "Обоснуй вывод", text: "Свяжи API, логи, события, БД и итог для пользователя." },
  ], "Middle QA объясняет, что проверить, где искать и чем доказать результат."),
};

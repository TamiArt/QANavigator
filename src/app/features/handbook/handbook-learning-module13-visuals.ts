import { Database, GitBranch, ListChecks, Search, ShieldCheck } from "lucide-react";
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
  "m13-01": V("flow", ["Требование", "Сервисы", "Поток", "Риски", "Доказательства"], Search, "blue", [
    { title: "Уточни результат", text: "Определи бизнес-результат и критерий успешного завершения." },
    { title: "Восстанови поток", text: "Раздели синхронные шаги и фоновые события." },
    { title: "Проверь сбои", text: "Повторы, таймауты, параллельность и частичное выполнение." },
  ], "Сначала ход мысли и бизнес-инварианты, затем список тестов."),
  "m13-02": V("layers", ["DDL", "Constraints", "Indexes", "Migration"], Database, "lavender", [
    { title: "Структура", text: "DDL меняет таблицы, столбцы, типы и ограничения." },
    { title: "Целостность", text: "PK, FK, UNIQUE, NOT NULL, CHECK и DEFAULT защищают данные." },
    { title: "Изменение схемы", text: "Проверь миграцию на существующих данных и совместимость версий." },
  ], "Миграция должна сохранять данные, а не только успешно завершаться."),
  "m13-03": V("compare", ["EXISTS", "NOT EXISTS", "OVER", "PARTITION BY", "ROW_NUMBER"], ListChecks, "mint", [
    { title: "Подзапрос", text: "EXISTS проверяет наличие связанных строк; NOT EXISTS — их отсутствие." },
    { title: "Оконная функция", text: "Считает по группе строк, не схлопывая их в одну строку." },
    { title: "Проверка", text: "Учитывай дубликаты, NULL и одинаковые значения сортировки." },
  ], "Объясни, почему запрос вернёт именно нужные сущности."),
  "m13-04": V("flow", ["Параллельные запросы", "Конфликт", "Защита", "Инвариант"], GitBranch, "orange", [
    { title: "Гонка", text: "Результат зависит от порядка одновременных операций." },
    { title: "Механизмы", text: "Транзакции, изоляция, блокировки и optimistic concurrency." },
    { title: "Проверка QA", text: "Сравни конечное состояние с бизнес-инвариантами." },
  ], "Проверяй совместный результат запросов, а не только каждый ответ отдельно."),
  "m13-05": V("checklist", ["Requirements", "Test cases", "SQL", "Concurrency", "Evidence"], ShieldCheck, "blue", [
    { title: "Постановка", text: "Задай вопросы и обозначь неоднозначности." },
    { title: "Покрытие", text: "Позитивный поток, повтор, отказ сервиса и конкурентная операция." },
    { title: "Доказательства", text: "API, БД, события и логи подтверждают ожидаемый результат." },
  ], "Сильный ответ Middle QA объясняет не только что проверить, но и как доказать результат."),
};

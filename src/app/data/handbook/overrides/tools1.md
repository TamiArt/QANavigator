## Как выбирать инструмент

Инструмент выбирают под задачу, протокол, стек команды и требования к хранению данных. Ни одна программа не заменяет понимание ожидаемого результата. Для старта достаточно бесплатных встроенных или open-source решений; платный облачный сервис не является обязательным.

| Задача | Инструменты | Для чего применяются |
| Требования и заметки | Markdown, LibreOffice, draw.io | Ревью требований, чек-листы, схемы состояний и процессов |
| Задачи и дефекты | GitLab Issues, GitHub Issues, Redmine | Баг-репорты, приоритеты, связи с требованиями и контроль статусов |
| Тест-кейсы | Kiwi TCMS, TestLink, Allure TestOps alternatives via reports | Наборы кейсов, прогоны, история результатов; простой проект может хранить versioned Markdown |
| Web-интерфейс | Chrome / Firefox DevTools | DOM и CSS, Console, Network, Storage, производительность, responsive-режим |
| Сверка дизайна | Figma inspect, PixelPerfect extensions, ImageMagick | Размеры, цвета, шрифты и визуальное сравнение скриншотов |
| REST / GraphQL API | Bruno, Insomnia, Postman desktop, curl | Запросы, заголовки, авторизация, переменные окружений и проверки ответов |
| SOAP | SoapUI Open Source | Импорт WSDL, XML-запросы, схемы и SOAP Fault |
| Перехват трафика | mitmproxy, Fiddler Classic, Charles alternative tools | Просмотр и модификация HTTP(S)-трафика; только на разрешённых стендах |
| Базы данных | DBeaver Community, pgAdmin, MySQL Workbench, sqlite3 | SQL-проверки данных, схем, ограничений и транзакций |
| Логи и метрики | OpenSearch Dashboards, Kibana, Grafana, Sentry self-hosted | Поиск ошибки по времени, request / trace ID, построение графиков и алертов |
| Очереди сообщений | Kafka UI, Redpanda Console, RabbitMQ Management | Топики и очереди, сообщения, consumer lag, повторная доставка и DLQ |
| Командная строка | Bash / PowerShell, ssh, jq | Файлы, процессы, HTTP-запросы, фильтрация JSON и чтение серверных логов |
| Версии и review | Git, GitLab / GitHub | Ветки, diff, история изменения тестов и участие в code review |
| Контейнеры | Docker, Docker Compose, Podman | Воспроизводимая локальная среда, зависимости и просмотр логов контейнеров |
| CI/CD | GitLab CI, GitHub Actions, Jenkins | Сборка, автоматические проверки, отчёты и продвижение артефакта |
| UI-автоматизация | Playwright, Selenium, Cypress | Повторяемые браузерные сценарии и регрессия |
| API-автоматизация | pytest + requests, REST Assured, Playwright API | Контрактные и функциональные проверки без UI |
| Нагрузка | k6, JMeter, Gatling | Время ответа, throughput, ошибки и устойчивость под моделью нагрузки |
| Mobile | Android Studio / ADB, Xcode, Appium, Espresso, XCUITest | Эмуляторы, логи, установка сборок и автоматизация Android / iOS |
| Доступность | axe-core, Lighthouse, NVDA, VoiceOver | Семантика, клавиатура, контраст и работа со скринридером |
| Безопасность | OWASP ZAP, dependency scanners, linters | Разрешённое динамическое сканирование, зависимости и статический анализ |

### Рабочая связка при дефекте

1. Зафиксировать сборку, окружение, тестовые данные и точное время.
2. Воспроизвести проблему и сохранить скриншот или короткую запись.
3. В DevTools проверить Console, Network, payload, ответ и status code.
4. По correlation ID найти связанные серверные логи и при необходимости проверить запись в БД или сообщение в очереди.
5. Создать воспроизводимый баг-репорт, приложив только нужные артефакты без токенов и персональных данных.

> Инструменты перехвата, нагрузки и безопасности применяют только с разрешения владельца системы и в согласованном окружении.

---

## Экосистема инструментов QA

### Трекинг задач и дефектов

#### Jira (Atlassian)
Стандарт для управления проектами и баг-трекинга.
- **Issue types:** Bug, Story, Task, Epic, Subtask
- **Workflow:** Backlog → To Do → In Progress → Review → Done
- **JQL (Jira Query Language):**
```jql
project = MYAPP AND issuetype = Bug AND status != Closed ORDER BY priority ASC
assignee = currentUser() AND status = "In Progress"
created >= -7d AND issuetype = Bug AND priority in (Blocker, Critical)
```
- **Полезные функции:** метки (labels), связи задач (blocks/is blocked by), поиск дубликатов

#### YouTrack, Linear, GitLab Issues
Альтернативы Jira. Принципы те же: создать задачу, описать, назначить, отследить.

### Управление тест-кейсами

#### TestRail
Классический инструмент для ведения тест-кейсов.
- **Test Suite** → Test Section → Test Case
- **Test Run** — запуск набора тестов с фиксацией результатов (Passed/Failed/Blocked/Skipped)
- Интеграция с Jira: тест-кейс → дефект

#### Qase.io
Современная альтернатива TestRail, удобный UX.
- Встроенные дефекты и интеграции (Jira, GitHub)
- Репортинг: можно видеть прогресс по релизу

#### TestIT
Российская платформа управления тестированием. Популярна в enterprise-проектах РФ.

### API-тестирование

#### Postman
Де-факто стандарт для ручного и полуавтоматического API-тестирования.

**Ключевые возможности:**
```javascript
// Pre-request Script — подготовка
pm.environment.set("timestamp", Date.now());

// Tests — проверки после запроса
pm.test("Status 200", () => pm.response.to.have.status(200));
pm.test("Has user id", () => {
  const body = pm.response.json();
  pm.expect(body.id).to.be.a('number');
});

// Сохранить токен из ответа
const token = pm.response.json().access_token;
pm.environment.set("auth_token", token);
```

**Collections** — группируют запросы по модулям. **Environments** — переменные (url, token) для разных сред (dev/stage/prod).

**Newman** — запуск коллекций Postman из CLI:
```bash
newman run collection.json -e staging.json --reporters html
```

#### Bruno / Insomnia
Open source альтернативы Postman (без обязательной авторизации).

### Мониторинг и логи

#### Kibana / ELK Stack
- **Elasticsearch** — хранение и поиск логов
- **Logstash** — сбор и обработка логов
- **Kibana** — визуализация и поиск

**Для QA:** при воспроизведении бага смотреть логи в Kibana:
```
поиск: request_id:"abc-123-xyz" AND level:ERROR
временной фильтр: "Last 15 minutes"
```

#### Sentry
Автоматический трекинг ошибок в продакшене. QA проверяет, что ошибки не исчезают из Sentry после фикса.

### Документация и проектирование

| Инструмент | Назначение |
| Confluence | Вики-документация (требования, процессы) |
| Notion | Гибкая база знаний команды |
| Miro | Диаграммы, mindmaps, визуализация тест-стратегии |
| Figma | Прототипы UI (QA сверяет реализацию с макетами) |
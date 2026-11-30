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

### Управление тестированием

**[Test IT](https://testit.software/)** — система управления тестированием (TMS): библиотека тест-кейсов, тест-планы, прогоны и отчётность. Возможности импорта/экспорта и интеграции зависят от редакции и настроек сервиса.

### API-тестирование

#### [Postman](https://www.postman.com/)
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

**Newman** — запуск коллекций [Postman](https://www.postman.com/) из CLI:
```bash
newman run collection.json -e staging.json --reporters html
```

#### Bruno / Insomnia
Open source альтернативы [Postman](https://www.postman.com/) (без обязательной авторизации).

### Мониторинг и логи

#### [Kibana](https://www.elastic.co/kibana) / ELK Stack
- **[Elasticsearch](https://www.elastic.co/elasticsearch)** — хранение и поиск логов
- **Logstash** — сбор и обработка логов
- **[Kibana](https://www.elastic.co/kibana)** — визуализация и поиск

**Для QA:** при воспроизведении бага смотреть логи в [Kibana](https://www.elastic.co/kibana):
```
поиск: request_id:"abc-123-xyz" AND level:ERROR
временной фильтр: "Last 15 minutes"
```

#### Sentry
Автоматический трекинг ошибок в продакшене. QA проверяет, что ошибки не исчезают из Sentry после фикса.

### Документация и проектирование

| Инструмент | Назначение |
| --- | --- |
| Confluence | Вики-документация (требования, процессы) |
| Notion | Гибкая база знаний команды |
| Miro | Диаграммы, mindmaps, визуализация тест-стратегии |
| Figma | Прототипы UI (QA сверяет реализацию с макетами) |
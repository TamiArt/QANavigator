## [Postman](https://www.postman.com/): полное руководство

### Базовые концепции

**Collection** — группа запросов, организованных в папки по модулям/версиям API.
**Environment** — набор переменных для конкретной среды (dev/staging/prod).
**Variables** — плейсхолдеры в запросах: `{{base_url}}`, `{{token}}`.

### Иерархия переменных (приоритет: верхний > нижний)
```
1. Data Variables        (из CSV/JSON для data-driven tests)
2. Local Variables       (только в текущем запросе, pm.variables.set)
3. Environment Variables (pm.environment.set)
4. Collection Variables  (pm.collectionVariables.set)
5. Global Variables      (pm.globals.set)
```

### Pre-request Script — подготовка запроса

```javascript
// Установить временную метку
pm.environment.set("timestamp", Date.now());

// Сгенерировать случайный email для теста
const random = Math.random().toString(36).substring(2, 8);
pm.environment.set("test_email", `qa_${random}@test.com`);

// Вычислить HMAC-подпись
const crypto = require('crypto-js');
const signature = crypto.HmacSHA256(pm.environment.get("payload"), pm.environment.get("secret"));
pm.environment.set("signature", signature.toString());
```

### Tests — проверки после запроса

```javascript
// Статус код
pm.test("Status 200", () => pm.response.to.have.status(200));
pm.test("Status 201", () => pm.response.to.have.status(201));

// Время ответа
pm.test("Response time < 500ms", () => pm.expect(pm.response.responseTime).to.be.below(500));

// Структура ответа
pm.test("Has required fields", () => {
  const body = pm.response.json();
  pm.expect(body).to.have.property("id");
  pm.expect(body).to.have.property("email");
  pm.expect(body.id).to.be.a("number");
  pm.expect(body.email).to.include("@");
});

// Сохранить токен из ответа для следующих запросов
const token = pm.response.json().access_token;
pm.environment.set("auth_token", token);

// Сохранить созданный ID
pm.environment.set("created_user_id", pm.response.json().id);

// Проверить заголовок
pm.test("Content-Type is JSON", () => {
  pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json");
});

// Схема ответа (JSON Schema)
const schema = {
  type: "object",
  required: ["id", "name", "email"],
  properties: {
    id:    { type: "number" },
    name:  { type: "string" },
    email: { type: "string", format: "email" }
  }
};
pm.test("Schema valid", () => pm.response.to.have.jsonSchema(schema));
```

### Collection Runner — прогон набора тестов

```
Collection Runner (кнопка Run Collection):
  - Выбрать Environment
  - Установить порядок запросов
  - Количество итераций
  - Delay между запросами (мс)
  - Data File (CSV/JSON для data-driven)

Результат: отчёт с pass/fail по каждому тесту
```

### Newman — запуск из командной строки

```bash
# Установка
npm install -g newman newman-reporter-htmlextra

# Базовый запуск
newman run collection.json -e staging.json

# С HTML-отчётом
newman run collection.json \
  -e staging.json \
  --reporters htmlextra \
  --reporter-htmlextra-export reports/api-report.html

# В CI/CD (GitHub Actions)
- name: Run API Tests
  run: newman run collection.json -e staging.json --bail
  # --bail останавливает при первой ошибке
```

### Организация коллекций — лучшие практики

```
MyApp API Collection/
├── Auth/
│   ├── POST /login (saves {{token}})
│   ├── POST /refresh-token
│   └── POST /logout
├── Users/
│   ├── GET /users
│   ├── POST /users (saves {{user_id}})
│   ├── GET /users/{{user_id}}
│   ├── PATCH /users/{{user_id}}
│   └── DELETE /users/{{user_id}}
└── Orders/
    ├── GET /orders
    └── POST /orders
```

**Принципы:**
- Первый запрос в папке — авторизация (сохраняет токен)
- Следующий запрос использует токен из переменной
- Порядок имеет значение (создание перед чтением/удалением)
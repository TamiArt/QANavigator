## [[Swagger](https://swagger.io/) / OpenAPI](https://swagger.io/) для QA

### Что такое OpenAPI Specification (OAS)?

Формальное описание REST API в формате YAML или JSON. [[Swagger](https://swagger.io/) UI](https://swagger.io/tools/swagger-ui/) — интерактивная документация на основе OAS. QA использует её как **основной источник требований** при тестировании API.

### Как читать [[Swagger](https://swagger.io/) UI](https://swagger.io/tools/swagger-ui/)

```
GET /api/v1/users/{id}
  Parameters:
    Path: id (integer, required) — ID пользователя
    Query: include_deleted (boolean, optional) — включить удалённых
  Headers:
    Authorization: Bearer <token>
  Responses:
    200: User object
      {
        "id": 1,
        "name": "string",
        "email": "string",
        "role": "admin" | "user" | "moderator"
      }
    401: Unauthorized
    403: Forbidden
    404: Not Found
```

**Что нужно извлечь при анализе:**
```
[ ] Обязательные и опциональные параметры
[ ] Типы данных (integer, string, boolean, array, object)
[ ] Форматы (date, date-time, email, uuid, uri)
[ ] Ограничения: minLength, maxLength, minimum, maximum, pattern
[ ] Enum-значения (допустимые варианты)
[ ] Возможные коды ответа
[ ] Схема тела запроса и ответа
```

### Contract Testing (контрактное тестирование)

**Проблема:** backend изменил схему ответа, frontend сломался.
**Решение:** тест проверяет соответствие реального ответа спецификации.

```javascript
// [Postman](https://www.postman.com/): проверка против OpenAPI схемы
const ajv = require('ajv');
const validate = new ajv().compile(pm.environment.get("user_schema"));
pm.test("Response matches contract", () => {
  pm.expect(validate(pm.response.json())).to.be.true;
});
```

**Инструменты контрактного тестирования:**
- **Pact** — consumer-driven contract testing
- **Dredd** — тестирует API против OpenAPI spec
- **Schemathesis** — автоматически генерирует тесты из OpenAPI

```bash
# Dredd — запустить тесты против спецификации
dredd api.yaml http://localhost:3000

# Schemathesis — fuzzing на основе схемы
schemathesis run api.yaml --url http://localhost:3000 --checks all
```

### Что тестировать по документации

**Сравнение spec vs реализация:**
```
[ ] Все задокументированные endpoints существуют
[ ] URL-пути совпадают (регистр, слэши)
[ ] HTTP-методы совпадают
[ ] Обязательные поля действительно обязательны (без них → ошибка)
[ ] Опциональные поля работают с дефолтными значениями
[ ] Типы данных соответствуют (строка не приходит вместо числа)
[ ] Enum-значения — приходит только из допустимого списка
[ ] Коды ответа соответствуют задокументированным
[ ] Поля в ответе не исчезли (breaking change!)
[ ] Новые недокументированные поля в ответе — OK, но зафиксировать
```

### Тестирование версионирования API

```
Стратегии версионирования:
  URL:    GET /api/v1/users vs /api/v2/users
  Header: Accept: application/vnd.api.v2+json
  Param:  GET /api/users?version=2

Что тестировать:
  [ ] v1 и v2 работают параллельно
  [ ] Запрос без версии → понятная ошибка или дефолтная версия
  [ ] Breaking changes в v2 не ломают v1-клиентов
  [ ] Устаревший Deprecation header присутствует для старой версии
```
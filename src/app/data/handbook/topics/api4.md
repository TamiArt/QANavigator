## Аутентификация и авторизация: тест-сценарии

### Матрица ролей (RBAC)

Перед написанием тестов составить матрицу «роль × действие»:

| Endpoint | Admin | Manager | User | Guest |
| --- | --- | --- | --- | --- |
| GET /users | ✅ | ✅ | ✅ (только себя) | ❌ |
| POST /users | ✅ | ✅ | ❌ | ❌ |
| DELETE /users | ✅ | ❌ | ❌ | ❌ |
| GET /reports | ✅ | ✅ | ❌ | ❌ |

Каждая клетка = тест-кейс. Матрица предотвращает пропуск сценариев.

### Тест-сценарии аутентификации

**JWT:**
```
Подготовка: получить валидный токен (POST /login)

Позитивные:
  [ ] Запрос с валидным токеном → 200
  [ ] Токен в заголовке: Authorization: Bearer <token>

Негативные:
  [ ] Без токена → 401
  [ ] Пустой токен: "Bearer " → 401
  [ ] Истёкший токен (exp в прошлом) → 401
  [ ] Изменённый токен (1 символ в payload) → 401
  [ ] Токен другого пользователя → 403 (не чужие данные)
  [ ] Токен от другой среды (prod-токен на dev) → 401
  [ ] Алгоритм "none" в заголовке JWT → 401 (уязвимость!)

Refresh Token:
  [ ] POST /refresh с валидным refresh_token → новый access_token
  [ ] Старый access_token после refresh → недействителен (rotation)
  [ ] Использованный refresh_token повторно → 401 (rotation)
  [ ] Истёкший refresh_token → 401, перелогин
```

**OAuth 2.0:**
```
[ ] Authorization Code flow — code приходит, обменивается на token
[ ] Истёкший code → 400 (обычно 10 минут жизни)
[ ] Неверный redirect_uri → 400 (security check)
[ ] Scope: токен с scope=read → POST-запрос → 403
[ ] state параметр проверяется (защита от CSRF)
```

### Тест-сценарии авторизации (что можно делать)

**Horizontal Privilege Escalation (доступ к чужим данным):**
```
Сценарий:
  1. Залогиниться как User A → получить токен A
  2. Залогиниться как User B → получить id ресурса B (например, order_id=456)
  3. Запросить с токеном A: GET /orders/456
  Ожидание: 403 Forbidden
  Дефект: 200 OK с данными User B — IDOR уязвимость!
```

**Vertical Privilege Escalation (получение прав администратора):**
```
Сценарий:
  1. Залогиниться как обычный User
  2. Попробовать: DELETE /users/1 (admin action)
  Ожидание: 403 Forbidden
  Дефект: 200 OK — нарушение авторизации!
```

**Тест через [Postman](https://www.postman.com/):**
```javascript
// Pre-request: залогиниться как User A
pm.sendRequest({
  url: pm.environment.get("base_url") + "/login",
  method: "POST",
  body: { email: "userA@test.com", password: "passA" }
}, (err, res) => {
  pm.environment.set("token_a", res.json().access_token);
});

// Tests: проверить что user B's data недоступна с token A
pm.test("Cannot access other user data", () => {
  pm.response.to.have.status(403);
});
```

### Rate Limiting тестирование
```
[ ] Отправить N+1 запросов за период → 429 Too Many Requests
[ ] Заголовки: X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset
[ ] После сброса лимита → снова 200
[ ] Rate limit по IP, по токену, по endpoint — что именно?
```
## Аутентификация и авторизация в API

### Basic Authentication
Логин:пароль кодируются в Base64 и передаются в заголовке.
```http
Authorization: Basic dXNlcjpwYXNzd29yZA==
# dXNlcjpwYXNzd29yZA== = base64("user:password")
```

**Риски:** Base64 — не шифрование! Без HTTPS пароль читаем в сети.
**Тесты:**
- Неверный пароль → 401
- Без заголовка → 401
- Корректные данные → 200

### Bearer Token
Токен (непрозрачная строка или JWT) передаётся в заголовке.
```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Тесты:**
- Без токена → 401 Unauthorized
- Истёкший токен → 401 или 403
- Токен другого пользователя → 403 Forbidden (не чужие данные!)
- Изменённый токен (один символ) → 401

### JWT — JSON Web Token
Структура: **Header.Payload.Signature**
```
eyJhbGci.eyJ1c2VySWQiOjEyMywiZXhwIjoxNzA...signature
   ↑              ↑                           ↑
 Header        Payload                    Signature
(алгоритм)  (данные, не секрет!)      (проверка подлинности)
```

**Payload** читается без секрета (Base64): `atob(token.split('.')[1])`

**Что проверять:**
- `exp` — время истечения (timestamp)
- `iat` — время выпуска
- `sub` — идентификатор пользователя
- `role` / `permissions` — права доступа

**Атака alg:none:** заменить алгоритм на "none" и убрать подпись → система должна отклонять!

### OAuth 2.0
Протокол делегирования авторизации («Войти через Google/GitHub»).

**Основной flow (Authorization Code):**
```
1. Пользователь → нажимает "Войти через Google"
2. Редирект на Google /oauth/authorize?client_id=...&redirect_uri=...
3. Пользователь разрешает доступ
4. Google → redirect обратно с code=ABC
5. Сервер обменивает code на access_token + refresh_token
6. Используется access_token для запросов к API
```

**Что тестировать в OAuth:**
- Невалидный `state` параметр → атака CSRF на OAuth, должна быть ошибка
- Истёкший `code` → 400/401
- Refresh token rotation: старый refresh_token после обновления — недействителен
- Scope: токен с scope=read не должен давать доступ к write-операциям

### API Key
Простой токен в заголовке или query параметре.
```http
X-API-Key: sk-prod-abc123xyz
# Или:
GET /api/data?api_key=sk-prod-abc123xyz
```
⚠️ В URL попадает в логи серверов — небезопасно!
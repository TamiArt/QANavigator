## GraphQL — тестирование

### Ключевые отличия от REST

| Параметр | REST | GraphQL |
| --- | --- | --- |
| Endpoint | Много: /users, /orders | Один: /graphql |
| HTTP метод | GET/POST/PUT/DELETE | Всегда POST |
| Данные | Сервер решает что вернуть | Клиент выбирает поля |
| Статус код | 200/201/404/500 | **Почти всегда 200!** |

### Критическая особенность GraphQL: 200 при ошибке!
```json
HTTP 200 OK
{
  "data": null,
  "errors": [
    {
      "message": "Unauthorized",
      "locations": [{"line": 2, "column": 3}],
      "path": ["user"]
    }
  ]
}
```
**Вывод:** при тестировании GraphQL ВСЕГДА проверять тело ответа на наличие поля `errors`!

### Три типа операций GraphQL

**Query** (чтение):
```graphql
query GetUser($id: ID!) {
  user(id: $id) {
    id
    name
    email
  }
}
```

**Mutation** (запись):
```graphql
mutation CreateUser($input: CreateUserInput!) {
  createUser(input: $input) {
    id
    name
  }
}
```

**Subscription** (real-time через WebSocket):
```graphql
subscription OnMessageAdded {
  messageAdded {
    id
    text
    author
  }
}
```

### Что тестировать в GraphQL
- Запрашивать только нужные поля — получать только их
- Вложенные запросы (N+1 проблема на сервере)
- Introspection отключён на продакшене (утечка схемы)
- Большие запросы (depth limit, complexity limit)
- Авторизация: доступ только к своим данным

### Инструменты
- **[Postman](https://www.postman.com/)** — поддерживает GraphQL нативно
- **Insomnia** — отличный GraphQL-клиент
- **GraphQL Playground / GraphiQL** — встроен в многие сервисы

## gRPC — тестирование

### Что такое gRPC
Google's Remote Procedure Call. Использует **Protocol Buffers** (бинарный формат) и HTTP/2.

**Преимущества:** в 5-10× быстрее REST (бинарный протокол), строгая типизация через .proto.

**Сложность тестирования:** бинарный формат, нечитаем напрямую.

### Инструменты для gRPC тестирования
```
grpcurl  — аналог curl для gRPC
[Postman](https://www.postman.com/)  — поддержка gRPC (с 2022)
Kreya    — GUI-клиент для gRPC
BloomRPC — (устарел) GUI-клиент
```

### Пример grpcurl
```bash
grpcurl -d '{"user_id": "123"}' \
  -proto user.proto \
  api.example.com:443 \
  user.UserService/GetUser
```

### Типы gRPC вызовов
- **Unary** — 1 запрос → 1 ответ (как REST)
- **Server streaming** — 1 запрос → поток ответов
- **Client streaming** — поток запросов → 1 ответ
- **Bidirectional** — поток в обе стороны
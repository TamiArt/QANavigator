## NoSQL: MongoDB для тестировщика

### SQL vs NoSQL

| | SQL (реляционные) | NoSQL (нереляционные) |
| --- | --- | --- |
| Структура | Таблицы + строки | Документы / ключ-значение / графы |
| Схема | Жёсткая (schema-on-write) | Гибкая (schema-on-read) |
| Связи | JOIN | Вложенные документы / ссылки |
| Масштабирование | Вертикальное | Горизонтальное |
| Примеры | PostgreSQL, MySQL | MongoDB, Redis, Cassandra, DynamoDB |
| Когда | Структурированные данные, ACID | Гибкие данные, высокие нагрузки |

### MongoDB — основные концепции

```
SQL              MongoDB
Database    →    Database
Table       →    Collection
Row         →    Document (JSON)
Column      →    Field
Primary Key →    _id (ObjectId)
JOIN        →    $lookup / вложенные документы
```

**Документ MongoDB:**
```json
{
  "_id": "ObjectId('6697b2f1a3e4c...')",
  "email": "user@example.com",
  "name": "Иванова Анна",
  "role": "qa",
  "created_at": "ISODate('2026-07-15T10:00:00Z')",
  "address": {
    "city": "Москва",
    "zip": "123456"
  },
  "tags": ["testing", "automation"]
}
```

### CRUD в MongoDB

```javascript
// Через mongo shell или mongosh

// Найти все документы
db.users.find()

// С фильтром
db.users.find({ role: "qa" })
db.users.find({ "address.city": "Москва" })

// Условия (аналог WHERE)
db.orders.find({ total: { $gt: 1000 } })         // > 1000
db.orders.find({ total: { $gte: 100, $lte: 500 }}) // BETWEEN
db.orders.find({ status: { $in: ["pending", "processing"] }})
db.users.find({ email: { $regex: "@gmail.com$" } })

// Сортировка и лимит
db.orders.find().sort({ created_at: -1 }).limit(10)

// Создать
db.users.insertOne({
  email: "qa_test@example.com",
  name: "QA Test",
  role: "user"
})

// Обновить
db.users.updateOne(
  { email: "qa_test@example.com" },
  { $set: { status: "verified", updated_at: new Date() } }
)

// Удалить
db.users.deleteOne({ email: "qa_test@example.com" })

// Агрегация (аналог GROUP BY)
db.orders.aggregate([
  { $match: { status: "completed" } },
  { $group: { _id: "$user_id", total: { $sum: "$amount" } } },
  { $sort: { total: -1 } }
])
```

### Что тестировать при работе с MongoDB

```
[ ] Документ создаётся с корректными полями
[ ] ObjectId генерируется автоматически
[ ] Вложенные объекты сохраняются корректно
[ ] Массивы добавляются/обновляются правильно ($push, $pull)
[ ] Уникальный индекс не допускает дубликатов
[ ] Поиск по полю вложенного документа работает
[ ] Null-поля не ломают логику (в отличие от SQL — нет NOT NULL)
[ ] Большие документы (> 16 MB — лимит MongoDB) обрабатываются
[ ] Транзакции (если используются) атомарны
```

### Redis — кэш и хранилище сессий

```bash
# Базовые команды redis-cli
SET user:session:abc123 "{'user_id': 42, 'role': 'admin'}"
GET user:session:abc123
TTL user:session:abc123    # оставшееся время жизни в секундах
EXPIRE user:session:abc123 3600  # установить TTL 1 час
DEL user:session:abc123    # удалить

# Проверить что кэш инвалидируется после изменения данных
SET product:price:101 1500
# ... изменить цену в основной БД ...
GET product:price:101  # должно вернуть nil (кэш очищен) или новое значение
```
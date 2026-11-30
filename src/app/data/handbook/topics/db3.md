## Управление тестовыми данными

### Стратегии подготовки тестовых данных

**1. Static Test Data (статические данные)**
Зафиксированный набор данных, существующий в тестовой среде постоянно.
```
Плюсы: предсказуемость, всегда доступны
Минусы: могут «протухнуть», тесты могут влиять друг на друга
Когда: smoke-тесты, читающие тесты (GET)
```

**2. Dynamic Test Data (динамические данные)**
Данные создаются перед каждым тестом и удаляются после.
```
Плюсы: тесты изолированы, нет «загрязнения»
Минусы: медленнее, сложнее реализовать
Когда: POST/PUT/DELETE тесты, сложные бизнес-сценарии
```

**3. Synthetic Data (синтетические данные)**
Генерация данных по правилам (Faker, фабрики).
```python
from faker import Faker
fake = Faker('ru_RU')

user = {
  "name": fake.name(),
  "email": fake.email(),
  "phone": fake.phone_number(),
  "address": fake.address(),
  "born": str(fake.date_of_birth(minimum_age=18))
}
```

**4. Production Data Clone (копия продакшена)**
Анонимизированная копия реальных данных.
```
ВАЖНО: перед использованием обязательна анонимизация!
  - email → qa_anonymized_123@test.com
  - phone → +7999000XXXX
  - name → Тестовый Пользователь
  - ИНН, паспорт → случайные числа

Нарушение GDPR/152-ФЗ при использовании реальных ПДн!
```

### Database Seeding (заполнение тестовой БД)

```sql
-- seeds/01_users.sql
INSERT INTO users (email, name, role, status) VALUES
  ('admin@test.com',    'Admin User',    'admin',   'active'),
  ('manager@test.com',  'Manager User',  'manager', 'active'),
  ('user@test.com',     'Regular User',  'user',    'active'),
  ('blocked@test.com',  'Blocked User',  'user',    'blocked');

-- seeds/02_products.sql
INSERT INTO products (name, price, stock) VALUES
  ('Тестовый товар', 999.99, 100),
  ('Дорогой товар',  99999,  1),
  ('Бесплатный',     0,      999);
```

### Управление тестовыми средами

| Среда | Назначение | Данные | Доступ |
| --- | --- | --- | --- |
| **Local** | Разработка | Mock / пустая БД | Dev |
| **Dev** | Интеграция компонентов | Seed-данные | Dev + QA |
| **Test/QA** | Функциональное тестирование | Полный seed | QA |
| **Staging** | UAT, предрелизная проверка | Копия структуры prod | QA + Бизнес |
| **Production** | Реальные пользователи | Реальные данные | DevOps |

### Откат тестовых данных

```sql
-- Быстрый откат: хранить начальное состояние
BEGIN TRANSACTION;
  -- тестовые операции
  INSERT INTO orders ...;
  UPDATE products SET stock = stock - 1 ...;
  -- проверки
  SELECT ...;
ROLLBACK; -- откатываем всё, БД чистая
```

```python
# Pytest fixture с автооткатом
import pytest

@pytest.fixture
def db_session():
    session = create_test_session()
    session.begin()
    yield session
    session.rollback()  # автооткат после каждого теста
    session.close()
```

### Проверки целостности данных

```sql
-- Нарушения NOT NULL
SELECT table_name, column_name
FROM information_schema.columns
WHERE is_nullable = 'NO'
-- затем проверить каждую таблицу:
SELECT COUNT(*) FROM orders WHERE user_id IS NULL;

-- Нарушения внешних ключей (осиротевшие записи)
SELECT o.id FROM orders o
LEFT JOIN users u ON o.user_id = u.id
WHERE u.id IS NULL;  -- заказы без пользователя

-- Дубликаты в уникальных полях
SELECT email, COUNT(*) FROM users
GROUP BY email HAVING COUNT(*) > 1;
```
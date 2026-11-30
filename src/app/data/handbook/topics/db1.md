## SQL для тестировщика

### Зачем QA нужен SQL?

- Проверить, что данные **сохранились** в БД после действия в UI/API
- Подготовить **тестовые данные** напрямую
- Найти **дефекты данных**: дубликаты, NULL в обязательных полях, нарушенные ограничения
- Воспроизвести **баги** через прямой запрос к данным
- Сравнить данные в БД с тем, что показывает UI

### SELECT — чтение данных

```sql
-- Все записи
SELECT * FROM users;

-- Конкретные поля
SELECT id, email, created_at FROM users;

-- С условием
SELECT * FROM users WHERE email = 'test@example.com';

-- Несколько условий
SELECT * FROM orders
WHERE status = 'pending'
  AND total > 1000
  AND created_at >= '2026-01-01';

-- OR условие
SELECT * FROM users WHERE role = 'admin' OR role = 'moderator';

-- Приоритет операторов: AND имеет более высокий приоритет, чем OR
-- Этот запрос читается как: status = 'paid' OR (status = 'shipped' AND total > 1000)
SELECT * FROM orders
WHERE status = 'paid'
   OR status = 'shipped'
  AND total > 1000;

-- Если нужна другая группировка, используй скобки:
-- Сначала объединить статусы через OR, затем применить AND к общей группе
SELECT * FROM orders
WHERE (status = 'paid' OR status = 'shipped')
  AND total > 1000;

-- NOT
SELECT * FROM users WHERE status != 'deleted';
SELECT * FROM users WHERE status <> 'deleted'; -- то же самое

-- NULL проверка (важно: = NULL не работает!)
SELECT * FROM orders WHERE deleted_at IS NULL;
SELECT * FROM orders WHERE deleted_at IS NOT NULL;

-- Диапазон: BETWEEN включает нижнюю и верхнюю границы
SELECT * FROM products WHERE price BETWEEN 100 AND 500;

-- Список допустимых значений
SELECT * FROM orders WHERE status IN ('pending', 'processing');

-- BETWEEN и IN имеют тот же приоритет, что и операторы сравнения:
-- они выполняются раньше NOT, AND и OR.
-- Скобки помогают явно задать нужную группировку.
SELECT * FROM products
WHERE price BETWEEN 100 AND 500 AND category IN ('books', 'games');

-- Поиск по шаблону
SELECT * FROM users WHERE email LIKE '%@gmail.com';  -- заканчивается на
SELECT * FROM users WHERE name LIKE 'Ив%';            -- начинается с
SELECT * FROM users WHERE name LIKE '%ов%';           -- содержит

-- Сортировка
SELECT * FROM orders ORDER BY created_at DESC;         -- новые первыми
SELECT * FROM orders ORDER BY total ASC, created_at DESC; -- несколько полей

-- Лимит
SELECT * FROM error_logs ORDER BY created_at DESC LIMIT 20;

-- Пропустить N строк
SELECT * FROM users LIMIT 10 OFFSET 20; -- страница 3
```

### JOIN — объединение таблиц

```sql
-- INNER JOIN: только записи с совпадением в обеих таблицах
SELECT orders.id, users.email, orders.total
FROM orders
INNER JOIN users ON orders.user_id = users.id;

-- LEFT JOIN: все из левой + совпадения из правой (NULL если нет)
SELECT users.email, COUNT(orders.id) AS order_count
FROM users
LEFT JOIN orders ON users.id = orders.user_id
GROUP BY users.email;

-- Найти пользователей БЕЗ заказов:
SELECT users.email
FROM users
LEFT JOIN orders ON users.id = orders.user_id
WHERE orders.id IS NULL;

-- Три таблицы:
SELECT u.email, o.id AS order_id, p.name AS product
FROM users u
INNER JOIN orders o ON u.id = o.user_id
INNER JOIN order_items oi ON o.id = oi.order_id
INNER JOIN products p ON oi.product_id = p.id
WHERE u.email = 'test@example.com';
```

### Агрегатные функции

```sql
-- Количество
SELECT COUNT(*) FROM users;                           -- все строки
SELECT COUNT(DISTINCT email) FROM users;              -- уникальные email

-- Сумма, среднее, мин, макс
SELECT SUM(total), AVG(total), MIN(total), MAX(total) FROM orders;

-- Группировка
SELECT status, COUNT(*) AS cnt, SUM(total) AS revenue
FROM orders
GROUP BY status;

-- HAVING — фильтр по агрегату (не WHERE!)
SELECT user_id, COUNT(*) AS cnt
FROM orders
GROUP BY user_id
HAVING COUNT(*) > 5;  -- пользователи с > 5 заказами
```

### INSERT / UPDATE / DELETE

```sql
-- Создать тестового пользователя
INSERT INTO users (email, name, role, created_at)
VALUES ('qa_test@example.com', 'QA Test', 'user', NOW());

-- Обновить
UPDATE users
SET status = 'verified', updated_at = NOW()
WHERE email = 'qa_test@example.com';

-- Удалить (ВСЕГДА проверяй WHERE через SELECT сначала!)
DELETE FROM users WHERE email = 'qa_test@example.com';
```

### QA-запросы на каждый день

```sql
-- Найти дубликаты email
SELECT email, COUNT(*) FROM users
GROUP BY email HAVING COUNT(*) > 1;

-- NULL в обязательных полях
SELECT COUNT(*) FROM orders WHERE user_id IS NULL;

-- Последние ошибки
SELECT * FROM error_logs ORDER BY created_at DESC LIMIT 20;

-- Проверить корректность суммы заказа
SELECT o.id, o.total, SUM(oi.price * oi.quantity) AS calculated
FROM orders o
JOIN order_items oi ON o.id = oi.order_id
GROUP BY o.id, o.total
HAVING o.total != SUM(oi.price * oi.quantity);

-- Найти «зависшие» задачи (в статусе pending > 24 часов)
SELECT * FROM tasks
WHERE status = 'pending'
  AND created_at < NOW() - INTERVAL '24 hours';
```

### Краткая шпаргалка по SQL-командам для QA

Используй таблицы ниже как быстрый указатель: найди задачу, скопируй шаблон и замени условные имена таблиц, столбцов и значения на реальные. Примеры в основном совместимы с MySQL и PostgreSQL; пометки указывают на различия между СУБД.

#### 1. Выбрать БД и посмотреть её структуру

| Задача | Запрос |
|---|---|
| Показать доступные базы (MySQL) | SHOW DATABASES; |
| Выбрать базу (MySQL) | USE имя_БД; |
| Показать таблицы (MySQL) | SHOW TABLES; |
| Посмотреть структуру таблицы (MySQL) | DESC имя_таблицы; |
| Посмотреть столбцы таблицы | SHOW COLUMNS FROM имя_таблицы; |
| Посмотреть схему таблицы в PostgreSQL | SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'users'; |

#### 2. Создать или изменить структуру — DDL

| Задача | Запрос |
|---|---|
| Создать базу данных | CREATE DATABASE имя_БД; |
| Создать таблицу | CREATE TABLE users (id INT PRIMARY KEY, name VARCHAR(100), email VARCHAR(255)); |
| Добавить столбец | ALTER TABLE users ADD COLUMN status VARCHAR(20); |
| Изменить тип столбца (MySQL) | ALTER TABLE users MODIFY COLUMN status VARCHAR(50); |
| Переименовать столбец в самой БД | ALTER TABLE users RENAME COLUMN old_name TO new_name; |
| Переименовать таблицу в самой БД | ALTER TABLE users RENAME TO customers; |
| Удалить столбец | ALTER TABLE users DROP COLUMN status; |
| Удалить таблицу вместе с данными | DROP TABLE users; |
| Удалить все строки, сохранив таблицу | TRUNCATE TABLE users; |
| Удалить базу данных и все её объекты | DROP DATABASE имя_БД; |

#### 3. Получить данные — SELECT

| Задача | Запрос |
|---|---|
| Получить все столбцы | SELECT * FROM users; |
| Получить только нужные столбцы | SELECT id, name, email FROM users; |
| Найти запись по ID | SELECT * FROM users WHERE id = 10; |
| Найти несколько статусов | SELECT * FROM users WHERE status IN ('active', 'pending'); |
| Найти значения в диапазоне | SELECT * FROM products WHERE price BETWEEN 100 AND 500; |
| Найти по шаблону | SELECT * FROM users WHERE name LIKE 'Ан%'; |
| Найти пустое значение | SELECT * FROM users WHERE phone IS NULL; |
| Найти заполненное значение | SELECT * FROM users WHERE phone IS NOT NULL; |
| Вывести уникальные значения | SELECT DISTINCT city FROM users; |
| Дать столбцу понятное имя в результате | SELECT price AS product_price FROM products; |
| Сортировать по убыванию | SELECT * FROM users ORDER BY created_at DESC; |
| Сортировать по нескольким полям | SELECT * FROM orders ORDER BY status ASC, created_at DESC; |
| Ограничить результат 10 строками | SELECT * FROM users LIMIT 10; |
| Пропустить строки (пагинация) | SELECT * FROM users LIMIT 10 OFFSET 20; |

**Важно различать AS и ALTER TABLE:** **AS** задаёт временный псевдоним только внутри запроса и не меняет структуру БД. **ALTER TABLE ... RENAME COLUMN** действительно переименовывает столбец в таблице. Например:

```sql
-- Псевдоним только в результате SELECT
SELECT first_name AS name FROM users;

-- Реальное изменение имени столбца в таблице
ALTER TABLE users RENAME COLUMN first_name TO name;

-- Псевдоним таблицы в запросе
SELECT u.email FROM users AS u;
```

#### 4. Условия фильтрации — WHERE

| Что нужно проверить | Условие |
|---|---|
| Равно / не равно | status = 'active' / status <> 'active' |
| Больше / меньше | age > 18 / price < 500 |
| Больше или равно / меньше или равно | age >= 18 / price <= 500 |
| Оба условия одновременно | status = 'active' AND age >= 18 |
| Одно из условий | status = 'active' OR status = 'pending' |
| Отрицание | NOT (status = 'blocked') |
| Значение входит в список | status IN ('new', 'active') |
| Значение в диапазоне, включая границы | price BETWEEN 100 AND 500 |
| Строка начинается с символов | name LIKE 'Ан%' |
| Строка заканчивается символами | email LIKE '%@test.com' |
| Строка содержит фрагмент | name LIKE '%ан%' |

**BETWEEN** проверяет, попадает ли значение в диапазон; обе границы включены. **IN** проверяет, совпадает ли значение хотя бы с одним элементом списка.

**Приоритет операторов в WHERE — от высшего к низшему:**

| Приоритет | Операторы | Как работают |
|---:|---|---|
| 1 | Скобки `( )` | Задают явную группировку условий |
| 2 | `=`, `<>`, `!=`, `>`, `<`, `>=`, `<=`, `BETWEEN`, `IN`, `LIKE`, `IS NULL`, `IS NOT NULL` | Сравнения и проверки значений; имеют одинаковый приоритет в этой схеме |
| 3 | `NOT` | Отрицает следующее условие |
| 4 | `AND` | Объединяет условия: должны выполниться оба |
| 5 | `OR` | Объединяет условия: достаточно выполнения одного |

**Запомни:** сначала выполняются сравнения и проверки (`BETWEEN`, `IN`, `LIKE` и другие), затем `NOT`, потом `AND`, а в последнюю очередь — `OR`. Поэтому `AND` имеет более высокий приоритет, чем `OR`. Для сложных условий используй скобки, чтобы явно показать группировку.

Для LIKE: % означает любое количество символов (в том числе ноль), _ — ровно один любой символ. Для NULL используй IS NULL / IS NOT NULL, а не = NULL.

#### 5. Соединить таблицы — JOIN

| Задача | Запрос |
|---|---|
| Только строки с совпадениями с обеих сторон | SELECT * FROM users u INNER JOIN orders o ON o.user_id = u.id; |
| Все строки users и совпадения из orders | SELECT * FROM users u LEFT JOIN orders o ON o.user_id = u.id; |
| Все строки orders и совпадения из users | SELECT * FROM users u RIGHT JOIN orders o ON o.user_id = u.id; |
| Все строки обеих таблиц | SELECT * FROM users u FULL OUTER JOIN orders o ON o.user_id = u.id; |
| Найти пользователей без заказов | SELECT u.* FROM users u LEFT JOIN orders o ON o.user_id = u.id WHERE o.id IS NULL; |

FULL OUTER JOIN поддерживается не всеми СУБД: PostgreSQL поддерживает его, MySQL — нет как отдельный тип. В JOIN проверяй не только совпавшие строки, но и записи без пары, а также неожиданные дубликаты из-за связи «один ко многим».

#### 6. Посчитать и сгруппировать — агрегаты

| Задача | Запрос |
|---|---|
| Посчитать все строки | SELECT COUNT(*) FROM users; |
| Посчитать только заполненные значения | SELECT COUNT(email) FROM users; |
| Посчитать уникальные непустые значения | SELECT COUNT(DISTINCT email) FROM users; |
| Найти сумму и среднее | SELECT SUM(total), AVG(total) FROM orders; |
| Найти минимум и максимум | SELECT MIN(total), MAX(total) FROM orders; |
| Сгруппировать и посчитать | SELECT status, COUNT(*) FROM orders GROUP BY status; |
| Оставить группы с количеством больше 5 | SELECT status, COUNT(*) FROM orders GROUP BY status HAVING COUNT(*) > 5; |

WHERE фильтрует отдельные строки до группировки, HAVING — уже сформированные группы. COUNT(*) считает все строки, COUNT(column) не учитывает NULL.

#### 7. Добавить, изменить и удалить данные — INSERT / UPDATE / DELETE

| Задача | Запрос |
|---|---|
| Добавить строку по порядку всех столбцов | INSERT INTO users VALUES (10, 'Anna', 'anna@test.com'); |
| Добавить строку в выбранные столбцы (предпочтительно) | INSERT INTO users (id, name, email) VALUES (10, 'Anna', 'anna@test.com'); |
| Добавить несколько строк | INSERT INTO users (name, email) VALUES ('Anna', 'a@test.com'), ('Ivan', 'i@test.com'); |
| Изменить одно поле | UPDATE users SET status = 'active' WHERE id = 10; |
| Изменить несколько полей | UPDATE users SET status = 'active', city = 'Kazan' WHERE id = 10; |
| Удалить выбранную запись | DELETE FROM users WHERE id = 10; |
| Проверить результат | SELECT * FROM users WHERE id = 10; |

При INSERT с явным списком столбцов значения должны идти в том же порядке. Если список столбцов опущен, нужно передать значения в порядке столбцов таблицы и учесть обязательные поля.

#### 8. Транзакции — COMMIT / ROLLBACK

| Задача | Запрос |
|---|---|
| Начать транзакцию | START TRANSACTION; |
| Подтвердить изменения | COMMIT; |
| Отменить неподтверждённые изменения | ROLLBACK; |
| Создать точку возврата | SAVEPOINT before_update; |
| Вернуться к точке | ROLLBACK TO SAVEPOINT before_update; |

Поддержка и синтаксис отдельных команд зависят от СУБД. DDL-команды в некоторых СУБД могут автоматически завершать транзакцию.

#### 9. Диагностика и контроль качества данных

| Задача | Запрос |
|---|---|
| Посмотреть план выполнения | EXPLAIN SELECT * FROM users WHERE id = 10; |
| Посчитать записи с нужным статусом | SELECT COUNT(*) FROM orders WHERE status = 'paid'; |
| Найти дубликаты email | SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1; |
| Найти NULL в обязательном поле | SELECT * FROM orders WHERE user_id IS NULL; |
| Найти последние ошибки | SELECT * FROM error_logs ORDER BY created_at DESC LIMIT 20; |
| Сверить сумму заказа с позициями | SELECT o.id, o.total, SUM(oi.price * oi.quantity) AS calculated FROM orders o JOIN order_items oi ON oi.order_id = o.id GROUP BY o.id, o.total HAVING o.total <> SUM(oi.price * oi.quantity); |

#### 10. Безопасный алгоритм QA перед изменением данных

1. Сначала выполни SELECT с тем же WHERE, который собираешься использовать в UPDATE или DELETE.
2. Убедись, что выбраны именно нужные строки и их количество ожидаемо.
3. Выполняй изменение только в разрешённой тестовой среде.
4. После изменения снова выполни SELECT и сравни фактические значения с ожидаемыми.
5. Если используешь транзакцию и результат неверный, выполни ROLLBACK до COMMIT.

**Важно:** UPDATE или DELETE без WHERE затронет все строки таблицы. TRUNCATE TABLE удаляет все строки, DROP TABLE удаляет таблицу, DROP DATABASE — базу и её объекты. Не запускай эти команды в общей, staging- или production-среде без явного разрешения и согласованного плана восстановления.

**Обозначения:** users, orders, products — примеры имён таблиц; id, status, email — примеры столбцов. Текстовые значения указываются в одинарных кавычках, числовые — обычно без кавычек.

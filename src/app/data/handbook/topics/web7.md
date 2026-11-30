## SQL для тестировщика

### Зачем QA знать SQL?
- Проверять, что данные **сохраняются** в БД после действий в UI/API
- Готовить **тест-данные** напрямую в БД
- Искать **дефекты данных** (дубликаты, NULL там, где не должно быть)
- Анализировать **баги** (что именно попало в БД при воспроизведении)

### Основные команды

#### SELECT — чтение данных
```sql
-- Все пользователи
SELECT * FROM users;

-- Конкретные поля
SELECT id, email, created_at FROM users;

-- С условием
SELECT * FROM users WHERE email = 'test@example.com';

-- Несколько условий
SELECT * FROM orders
WHERE status = 'pending' AND total > 1000;

-- Сортировка и лимит
SELECT * FROM orders
ORDER BY created_at DESC
LIMIT 10;
```

#### WHERE — операторы
```sql
-- Равенство и неравенство
WHERE status = 'active'
WHERE amount != 0
WHERE amount <> 0     -- то же самое

-- Диапазон: BETWEEN включает обе границы
WHERE price BETWEEN 100 AND 500
WHERE created_at >= '2024-01-01'

-- Список допустимых значений
WHERE status IN ('active', 'pending')

-- BETWEEN и IN имеют приоритет операторов сравнения:
-- они выполняются раньше NOT, AND и OR.

-- NULL проверка (= NULL не работает!)
WHERE deleted_at IS NULL
WHERE deleted_at IS NOT NULL

-- Вхождение в список
WHERE status IN ('active', 'pending')

-- Поиск по шаблону
WHERE email LIKE '%@gmail.com'   -- оканчивается на @gmail.com
WHERE name LIKE 'Ив%'           -- начинается с "Ив"
WHERE name LIKE '%ов%'          -- содержит "ов"
-- В LIKE: % — ноль или более любых символов; _ — ровно один любой символ.
-- Примеры: 'Ив%' — начинается с «Ив»; '%ов' — заканчивается на «ов»; 'И_а' — три символа: «И», любой символ, «а».
```

#### JOIN — объединение таблиц
```sql
-- INNER JOIN: только совпадающие строки
SELECT orders.id, users.email, orders.total
FROM orders
INNER JOIN users ON orders.user_id = users.id;

-- LEFT JOIN: все из левой + совпадения из правой
SELECT users.email, orders.id
FROM users
LEFT JOIN orders ON users.id = orders.user_id;
-- Пользователи без заказов будут с orders.id = NULL

-- Практический кейс: найти пользователей без заказов
SELECT users.email
FROM users
LEFT JOIN orders ON users.id = orders.user_id
WHERE orders.id IS NULL;
```

#### GROUP BY + Агрегатные функции
```sql
-- Количество заказов по пользователям
SELECT user_id, COUNT(*) as order_count
FROM orders
GROUP BY user_id;

-- Сумма заказов по статусам
SELECT status, SUM(total) as total_sum, COUNT(*) as cnt
FROM orders
GROUP BY status
HAVING COUNT(*) > 5;   -- HAVING = WHERE для агрегатов
```

#### INSERT / UPDATE / DELETE
```sql
-- Создание тест-данных
INSERT INTO users (email, name, role)
VALUES ('qa_test@example.com', 'QA Test User', 'user');

-- Обновление
UPDATE users
SET status = 'verified'
WHERE email = 'qa_test@example.com';

-- Удаление (ВСЕГДА с WHERE!)
DELETE FROM users
WHERE email = 'qa_test@example.com';
```

⚠️ **Правило безопасности:** Никогда не запускайте DELETE/UPDATE без WHERE на продакшене. Всегда сначала проверяйте SELECT с теми же условиями!

### Полезные запросы для QA
```sql
-- Найти дубликаты email
SELECT email, COUNT(*) FROM users
GROUP BY email HAVING COUNT(*) > 1;

-- Последние ошибки в логах
SELECT * FROM error_log
ORDER BY created_at DESC LIMIT 20;

-- Проверить, что поле не NULL
SELECT COUNT(*) FROM orders WHERE user_id IS NULL;
```
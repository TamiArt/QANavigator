## Docker для QA

### Зачем QA знать Docker?
- Поднять тестовую среду локально (база данных, mock-сервер)
- Запустить автотесты в контейнере
- Воспроизвести проблему "работает у меня, не работает у тебя"
- Участвовать в CI/CD пайплайне

### Основные команды Docker
```bash
# Скачать образ
docker pull postgres:16

# Запустить контейнер с PostgreSQL для тестов
docker run -d \
  --name test-db \
  -e POSTGRES_PASSWORD=testpass \
  -e POSTGRES_DB=testdb \
  -p 5432:5432 \
  postgres:16

# Запустить контейнер с приложением
docker run -d -p 8080:8080 myapp:latest

# Посмотреть запущенные контейнеры
docker ps

# Посмотреть логи контейнера
docker logs test-db
docker logs -f myapp   # -f = следить в реальном времени

# Остановить и удалить
docker stop test-db && docker rm test-db

# Зайти внутрь контейнера (как SSH)
docker exec -it test-db bash
```

### Docker Compose — запустить несколько сервисов
```yaml
# docker-compose.yml
version: "3.8"
services:
  db:
    image: postgres:16
    environment:
      POSTGRES_PASSWORD: testpass
      POSTGRES_DB: testdb
    ports:
      - "5432:5432"

  app:
    image: myapp:latest
    ports:
      - "8080:8080"
    depends_on:
      - db
```

```bash
docker compose up -d      # Запустить всё
docker compose down       # Остановить и удалить
docker compose logs -f    # Логи всех сервисов
```

## Git для QA

### Основные команды
```bash
# Статус изменений
git status

# Посмотреть историю
git log --oneline -20

# Переключиться на ветку
git checkout feature/login-tests
git switch feature/login-tests    # новый синтаксис

# Создать ветку и переключиться
git checkout -b qa/smoke-regression

# Обновить ветку
git pull origin main

# Сохранить изменения
git add tests/login_test.py
git commit -m "feat: add login smoke test"
git push origin qa/smoke-regression

# Посмотреть разницу
git diff                    # Несохранённые изменения
git diff HEAD~1             # Изменения последнего коммита
```

### Что QA делает в Git
- Хранит **тест-кейсы** (если в коде) и **скрипты** автотестов
- Создаёт **ветки** для наборов тестов
- Делает **pull request** с автотестами вместе с фичей
- Проверяет **git log** и **git diff** для понимания что изменилось

### .gitignore для QA-проекта
```gitignore
# Результаты тестов
test-results/
playwright-report/
allure-results/

# Конфигурация с секретами
.env
config/secrets.yaml

# Зависимости
node_modules/
__pycache__/
```
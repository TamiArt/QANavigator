## Bash-скрипты для QA

### Структура bash-скрипта

```bash
#!/bin/bash
# Shebang — указывает интерпретатор

# Строгий режим (рекомендуется всегда!)
set -e          # остановить при ошибке
set -u          # ошибка при необъявленных переменных
set -o pipefail # учитывать ошибки в пайпах

# Переменные
BASE_URL="http://localhost:8080"
REPORT_DIR="./reports/$(date +%Y-%m-%d)"

# Создать директорию для отчётов
mkdir -p "$REPORT_DIR"

echo "=== QA Test Run: $(date) ==="
```

### Условия и циклы

```bash
# if-else
if [ $status_code -eq 200 ]; then
  echo "✅ PASS"
elif [ $status_code -eq 404 ]; then
  echo "⚠️  Not Found"
else
  echo "❌ FAIL: $status_code"
fi

# Проверки файлов
if [ -f "config.json" ]; then echo "Файл существует"; fi
if [ -d "reports/" ]; then echo "Директория существует"; fi
if [ -z "$API_KEY" ]; then echo "Ключ не задан!"; exit 1; fi

# for loop
for env in dev staging prod; do
  echo "Testing $env environment..."
  newman run collection.json -e $env.json
done

# while loop
attempts=0
while [ $attempts -lt 5 ]; do
  response=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL/health")
  if [ "$response" = "200" ]; then break; fi
  attempts=$((attempts + 1))
  sleep 2
done
```

### Практические скрипты для QA

**Скрипт: дождаться готовности сервера**
```bash
#!/bin/bash
wait_for_server() {
  local url=$1
  local timeout=${2:-60}
  local elapsed=0

  echo "Waiting for $url..."
  until curl -sf "$url/health" > /dev/null; do
    if [ $elapsed -ge $timeout ]; then
      echo "❌ Server not ready after ${timeout}s"
      exit 1
    fi
    sleep 2
    elapsed=$((elapsed + 2))
  done
  echo "✅ Server ready after ${elapsed}s"
}

wait_for_server "http://localhost:8080" 120
```

**Скрипт: анализ логов на ошибки**
```bash
#!/bin/bash
LOG_FILE="${1:-app.log}"
REPORT="log_analysis_$(date +%Y%m%d_%H%M).txt"

echo "=== Log Analysis: $LOG_FILE ===" > "$REPORT"
echo "Date: $(date)" >> "$REPORT"
echo "" >> "$REPORT"

# Подсчёт ошибок по уровню
echo "--- Error Counts ---" >> "$REPORT"
for level in ERROR CRITICAL WARNING; do
  count=$(grep -c "$level" "$LOG_FILE" 2>/dev/null || echo 0)
  echo "$level: $count" >> "$REPORT"
done

# Топ-10 частых ошибок
echo "" >> "$REPORT"
echo "--- Top 10 Errors ---" >> "$REPORT"
grep "ERROR" "$LOG_FILE" |   sed 's/[0-9]{4}-[0-9]{2}-[0-9]{2}[T ][0-9:.]*//' |   sort | uniq -c | sort -rn | head -10 >> "$REPORT"

cat "$REPORT"
echo "Report saved to $REPORT"
```

**Скрипт: запуск тестов с отчётом**
```bash
#!/bin/bash
set -e

TIMESTAMP=$(date +%Y%m%d_%H%M%S)
REPORT_DIR="reports/$TIMESTAMP"
mkdir -p "$REPORT_DIR"

echo "🚀 Starting test run: $TIMESTAMP"

# Запуск pytest с отчётом
pytest tests/ \
  --html="$REPORT_DIR/report.html" \
  --tb=short \
  -v \
  2>&1 | tee "$REPORT_DIR/console.log"

EXIT_CODE=${PIPESTATUS[0]}

if [ $EXIT_CODE -eq 0 ]; then
  echo "✅ All tests PASSED"
else
  echo "❌ Tests FAILED (exit code: $EXIT_CODE)"
  echo "Check report: $REPORT_DIR/report.html"
fi

exit $EXIT_CODE
```

### Работа с curl для тестирования API

```bash
# GET запрос
curl -s https://api.example.com/users

# GET с заголовками
curl -s -H "Authorization: Bearer $TOKEN" \
  https://api.example.com/users

# POST с JSON
curl -s -X POST https://api.example.com/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"name":"Test","email":"test@example.com"}'

# Получить только статус код
status=$(curl -s -o /dev/null -w "%{http_code}" https://api.example.com/health)
echo "Status: $status"

# Сохранить в файл + вывести статус
curl -s -w "\nStatus: %{http_code}\n" \
  https://api.example.com/users \
  -o response.json
cat response.json | python3 -m json.tool  # форматировать JSON
```
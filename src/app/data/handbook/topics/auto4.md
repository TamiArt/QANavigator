## CI/CD и автоматизация тестирования

### CI/CD — основные понятия
- **CI (Continuous Integration)** — автоматическая сборка и тестирование при каждом коммите/пуше в ветку
- **CD (Continuous Delivery)** — автоматическая доставка до стейджинга, ручной деплой на прод
- **CD (Continuous Deployment)** — полностью автоматический деплой до продакшена

### Типичный пайплайн с тестами
```
git push → Trigger CI
  │
  ├─► Lint + Static Analysis
  ├─► Build (компиляция/сборка)
  ├─► Unit Tests (быстрые, <2 мин)
  ├─► Integration Tests (<10 мин)
  ├─► Deploy to Test Environment
  ├─► Smoke Tests (критические E2E, <5 мин)
  ├─► API Regression Tests
  └─► [если всё зелёное] → Deploy to Staging
                               └─► Full E2E Regression
                                    └─► Deploy to Production
```

### GitHub Actions — пример конфигурации
```yaml
name: QA Pipeline
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Install dependencies
        run: npm ci
      - name: Run unit tests
        run: npm test
      - name: Run API tests
        run: npm run test:api
      - name: Run Playwright E2E
        run: npx playwright test --project=chromium
      - name: Upload test report
        uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: playwright-report/
```

### Ключевые принципы интеграции тестов в CI
1. **Fast feedback** — unit-тесты должны падать первыми (< 2 минут)
2. **Fail fast** — пайплайн останавливается при первой красной ступени
3. **Изолированность** — тесты не зависят от порядка выполнения
4. **Детерминированность** — один и тот же код → один и тот же результат
5. **Артефакты** — сохранять HTML-отчёты, скриншоты, видео падений

### Работа с флакающими (flaky) тестами
```
Симптом: тест иногда красный, иногда зелёный
Причины: гонки условий, зависимость от времени/сети, нечистое состояние

Решения:
- Добавить явные ожидания (explicit waits)
- Изолировать тест-данные
- Retry механизм (только как временная мера!)
- Карантин: отдельный flaky suite, не блокирующий деплой
```

### Полезные инструменты CI/CD для QA
| Инструмент | Для чего |
| --- | --- |
| GitHub Actions | CI в GitHub-проектах |
| GitLab CI | CI в GitLab, встроенный |
| Jenkins | Self-hosted, гибкий |
| Allure Report | Красивые HTML-отчёты о тестах |
| TestRail CI Plugin | Синхронизация результатов |

> 💡 QA должен **активно участвовать** в настройке пайплайна, а не просто ждать зелёной сборки.
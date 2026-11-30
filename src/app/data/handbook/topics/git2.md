## Git: ветвление и командная работа

### Git Flow — модель ветвления

```
main (production-ready)
  └── develop (интеграция)
        ├── feature/add-payment-tests  (новые тесты)
        ├── feature/fix-login-test     (исправление теста)
        └── release/2.5.0             (подготовка релиза)
              └── hotfix/critical-bug  (срочные фиксы)
```

**Ветки для QA:**
```
Соглашение по именованию:
  qa/smoke-sprint-25        — smoke тесты для спринта
  qa/regression-v2.5        — регрессия для релиза
  test/payment-module        — тесты для модуля оплаты
  fix/flaky-test-TC-123      — фикс нестабильного теста
```

### Слияние веток (Merge vs Rebase)

**Merge — объединить ветки:**
```bash
git checkout main
git merge feature/add-tests        # merge commit создаётся
git merge --squash feature/tests   # все коммиты в один
git merge --no-ff feature/tests    # явный merge commit
```

**Rebase — перенести коммиты на новую базу:**
```bash
git checkout feature/tests
git rebase main          # перенести коммиты поверх main

# Interactive rebase — редактировать историю
git rebase -i HEAD~3     # последние 3 коммита
# pick → squash (объединить)
# pick → reword (переименовать)
# pick → drop (удалить коммит)
```

**Разница:**
```
Merge:  сохраняет историю ветки, создаёт merge commit
Rebase: линейная история, нет merge commit
        ⚠️ Никогда не rebase публичные ветки (main, develop)!
```

### Разрешение конфликтов

```bash
# При merge/rebase возник конфликт:
git status           # показывает файлы с конфликтами

# Конфликт в файле выглядит так:
< < < < < < < HEAD (текущая ветка)
expected_result = "Успешно авторизован"
= = = = = = =
expected_result = "Авторизация выполнена успешно"
> > > > > > > feature/tests (входящая ветка)

# Решение:
# 1. Открыть файл, выбрать нужный вариант (или объединить)
# 2. Удалить маркеры <<<<<<<, =======, >>>>>>>
# 3. git add файл
# 4. git commit (при merge) или git rebase --continue
```

### Pull Request (PR) — процесс

```
1. Создать ветку: git checkout -b test/checkout-flow
2. Написать тесты, сделать коммиты
3. Запушить: git push origin test/checkout-flow
4. Открыть PR на GitHub/GitLab:
   - Заголовок: "test: add checkout flow E2E tests"
   - Описание: что сделано, что протестировано, ссылка на задачу
   - Reviewers: назначить коллег
5. Code Review: исправить комментарии
6. Merge после апрува
```

**Хороший PR от QA:**
```markdown
## Что сделано
- Добавлены E2E тесты для флоу оплаты (TC-101, TC-102, TC-103)
- Добавлены негативные сценарии: невалидная карта, истёкшая карта
- Обновлены page objects: PaymentPage, ConfirmationPage

## Тесты покрывают
- Happy path: успешная оплата картой
- Неверный CVV → сообщение об ошибке
- Отмена оплаты → возврат в корзину

## Как запустить
```bash
pytest tests/e2e/test_checkout.py -v
```

## Задача
Jira: PROJ-456
```

### Полезные команды для анализа кода перед тестированием

```bash
# Что изменилось в этой ветке относительно main?
git diff main...HEAD --name-only           # только имена файлов
git diff main...HEAD --stat                # краткая статистика

# Кто последний менял файл?
git blame tests/test_login.py

# Когда был изменён файл?
git log --oneline -- src/payment/service.py

# Поиск коммита по сообщению
git log --oneline --grep="payment" --all

# Откат к предыдущей версии файла
git checkout HEAD~1 -- tests/test_login.py

# Stash — временно сохранить незакоммиченные изменения
git stash                    # сохранить
git stash list               # список
git stash pop                # восстановить последний
git stash apply stash@{2}    # восстановить конкретный
```
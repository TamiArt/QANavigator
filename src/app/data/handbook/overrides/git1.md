## Git для тестировщика

### Зачем QA знать Git?

- Хранить автотесты и тест-кейсы в репозитории
- Участвовать в code review автотестов
- Смотреть что изменилось перед тестированием (`git diff`)
- Создавать ветки для наборов тестов
- Работать в CI/CD пайплайне

### Первоначальная настройка

```bash
git config --global user.name "Иванова Анна"
git config --global user.email "anna@example.com"
git config --global core.editor "code --wait"  # VS Code как редактор
git config --list  # проверить настройки
```

### Базовые команды

**Инициализация и клонирование:**
```bash
git init                          # создать новый репозиторий
git clone https://github.com/org/repo.git  # клонировать
git clone repo.git my_folder     # клонировать в конкретную папку
```

**Статус и история:**
```bash
git status                        # текущее состояние
git log                           # история коммитов
git log --oneline                 # краткая история
git log --oneline -20             # последние 20 коммитов
git log --oneline --graph --all   # граф всех веток
git show abc1234                  # детали коммита
git diff                          # несохранённые изменения
git diff HEAD~1                   # изменения последнего коммита
git diff main..feature-branch     # разница между ветками
```

**Staging и коммиты:**
```bash
git add file.py                   # добавить файл в staging
git add tests/                    # добавить директорию
git add -A                        # добавить все изменения
git add -p                        # интерактивно выбрать изменения

git commit -m "feat: add login smoke test"    # коммит
git commit -m "fix: correct expected result"  # коммит

git reset HEAD file.py            # убрать из staging (не удаляет изменения)
git checkout -- file.py           # отменить изменения в файле (⚠️ необратимо)
```

### Ветки (Branches)

```bash
git branch                        # список локальных веток
git branch -a                     # все ветки (включая remote)

git checkout -b qa/sprint-24-smoke  # создать и переключиться
git switch -c qa/sprint-24-smoke    # то же самое (новый синтаксис)

git checkout main                 # переключиться на main
git switch main

git branch -d qa/old-branch       # удалить ветку (если слита)
git branch -D qa/old-branch       # удалить принудительно
```

### Синхронизация с remote

```bash
git fetch                         # скачать изменения (не применять)
git pull                          # скачать и применить (fetch + merge)
git pull --rebase                 # скачать и rebase (чистая история)

git push origin qa/sprint-24      # отправить ветку
git push -u origin qa/sprint-24   # отправить + установить upstream

git remote -v                     # список remote репозиториев
git remote add origin https://...  # добавить remote
```

### Конвенция коммитов (Conventional Commits)

Структура: `тип(скоуп): описание`

```
feat:     новая функциональность
fix:      исправление бага
test:     добавление/изменение тестов
refactor: рефакторинг (не новая фича, не фикс)
docs:     документация
chore:    обслуживание (обновление зависимостей, конфиги)

Примеры:
  feat(auth): add bearer token validation test
  fix(login): correct expected error message
  test(checkout): add payment failure scenarios
  docs: update test setup instructions
```

### .gitignore для QA-проекта

```gitignore
# Результаты тестов
test-results/
playwright-report/
allure-results/
allure-report/
*.xml
coverage/

# Окружение и секреты
.env
.env.local
config/secrets.yaml
*.key

# IDE
.vscode/settings.json
.idea/
*.pyc
__pycache__/

# Зависимости
node_modules/
venv/
.pytest_cache/
```

---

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
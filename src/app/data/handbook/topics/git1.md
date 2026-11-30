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
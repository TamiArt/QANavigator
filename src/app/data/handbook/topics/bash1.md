## Bash: основы для тестировщика

### Зачем QA знать bash?

- Запускать автотесты из командной строки
- Работать с CI/CD (GitHub Actions, Jenkins — bash-скрипты)
- Анализировать логи (grep, tail, awk)
- Автоматизировать рутинные задачи
- Работать с Docker и серверами (SSH)

### Навигация по файловой системе

```bash
pwd               # показать текущую директорию
ls                # список файлов
ls -la            # список с правами, скрытыми файлами, размерами
ls -lt            # сортировка по времени изменения
cd /path/to/dir   # перейти в директорию
cd ~              # домашняя директория
cd ..             # на уровень вверх
cd -              # вернуться в предыдущую директорию
```

### Работа с файлами и директориями

```bash
# Создание
mkdir my_folder              # создать директорию
mkdir -p path/to/nested/dir  # создать вложенные директории
touch file.txt               # создать пустой файл

# Просмотр содержимого
cat file.txt             # вывести всё содержимое
head -20 file.txt        # первые 20 строк
tail -20 file.txt        # последние 20 строк
tail -f app.log          # следить за файлом в реальном времени (логи!)
less file.txt            # постраничный просмотр (q для выхода)

# Копирование и перемещение
cp file.txt backup.txt           # скопировать файл
cp -r folder/ backup_folder/     # скопировать директорию (-r = рекурсивно)
mv file.txt new_name.txt         # переименовать
mv file.txt /other/path/         # переместить

# Удаление
rm file.txt              # удалить файл
rm -rf folder/           # удалить директорию рекурсивно (ОСТОРОЖНО!)
rmdir empty_folder       # удалить пустую директорию

# Права
chmod +x script.sh       # сделать файл исполняемым
chmod 755 script.sh      # rwxr-xr-x
```

### Поиск

```bash
# Найти файлы
find . -name "*.log"                    # все .log файлы
find . -name "test_*.py"                # тестовые файлы Python
find . -mtime -1                        # изменённые за последний день
find . -size +10M                       # файлы больше 10 MB
find . -type f -name "*.log" -delete    # найти и удалить

# Найти содержимое в файлах (grep)
grep "ERROR" app.log                    # строки с ERROR
grep -i "error" app.log                 # без учёта регистра
grep -n "error" app.log                 # с номерами строк
grep -r "def test_" tests/              # рекурсивно в директории
grep -v "DEBUG" app.log                 # строки БЕЗ DEBUG (инверсия)
grep -c "ERROR" app.log                 # только подсчёт совпадений
grep -A 3 "ERROR" app.log              # ERROR + 3 строки после
grep -B 2 "ERROR" app.log              # ERROR + 2 строки до
grep -E "ERROR|CRITICAL" app.log       # несколько паттернов (regex)
```

### Переменные и вывод

```bash
# Переменные
NAME="QA Navigator"
VERSION="2.5.1"

# Использование
echo "App: $NAME v$VERSION"
echo "Today: $(date +%Y-%m-%d)"   # подстановка команды

# Переменные окружения
export API_KEY="sk-prod-abc123"    # установить
echo $API_KEY                      # прочитать
env | grep API                     # найти среди переменных окружения
unset API_KEY                      # удалить
```

### Пайпы и перенаправление

```bash
# Пайп: передать вывод одной команды на вход другой
cat app.log | grep ERROR | head -20

# Перенаправление в файл
echo "Test result: PASS" > result.txt    # создать/перезаписать
echo "Another line" >> result.txt        # добавить в конец
cat app.log 2> errors.txt               # stderr в файл
cat app.log > output.txt 2>&1           # stdout + stderr в файл

# wc — подсчёт
wc -l file.txt     # количество строк
wc -w file.txt     # количество слов
grep ERROR app.log | wc -l   # количество ошибок

# sort и uniq
cat errors.txt | sort | uniq -c | sort -rn  # частота ошибок
```

### Работа с процессами

```bash
ps aux                          # все процессы
ps aux | grep python            # найти процессы Python
kill 12345                      # завершить процесс по PID
kill -9 12345                   # принудительно завершить
pkill -f "pytest"               # завершить по имени

# Запуск в фоне
pytest tests/ &                 # запустить в фоне
jobs                            # список фоновых задач
wait                            # дождаться всех фоновых задач
```
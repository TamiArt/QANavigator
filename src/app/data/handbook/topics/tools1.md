## Как выбирать инструмент

Инструмент выбирают под задачу, протокол, стек команды и требования к хранению данных. Ни одна программа не заменяет понимание ожидаемого результата. Для старта достаточно бесплатных встроенных или open-source решений; платный облачный сервис не является обязательным.

| Задача | Инструменты | Для чего применяются |
| --- | --- | --- |
| Требования и заметки | Markdown, LibreOffice, draw.io | Ревью требований, чек-листы, схемы состояний и процессов |
| Задачи и дефекты | GitLab Issues, GitHub Issues, Redmine | Баг-репорты, приоритеты, связи с требованиями и контроль статусов |
| Тест-кейсы | Kiwi TCMS, TestLink, Allure TestOps alternatives via reports | Наборы кейсов, прогоны, история результатов; простой проект может хранить versioned Markdown |
| Web-интерфейс | Chrome / Firefox DevTools | DOM и CSS, Console, Network, Storage, производительность, responsive-режим |
| Сверка дизайна | Figma inspect, PixelPerfect extensions, ImageMagick | Размеры, цвета, шрифты и визуальное сравнение скриншотов |
| REST / GraphQL API | Bruno, Insomnia, [Postman](https://www.postman.com/) desktop, curl | Запросы, заголовки, авторизация, переменные окружений и проверки ответов |
| SOAP | SoapUI Open Source | Импорт WSDL, XML-запросы, схемы и SOAP Fault |
| Перехват трафика | mitmproxy, Fiddler Classic, Charles alternative tools | Просмотр и модификация HTTP(S)-трафика; только на разрешённых стендах |
| Базы данных | DBeaver Community, pgAdmin, MySQL Workbench, sqlite3 | SQL-проверки данных, схем, ограничений и транзакций |
| Логи и метрики | OpenSearch Dashboards, [Kibana](https://www.elastic.co/kibana), Grafana, Sentry self-hosted | Поиск ошибки по времени, request / trace ID, построение графиков и алертов |
| Очереди сообщений | Kafka UI, Redpanda Console, RabbitMQ Management | Топики и очереди, сообщения, consumer lag, повторная доставка и DLQ |
| Командная строка | Bash / PowerShell, ssh, jq | Файлы, процессы, HTTP-запросы, фильтрация JSON и чтение серверных логов |
| Версии и review | Git, GitLab / GitHub | Ветки, diff, история изменения тестов и участие в code review |
| Контейнеры | Docker, Docker Compose, Podman | Воспроизводимая локальная среда, зависимости и просмотр логов контейнеров |
| CI/CD | GitLab CI, GitHub Actions, Jenkins | Сборка, автоматические проверки, отчёты и продвижение артефакта |
| UI-автоматизация | Playwright, Selenium, Cypress | Повторяемые браузерные сценарии и регрессия |
| API-автоматизация | pytest + requests, REST Assured, Playwright API | Контрактные и функциональные проверки без UI |
| Нагрузка | k6, JMeter, Gatling | Время ответа, throughput, ошибки и устойчивость под моделью нагрузки |
| Mobile | Android Studio / ADB, Xcode, Appium, Espresso, XCUITest | Эмуляторы, логи, установка сборок и автоматизация Android / iOS |
| Доступность | axe-core, Lighthouse, NVDA, VoiceOver | Семантика, клавиатура, контраст и работа со скринридером |
| Безопасность | OWASP ZAP, dependency scanners, linters | Разрешённое динамическое сканирование, зависимости и статический анализ |

### Рабочая связка при дефекте

1. Зафиксировать сборку, окружение, тестовые данные и точное время.
2. Воспроизвести проблему и сохранить скриншот или короткую запись.
3. В DevTools проверить Console, Network, payload, ответ и status code.
4. По correlation ID найти связанные серверные логи и при необходимости проверить запись в БД или сообщение в очереди.
5. Создать воспроизводимый баг-репорт, приложив только нужные артефакты без токенов и персональных данных.

> Инструменты перехвата, нагрузки и безопасности применяют только с разрешения владельца системы и в согласованном окружении.
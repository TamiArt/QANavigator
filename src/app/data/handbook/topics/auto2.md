## Фреймворки автотестирования 2026

### Playwright (Microsoft) ⭐ Рекомендуется
```
Языки: Python, JS/TS, Java, C#
Браузеры: Chromium, Firefox, WebKit (Safari)
```
**Плюсы:** Auto-wait, network mocking, трассировки, скриншоты, видео записи.

### Selenium WebDriver — Классика
```
Языки: Python, Java, JS, C#, Ruby
Браузеры: Все (через WebDriver)
```
**Плюсы:** Огромное сообщество, много легаси-кода.
**Минусы:** Нет встроенного auto-wait, медленнее Playwright.

### Cypress — Frontend-специализация
```
Языки: JavaScript/TypeScript
Браузеры: Chrome, Firefox, Edge
```
**Плюсы:** Отличный DX, time-travel debugging.
**Минусы:** Только JS/TS, нет Safari.

### Выбор в 2026:

| Ситуация | Выбор |
| --- | --- |
| Новый проект | **Playwright** |
| Легаси Python | **Selenium + PyTest** |
| Frontend React/Vue | **Playwright или Cypress** |
| API-тестирование | **Requests / SuperTest** |
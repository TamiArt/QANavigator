## Анатомия идеального баг-репорта

### Формула заголовка:
**[Где] + [Что происходит] + [при каком условии]**

✅ **Хорошо:** "Кнопка 'Сохранить' неактивна на странице профиля после очистки Email"
❌ **Плохо:** "Кнопка не работает"

### Обязательные поля:

**Environment:**
```
OS: Windows 11 / macOS 14
Browser: Chrome 124
App version: 2.5.1 (build 1234)
URL: https://staging.example.com/profile
```

**Steps to Reproduce:**
1. Открыть /profile
2. Нажать "Редактировать"
3. Очистить поле Email
4. Нажать "Сохранить"

**Actual Result:** Кнопка неактивна, форма не отправляется.

**Expected Result:** Ошибка валидации "Email обязателен".

### Severity vs Priority:

| | Severity | Priority |
| --- | --- | --- |
| **Что** | Влияние на функцию | Срочность исправления |
| **Кто** | QA-инженер | PM/Team Lead |
| **Уровни** | Critical/High/Medium/Low | P1/P2/P3 |

> ⚠️ **Частая ошибка:** Путать Severity и Priority! Косметический баг на главной странице: Low Severity, но High Priority.
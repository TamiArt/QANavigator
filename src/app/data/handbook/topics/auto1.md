## Page Object Model (POM)

POM — паттерн, где каждая страница приложения — отдельный класс, инкапсулирующий элементы и взаимодействия.

### Без POM (Плохо ❌):
```python
def test_login():
    page.fill("#email", "user@test.com")
    page.fill("#password", "Pass123!")
    page.click("button[type='submit']")

def test_invalid_login():
    page.fill("#email", "wrong@test.com")  # дубль!
    page.fill("#password", "wrong")         # дубль!
    page.click("button[type='submit']")     # дубль!
```

### С POM (Хорошо ✅):
```python
# pages/login_page.py
class LoginPage:
    def __init__(self, page):
        self.email_input = page.locator("#email")
        self.password_input = page.locator("#password")
        self.submit_btn = page.locator("button[type='submit']")

    def login(self, email: str, password: str):
        self.email_input.fill(email)
        self.password_input.fill(password)
        self.submit_btn.click()

# tests/test_login.py
def test_valid_login(page):
    LoginPage(page).login("user@test.com", "Pass123!")
```

**Преимущества:**
- **Reusability:** Один класс — множество тестов
- **Maintainability:** Изменился локатор → правишь в одном месте
- **Readability:** Тесты читаются как бизнес-сценарии

> 💡 **Совет:** Бизнес-логику — в Page Objects, ассерты — в тестах!
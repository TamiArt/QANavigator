## Инструменты мобильного тестирования

### Ручное тестирование: эмуляторы и реальные устройства

**Android Emulator (Android Studio):**
```
AVD Manager → Create Virtual Device
Выбрать: устройство, версию Android, конфигурацию
Полезные команды (adb):
  adb devices                    # список подключённых устройств
  adb install app.apk            # установить APK
  adb uninstall com.example.app  # удалить приложение
  adb shell                      # командная строка устройства
  adb logcat | grep MyApp        # логи приложения
  adb pull /sdcard/screenshot.png # скачать файл
```

**iOS Simulator (Xcode):**
```
Xcode → Open Developer Tool → Simulator
xcrun simctl list devices         # список симуляторов
xcrun simctl boot "iPhone 15 Pro" # запустить
xcrun simctl install booted app.app # установить
simctl push booted com.example.app notification.apson # push-уведомление
```

**Разница эмулятор vs реальное устройство:**
```
Эмулятор/Симулятор:
  + Быстрее, бесплатно, любая версия ОС
  - Нет реального сенсора, камеры, gyroscope
  - iOS Simulator не тестирует реальный App Store поведение
  - Производительность отличается от реального железа

Реальное устройство:
  + Точная производительность, все сенсоры
  + Реальные условия (нотификации, батарея)
  - Дорого, ограниченный парк устройств
  → Решение: BrowserStack / Sauce Labs (реальные устройства в облаке)
```

### Перехват трафика: Charles Proxy / Proxyman

```
Настройка:
1. Запустить Charles на компьютере
2. Узнать IP компьютера в локальной сети
3. На телефоне: WiFi → Прокси → IP:8888
4. Установить сертификат Charles на телефон (для HTTPS)

Что можно делать:
  - Просматривать все HTTP/HTTPS запросы приложения
  - Изменять запросы и ответы (Breakpoints)
  - Симулировать медленное соединение (Throttling)
  - Заблокировать конкретный URL (Block List)
  - Перезаписать ответ (Map Local / Rewrite)
```

### Автоматизация: Appium

```python
from appium import webdriver
from appium.options.android import UiAutomator2Options

options = UiAutomator2Options()
options.platform_name = "Android"
options.device_name = "emulator-5554"
options.app = "/path/to/app.apk"
options.app_package = "com.example.app"
options.app_activity = ".MainActivity"

driver = webdriver.Remote("http://127.0.0.1:4723", options=options)

# Найти элемент
el = driver.find_element(AppiumBy.ID, "com.example.app:id/login_button")
el.click()

# Ввод текста
driver.find_element(AppiumBy.ID, "com.example.app:id/email").send_keys("test@example.com")

# Жест swipe
driver.swipe(start_x=500, start_y=1000, end_x=500, end_y=200, duration=300)

driver.quit()
```

### Нативные фреймворки автоматизации

**XCUITest (iOS, Swift):**
```swift
func testLogin() throws {
    let app = XCUIApplication()
    app.launch()

    let emailField = app.textFields["email_input"]
    emailField.tap()
    emailField.typeText("user@example.com")

    app.buttons["login_button"].tap()

    XCTAssertTrue(app.staticTexts["Добро пожаловать"].exists)
}
```

**Espresso (Android, Kotlin):**
```kotlin
@Test
fun testLogin() {
    onView(withId(R.id.email_input))
        .perform(typeText("user@example.com"), closeSoftKeyboard())
    onView(withId(R.id.login_button)).perform(click())
    onView(withText("Добро пожаловать")).check(matches(isDisplayed()))
}
```
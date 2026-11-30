## Мобильное тестирование

### Типы мобильных приложений

| Тип | Описание | Примеры | Инструменты |
| --- | --- | --- | --- |
| **Native** | Написано для конкретной ОС (Swift/ObjC для iOS, Kotlin/Java для Android) | Instagram, WhatsApp | Appium, XCUITest, Espresso |
| **Hybrid** | WebView внутри нативной обёртки (Ionic, React Native, Flutter) | Airbnb, Facebook | Appium + ChromeDriver |
| **PWA** | Прогрессивное веб-приложение, работает в браузере | Starbucks PWA, Twitter Lite | Playwright, Selenium |
| **Cross-platform** | Один код для iOS и Android (Flutter, React Native) | Discord, Tesla | Appium, Detox |

### Специфика тестирования мобильных приложений

#### Уникальные для mobile проверки
```
[ ] Прерывания: звонок, SMS, push-уведомление во время действия
[ ] Переключение между приложениями (background/foreground)
[ ] Поворот экрана (portrait ↔ landscape) — сохранение состояния
[ ] Режим разделённого экрана (split screen)
[ ] Разные размеры экранов: 4" → 7" → планшет
[ ] Тёмная тема (Dark Mode)
[ ] Доступность (VoiceOver/TalkBack)
[ ] Работа без интернета (offline mode, кэш)
[ ] Слабый сигнал (edge, 3G)
[ ] Низкий заряд батареи / режим экономии
[ ] Разрешения (camera, location, contacts) — отказ и предоставление
[ ] Глубокие ссылки (Deep Links): app://screen?id=123
[ ] Push-уведомления: получение, действие, пока приложение закрыто
```

#### Жесты
- Tap, Double Tap, Long Press
- Swipe (влево, вправо, вверх, вниз)
- Pinch (zoom in/out)
- Drag & Drop

### Appium — основы
Appium — open source фреймворк для автоматизации мобильных приложений (iOS + Android).

```python
from appium import webdriver
from appium.options.android import UiAutomator2Options

options = UiAutomator2Options()
options.platform_name = "Android"
options.device_name = "emulator-5554"
options.app = "/path/to/app.apk"

driver = webdriver.Remote("http://localhost:4723", options=options)

# Найти элемент и нажать
element = driver.find_element("id", "com.example:id/login_button")
element.click()
```

### Инструменты мобильного тестирования
| Инструмент | Для чего |
| --- | --- |
| Android Studio Emulator | Эмулятор Android (бесплатно) |
| Xcode Simulator | Симулятор iOS (только macOS) |
| BrowserStack | Реальные устройства в облаке |
| Sauce Labs | Облачная мобильная ферма |
| Charles Proxy | Перехват трафика мобильного приложения |
| Appium Inspector | Поиск локаторов в мобильном UI |

### Матрица устройств
Нельзя тестировать на всех устройствах. Стратегия выбора:
```
1. Топ-5 устройств по аналитике (Firebase Analytics, Mixpanel)
2. Минимальная поддерживаемая версия ОС (Android 10+, iOS 15+)
3. Покрыть: низкий/средний/топовый сегмент
4. Разные производители Android: Samsung, Xiaomi, Google Pixel
```
## Производительность и безопасность мобильных приложений

### Метрики производительности

**Время запуска (Launch Time):**
```
Cold Start — приложение не в памяти (первый запуск):
  iOS:     норма < 400мс до первого кадра
  Android: норма < 500мс до первого кадра

Warm Start — приложение в памяти, свернуто:
  Норма: < 200мс

Hot Start — возврат из фона (быстро):
  Норма: < 100мс
```

**Потребление ресурсов:**
| Метрика | Android (Profiler) | iOS (Instruments) |
| --- | --- | --- |
| CPU | Android Studio Profiler | Xcode Instruments → Time Profiler |
| Память | Memory Profiler | Allocations / Leaks |
| Сеть | Network Profiler | Network |
| Батарея | Battery Historian | Energy Log |
| Рендеринг | GPU Profiler | Core Animation |

**Нормы для мобильных приложений:**
```
[ ] 60 fps при скролле (< 16мс на кадр)
[ ] Нет утечек памяти (Memory растёт и не освобождается)
[ ] Батарея: < 5% за 15 минут активного использования
[ ] Сеть: минимальное количество запросов, сжатие данных
[ ] Размер приложения: < 100 MB (оптимально), < 200 MB (допустимо)
```

### Анализ крашей

```
Android:
  - logcat: adb logcat | grep -i "crash|exception|fatal"
  - Google Play Console → Android Vitals → Crashes & ANR
  - Firebase Crashlytics (stacktrace, устройство, версия ОС)

iOS:
  - Xcode → Window → Devices and Simulators → Logs
  - Xcode Organizer → Crashes
  - Firebase Crashlytics

ANR (Application Not Responding) — Android:
  Приложение не отвечает > 5 секунд (touch events)
  > 10 секунд (background)
  Причина: тяжёлая операция на Main Thread
```

### Тестирование безопасности мобильных приложений

**OWASP Mobile Top 10:**
```
M1 — Improper Credential Usage
  [ ] Пароли не хранятся в открытом виде
  [ ] Токены не в логах, не в URL параметрах

M2 — Inadequate Supply Chain Security
  [ ] Зависимости обновляются, нет CVE

M3 — Insecure Authentication/Authorization
  [ ] Биометрика + пин-код как fallback
  [ ] Jailbreak/Root detection (если критично)

M5 — Insecure Communication
  [ ] HTTPS везде (certificate pinning для банков)
  [ ] Нет HTTP в продакшене

M8 — Security Misconfiguration
  [ ] Нет debug-логов в production сборке
  [ ] Нет тестовых endpoint в production

M9 — Insecure Data Storage
  [ ] Скриншоты запрещены на экранах с ПДн
  [ ] Данные не в открытом виде в SharedPreferences/NSUserDefaults
  [ ] Keychain/Keystore для секретов
```

**Практические проверки:**
```bash
# Android: проверить что в SharedPreferences нет секретов
adb shell cat /data/data/com.example.app/shared_prefs/prefs.xml

# Проверить открытые сетевые соединения
adb shell netstat | grep com.example

# Backup флаг (android:allowBackup)
adb backup -apk -nosystem com.example.app
# Если backup работает — данные доступны без root
```
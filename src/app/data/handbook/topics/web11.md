## WebSocket — тестирование реального времени

### Что такое WebSocket?
Двунаправленное постоянное соединение между клиентом и сервером. В отличие от HTTP (запрос → ответ → закрытие), WebSocket держит соединение открытым.

**Применение:** чаты, онлайн-игры, live-дашборды, коллаборативные редакторы, трекинг курьера.

### WebSocket vs HTTP

| | HTTP | WebSocket |
| --- | --- | --- |
| Соединение | Открывается на каждый запрос | Одно постоянное |
| Инициатор | Только клиент | Клиент и сервер |
| Overhead | Высокий (заголовки каждый раз) | Низкий |
| Latency | Выше | Ниже |

### Handshake — установка соединения
WebSocket начинается как HTTP-запрос с upgrade:
```http
GET /chat HTTP/1.1
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==

HTTP/1.1 101 Switching Protocols
Upgrade: websocket
Connection: Upgrade
```

### Что тестировать в WebSocket

#### Функциональные проверки
```
[ ] Успешное подключение (статус 101)
[ ] Отправка сообщения — получение подтверждения
[ ] Получение сообщения от другого пользователя
[ ] Broadcast: сообщение видят все участники
[ ] Личное сообщение: только адресат видит
[ ] Reconnect: после разрыва соединение восстанавливается
[ ] Heartbeat/Ping-Pong: сервер и клиент обмениваются ping/pong
```

#### Граничные случаи
```
[ ] Очень длинное сообщение (> 65KB)
[ ] Бинарные данные (файл, изображение)
[ ] Одновременно 1000+ подключений
[ ] Сообщение при закрытом соединении
[ ] Авторизация: токен в query параметре (?token=...) или subprotocol
[ ] XSS через WebSocket-сообщения
```

### Инструменты

#### DevTools → Network → WS
- Фильтр: тип "WS"
- Видны все фреймы (входящие ↓ и исходящие ↑)
- Можно смотреть payload каждого сообщения

#### [Postman](https://www.postman.com/) (v10+)
Поддерживает WebSocket. Можно слать и принимать сообщения в GUI.

#### websocat — CLI-клиент
```bash
# Подключиться к WebSocket серверу
websocat ws://localhost:8080/chat

# С авторизацией
websocat -H "Authorization: Bearer token123" ws://api.example.com/ws
```

#### Playwright — автоматизация WebSocket
```javascript
test('WebSocket chat', async ({ page }) => {
  const wsPromise = page.waitForEvent('websocket');
  await page.goto('/chat');
  const ws = await wsPromise;

  // Ждём первое сообщение от сервера
  const frame = await ws.waitForEvent('framereceived');
  expect(JSON.parse(frame.payload)).toHaveProperty('type', 'connected');
});
```
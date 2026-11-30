## OWASP Top 10 для тестировщика (2021)

**A01: Broken Access Control**
- Замените ID в URL на чужой (IDOR)
- Проверьте admin-функции от обычного пользователя

**A02: Cryptographic Failures**
- Проверьте HTTPS везде
- Убедитесь, что пароли хранятся в хешированном виде

**A03: Injection (SQL, Command)**
```sql
' OR '1'='1
admin'--
'; DROP TABLE users;--
```

**A05: Security Misconfiguration**
- Проверьте HTTP-заголовки (X-Frame-Options, CSP)
- Доступны ли страницы отладки на проде?

**A07: Identification & Auth Failures**
- Блокировка после 5 неудачных попыток?
- Брутфорс без ограничений?

**A10: SSRF**
- Подставьте internal URL в поля с URL-адресами

> ⚠️ **Важно:** Тестируйте безопасность только на тестовых системах с явного разрешения!
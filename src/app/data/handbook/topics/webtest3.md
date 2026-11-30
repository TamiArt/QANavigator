## Производительность веб-приложений

### Core Web Vitals (Google, 2024)

Метрики, напрямую влияющие на SEO и пользовательский опыт.

| Метрика | Расшифровка | Хорошо | Нужно улучшить | Плохо |
| --- | --- | --- | --- | --- |
| **LCP** | Largest Contentful Paint — время рендера главного элемента | ≤ 2.5с | 2.5-4с | > 4с |
| **INP** | Interaction to Next Paint — время реакции на взаимодействие | ≤ 200мс | 200-500мс | > 500мс |
| **CLS** | Cumulative Layout Shift — смещение контента | ≤ 0.1 | 0.1-0.25 | > 0.25 |

**Что такое CLS на практике:**
Пользователь нажимает кнопку, в этот момент загружается реклама и кнопка смещается — нажатие попадает на другой элемент. Это CLS-проблема.

### Инструменты измерения

**Lighthouse (встроен в Chrome DevTools):**
```
DevTools → Lighthouse → Generate report
Категории: Performance, Accessibility, Best Practices, SEO

Важно: запускать в режиме Incognito (без расширений)
и с throttling (Simulated throttling = мобильное устройство)
```

**PageSpeed Insights:**
- Реальные данные от пользователей Chrome (CrUX)
- Lab data (симулированные условия)

**WebPageTest (webpagetest.org):**
- Детальный waterfall запросов
- Тест с реальных устройств в разных локациях
- Видео загрузки страницы

### Waterfall анализ

```
DevTools → Network → Waterfall:

Цвета:
  Синий — HTML
  Фиолетовый — CSS
  Жёлтый — JavaScript
  Зелёный — изображения
  Серый — другое (шрифты, видео)

Что искать:
  - Render-blocking resources (JS/CSS до <body>)
  - Долгая TTFB (> 800ms) — проблема на сервере
  - Много запросов — нет bundling
  - Тяжёлые изображения — не сжаты
  - Waterfall «лесенка» — последовательные запросы вместо параллельных
```

### Чеклист производительности

```
[ ] Lighthouse Score Performance ≥ 90 (desktop), ≥ 70 (mobile)
[ ] LCP ≤ 2.5 секунды
[ ] CLS ≤ 0.1
[ ] TTFB (Time to First Byte) ≤ 800мс
[ ] Размер страницы ≤ 3 MB (сжатый)
[ ] Изображения в WebP/AVIF формате
[ ] Изображения с атрибутами width/height (нет CLS)
[ ] JS bundle size ≤ 500 KB (gzipped)
[ ] HTTP/2 или HTTP/3 используется
[ ] Gzip/Brotli сжатие включено на сервере
[ ] Кэширование статики (Cache-Control: max-age=31536000)
[ ] Шрифты с font-display: swap (нет FOUT)
[ ] Lazy loading для изображений вне viewport
```

### Тестирование под нагрузкой (веб)
```
k6 — нагрузочный тест:

import http from 'k6/http';
import { sleep, check } from 'k6';

export let options = {
  vus: 100,           // 100 виртуальных пользователей
  duration: '30s',
};

export default function () {
  let res = http.get('https://example.com');
  check(res, {
    'status 200': (r) => r.status === 200,
    'duration < 500ms': (r) => r.timings.duration < 500,
  });
  sleep(1);
}
```
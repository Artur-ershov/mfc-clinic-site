# МФЦ Клиника — сайт

Редизайн сайта стоматологической клиники «МФЦ Клиника» (Москва).
Awwwards-уровень: WebGL-герой (three.js), плавный скролл (Lenis), анимации (GSAP),
кастомный курсор, тёплая редакционная типографика (Spectral / Manrope / JetBrains Mono).

## Стек
- [Vite](https://vitejs.dev/) — сборка (multi-page: главная, цены, All-on-4)
- three.js · GSAP + ScrollTrigger · Lenis
- Ванильный JS (ES-модули), без фреймворков

## Разработка
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # сборка в dist/
npm run preview  # предпросмотр прод-сборки
```

## Страницы
- `index.html` — главная
- `prices.html` — цены
- `service.html` — All-on-4 / зубы за 1 день

## Деплой
Статическая сборка в `dist/`. Работает на любом статическом хостинге — `base: './'`
делает все пути относительными, поэтому сайт открывается и в корне домена,
и в подпапке (например, GitHub Pages).

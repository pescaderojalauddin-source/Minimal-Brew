# Тёплые лапы 🐾

> Эмоциональный сайт-приют для брошенных собак и кошек. Пет-проект для портфолио на **Angular 17** + **NestJS**.

![status](https://img.shields.io/badge/status-WIP-orange)
![angular](https://img.shields.io/badge/Angular-17-DD0031)
![nestjs](https://img.shields.io/badge/NestJS-10-E0234E)
![prisma](https://img.shields.io/badge/Prisma-5-2D3748)
![tailwind](https://img.shields.io/badge/Tailwind-3-38B2AC)

> Изначально проект собирался как кофейня (бренд `Minimal Brew`). Сейчас он
> отрефакторен в сайт приюта `Тёплые лапы`. Внутренние идентификаторы
> (`apps/frontend`, `@minimal-brew/*`, миграции) сохранены, чтобы коммит-история
> и зависимости работали без боли.

## Что это

Учебный фронтенд-проект с акцентом на UI/UX, анимации и чистый код:

- Полноэкранный hero с параллаксом и стэггер-анимацией.
- Карточки животных с hover-lift, плавным появлением и live-фильтром по виду.
- Анимированные счётчики `1250+ / 980+ / 45` (count-up в момент появления).
- Раздел `Как помочь`: волонтёрство, опека, пожертвование, корм, репост.
- Реалистичная страница доната с пресетами сумм и подпиской.
- Магнитные кнопки, marquee-лента, fly-to-target анимация, View Transitions
  для смены темы, анимированный underline в навигации.
- Тёмная и светлая темы, переключаются мягким кругом из точки клика.
- Никаких длинных тире в текстах: только двоеточия, короткие дефисы и запятые.

## Стек

### Frontend (`apps/frontend`)
- Angular 17 (standalone, signals, View Transitions)
- Tailwind CSS + кастомные RGB-токены (`apps/frontend/src/styles/tokens.css`)
- GSAP (магнитные кнопки, fly-to-target FLIP-анимация)
- Анимационные директивы: `appIntersect`, `appParallax`, `appMagnetic`

### Backend (`apps/backend`)
- NestJS 10, Prisma 5, PostgreSQL 16, Redis 7
- JWT-аутентификация (access + refresh в httpOnly-cookies)
- Swagger на `/api/docs`

### Shared (`packages/shared`)
- Типы TypeScript, общие для фронта и бэка.

## Структура

```
minimal-brew/
├── apps/
│   ├── frontend/              # Angular SPA (Тёплые лапы)
│   └── backend/               # NestJS API
├── packages/
│   └── shared/                # Общие типы
├── docker-compose.yml         # Postgres + Redis (локальная разработка)
├── pnpm-workspace.yaml
└── package.json
```

Подробно по файлам: [`PROJECT_STRUCTURE.md`](./PROJECT_STRUCTURE.md).

## Локальный запуск

### Что должно стоять
- Node **22** (`nvm use`, см. `.nvmrc`)
- **pnpm 9+** (`corepack enable && corepack prepare pnpm@9.15.1 --activate`)
- **Docker Desktop** + Docker Compose
- **Git**

Подробная инструкция для Windows / macOS / Linux: [`LOCAL_SETUP.md`](./LOCAL_SETUP.md).

### 1. Клонировать и установить
```bash
git clone https://github.com/pescaderojalauddin-source/Minimal-Brew.git teplye-lapy
cd teplye-lapy
pnpm install
```

### 2. Переменные окружения
```bash
cp .env.example .env
```

### 3. Поднять Postgres и Redis
```bash
pnpm db:up
```

### 4. Миграции и сидер
```bash
pnpm db:migrate
pnpm db:seed
```

### 5. Запуск (в двух терминалах)
```bash
# терминал 1: бэкенд на http://localhost:3000
pnpm dev:backend

# терминал 2: фронтенд на http://localhost:4200
pnpm dev:frontend
```

Открыть [http://localhost:4200](http://localhost:4200).
API-документация: [http://localhost:3000/api/docs](http://localhost:3000/api/docs).

## Дизайн-система

- **Палитра:** тёплый бежево-кремовый фон, мягкий оранжевый акцент `#C8794A`.
- **Шрифты:** `Fraunces` (заголовки), `Inter` (текст), `JetBrains Mono` (цифры).
- **Шкала отступов:** 4-8-12-16-24-32-48-64-96-128.
- **Радиусы:** 4 / 8 / 16 / 24 / 9999.
- **Тема:** светлая по умолчанию, тёмная переключается через View Transitions.

## Что внутри (анимации)

- Scroll-fade-up для секций через `appIntersect` и Angular Animations.
- Параллакс hero (`appParallax`).
- Magnetic-кнопки (GSAP).
- Marquee-лента в hero.
- Count-up счётчики в секции `О приюте`.
- View Transitions при переключении темы и навигации.
- Stagger-появление карточек в каталоге.
- Pulsing-эффект на кнопке `Помочь` и hover-fill.

## Маршруты

| Путь | Что внутри |
|---|---|
| `/` | Главная: hero, marquee, о приюте, наши подопечные, как помочь, новостная подписка |
| `/animals` | Каталог подопечных с фильтром по виду |
| `/animals/:slug` | Карточка хвостика с историей |
| `/help` | Пять способов помочь: волонтёрство, опека, пожертвование, корм, репост |
| `/stories` | Счастливые истории найденных домов |
| `/donate` | Форма пожертвования с пресетами сумм и подпиской |
| `/about` | О приюте |
| `/author` | Об авторе сайта |
| `/favorites` | Избранные хвостики (заглушка) |
| `/auth/login`, `/auth/register` | Авторизация (заглушка) |
| `/account` | Личный кабинет (заглушка) |
| `/admin` | Админ-панель (заглушка) |

## Деплой

См. [`DEPLOYMENT.md`](./DEPLOYMENT.md): пошаговый деплой на бесплатные тарифы
(Vercel + Railway + Neon + Upstash + Cloudinary + Resend).

## Автор

Андрей Муратов · Краснодар · 2025.
Telegram [@m203ac](https://t.me/m203ac) · `andrey@dev-coder.ru`.

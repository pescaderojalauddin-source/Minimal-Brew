# Project structure

Этот документ объясняет, **что находится в каждой папке/файле проекта и за что он отвечает**. Открывай этот файл, когда не понимаешь, где что искать.

---

## Корень

```
minimal-brew/
├── apps/                       # отдельные приложения (frontend, backend)
├── packages/                   # переиспользуемые пакеты (shared types)
├── docker-compose.yml          # локальные сервисы: Postgres + Redis
├── package.json                # корневые скрипты (build/dev/db:*)
├── pnpm-workspace.yaml         # описание workspace для pnpm
├── .env.example                # шаблон переменных окружения (скопируй в .env)
├── .nvmrc                      # версия Node для nvm
├── .editorconfig               # единый стиль для всех редакторов
├── .prettierrc                 # настройки Prettier
├── .gitignore
├── README.md                   # обзор проекта, quick start
├── PROJECT_STRUCTURE.md        # этот файл
├── DEPLOYMENT.md               # инструкция по деплою на free tier
└── LOCAL_SETUP.md              # что скачать на ПК для локального запуска
```

### Корневые скрипты (`package.json`)
- `pnpm dev:frontend` - запускает Angular dev server (`localhost:4200`)
- `pnpm dev:backend` - запускает NestJS в watch-режиме (`localhost:3000`)
- `pnpm build` - собирает все приложения
- `pnpm db:up` / `pnpm db:down` - поднимает / опускает Postgres + Redis в Docker
- `pnpm db:migrate` - применяет миграции Prisma
- `pnpm db:seed` - засевает БД тестовыми товарами

---

## `packages/shared` - общие типы

```
packages/shared/
├── src/
│   ├── index.ts                # ре-экспорт всего
│   ├── types/
│   │   ├── user.ts             # User, Address, AuthTokens
│   │   ├── product.ts          # Product, ProductVariant, Category, FlavorNote
│   │   ├── order.ts            # Order, OrderItem, Cart, CartItem
│   │   └── index.ts
│   └── enums/
│       └── index.ts            # Role, OrderStatus, ProductType, LoyaltyTier
├── package.json
└── tsconfig.json
```

**Зачем:** не дублировать DTO между frontend и backend. И там, и там импортируется как `@minimal-brew/shared`.

---

## `apps/frontend` - Angular SPA

```
apps/frontend/
├── src/
│   ├── main.ts                 # bootstrap приложения
│   ├── index.html              # корневой HTML
│   ├── styles/
│   │   ├── styles.css          # entry для глобальных стилей + Tailwind
│   │   ├── tokens.css          # CSS variables (палитра, шрифты, радиусы)
│   │   ├── base.css            # reset, базовая типографика
│   │   └── animations.css      # keyframes для глобальных анимаций
│   ├── environments/
│   │   ├── environment.ts
│   │   └── environment.development.ts
│   └── app/
│       ├── app.component.ts    # корневой компонент (router-outlet)
│       ├── app.routes.ts       # верхне-уровневый роутинг
│       ├── app.config.ts       # providers: HttpClient, interceptors, animations
│       ├── core/               # синглтон-сервисы (см. ниже)
│       ├── shared/             # переиспользуемое (см. ниже)
│       ├── layouts/            # layout-компоненты (см. ниже)
│       └── features/           # фичи-страницы (см. ниже)
├── angular.json
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
└── tsconfig.app.json
```

### `src/app/core/` - синглтон-сервисы и инфраструктура
Всё, что **существует в одном экземпляре** на всё приложение.

```
core/
├── auth/
│   ├── auth.service.ts         # бизнес-логика auth (login/register/logout)
│   ├── auth.store.ts           # signal store: current user, isLoggedIn
│   ├── auth.guard.ts           # CanActivate для приватных роутов
│   ├── admin.guard.ts          # CanActivate с проверкой роли ADMIN
│   └── auth.interceptor.ts     # подставляет credentials, обрабатывает 401 → refresh
├── api/
│   ├── api-client.ts           # обёртка над HttpClient (base URL, error mapping)
│   ├── products.api.ts         # типизированные методы /products
│   ├── auth.api.ts             # методы /auth/*
│   ├── orders.api.ts
│   ├── cart.api.ts
│   └── ...
├── theme/
│   └── theme.service.ts        # переключение dark/light с View Transitions API
├── services/
│   ├── toast.service.ts        # глобальные тосты (show/success/error)
│   └── seo.service.ts          # установка <title> и meta-тегов
└── interceptors/
    └── error.interceptor.ts    # глобальная обработка ошибок → toast
```

### `src/app/shared/` - переиспользуемое
Компоненты, директивы и пайпы, которые используются в нескольких фичах.

```
shared/
├── ui/                         # дизайн-система (атомы)
│   ├── button/                 # <ui-button variant="primary|ghost|outline">
│   ├── input/                  # <ui-input> с floating label
│   ├── select/
│   ├── checkbox/
│   ├── modal/                  # обёртка над CDK Overlay
│   ├── drawer/                 # боковая панель (для корзины)
│   ├── skeleton/               # <ui-skeleton> для loading состояний
│   ├── toast/                  # отображение тостов из ToastService
│   ├── badge/
│   ├── tag/
│   └── icon/                   # <ui-icon name="cart"> - SVG-спрайт
├── components/                 # композитные блоки
│   ├── product-card/           # карточка товара в каталоге
│   ├── price/                  # форматирование цены
│   ├── quantity-selector/      # +/- input
│   ├── breadcrumbs/
│   └── empty-state/
├── directives/
│   ├── intersect.directive.ts  # эмиттит событие, когда элемент виден (Intersection Observer)
│   ├── parallax.directive.ts   # параллакс при скролле/mousemove
│   └── ripple.directive.ts     # material-style ripple
├── pipes/
│   ├── price.pipe.ts           # форматирует Decimal → "$12.50"
│   ├── safe-html.pipe.ts
│   └── time-ago.pipe.ts
└── animations/
    ├── fade.animation.ts       # переиспользуемые Angular Animations triggers
    ├── slide.animation.ts
    ├── stagger.animation.ts
    └── route.animation.ts
```

### `src/app/layouts/` - обёртки страниц
Содержат хедер/футер/сайдбар, в которых рендерится контент через `<router-outlet>`.

```
layouts/
├── main-layout/
│   ├── main-layout.component.ts
│   ├── header.component.ts     # лого, навигация, theme toggle, иконка корзины
│   ├── nav.component.ts        # горизонтальная навигация
│   ├── cart-button.component.ts # кнопка корзины с badge
│   └── footer.component.ts
└── admin-layout/
    ├── admin-layout.component.ts
    └── admin-sidebar.component.ts
```

### `src/app/features/` - фичи (страницы)
Каждая фича - изолированный модуль с собственным роутингом, компонентами, сервисами и store.

```
features/
├── home/                       # /
│   ├── home.component.ts
│   └── sections/
│       ├── hero.section.ts     # fullscreen hero с параллаксом
│       ├── about.section.ts
│       ├── featured.section.ts # популярные товары
│       ├── brew-teaser.section.ts
│       └── newsletter.section.ts
│
├── catalog/                    # /menu
│   ├── catalog-page.component.ts
│   ├── components/
│   │   ├── filters.component.ts
│   │   ├── sort.component.ts
│   │   └── product-grid.component.ts
│   ├── catalog.store.ts        # signal store: filters, sort, page
│   └── catalog.routes.ts
│
├── product/                    # /product/:slug
│   ├── product-page.component.ts
│   ├── components/
│   │   ├── gallery.component.ts
│   │   ├── options.component.ts        # выбор размера / помола
│   │   ├── nutrition.component.ts      # КБЖУ для напитков
│   │   └── related.component.ts
│   └── product.routes.ts
│
├── cart/                       # /cart + drawer
│   ├── cart-drawer.component.ts # боковая панель в header
│   ├── cart-page.component.ts   # отдельная страница
│   ├── cart-item.component.ts
│   ├── cart.store.ts            # signal store: items, count, subtotal
│   └── cart.routes.ts
│
├── checkout/                   # /checkout (защищён auth guard)
│   ├── checkout.component.ts
│   ├── steps/
│   │   ├── step-info.component.ts      # email, имя, телефон
│   │   ├── step-delivery.component.ts  # адрес / самовывоз
│   │   └── step-payment.component.ts   # Stripe Elements
│   ├── checkout.store.ts
│   └── checkout.routes.ts
│
├── account/                    # /account/* (защищён)
│   ├── account-layout.component.ts
│   ├── pages/
│   │   ├── profile/            # имя, email, смена пароля
│   │   ├── orders/             # история заказов
│   │   ├── addresses/
│   │   ├── favorites/
│   │   └── loyalty/            # прогресс по уровням
│   └── account.routes.ts
│
├── auth/                       # /auth/login, /auth/register
│   ├── login.component.ts
│   ├── register.component.ts
│   ├── forgot-password.component.ts
│   └── auth.routes.ts
│
├── brew-guide/                 # /brew-guide
│   ├── brew-guide.component.ts
│   ├── method-page.component.ts
│   └── brew-guide.routes.ts
│
├── origins/                    # /origins (интерактивная карта)
│   └── origins.component.ts
│
├── quiz/                       # /quiz (персонажный квиз)
│   └── quiz.component.ts
│
└── admin/                      # /admin/* (защищён admin guard)
    ├── admin-layout.component.ts
    ├── pages/
    │   ├── dashboard/          # статистика
    │   ├── products/           # CRUD товаров
    │   ├── orders/             # управление заказами
    │   └── customers/
    └── admin.routes.ts
```

---

## `apps/backend` - NestJS API

```
apps/backend/
├── src/
│   ├── main.ts                 # bootstrap: globals, CORS, Swagger
│   ├── app.module.ts           # корневой модуль с импортом всех фичей
│   ├── config/
│   │   └── env.validation.ts   # zod-валидация .env переменных
│   ├── common/                 # переиспользуемая инфраструктура (см. ниже)
│   ├── prisma/
│   │   ├── prisma.module.ts    # глобальный модуль с PrismaService
│   │   └── prisma.service.ts   # extends PrismaClient + onModuleInit
│   └── modules/                # бизнес-модули (см. ниже)
├── prisma/
│   ├── schema.prisma           # модель БД (см. секцию)
│   ├── migrations/             # сгенерированные миграции
│   └── seed.ts                 # засев БД 15-20 товарами
├── package.json
├── nest-cli.json
├── tsconfig.json
└── tsconfig.build.json
```

### `src/common/` - инфраструктура
Всё, что используется во многих модулях.

```
common/
├── decorators/
│   ├── current-user.decorator.ts   # @CurrentUser() - достаёт user из request
│   ├── public.decorator.ts         # @Public() - отмечает endpoint как открытый
│   └── roles.decorator.ts          # @Roles('ADMIN')
├── guards/
│   ├── jwt-auth.guard.ts           # глобальный: пропускает только с валидным JWT
│   └── roles.guard.ts              # проверяет роль (используется с @Roles)
├── interceptors/
│   ├── logging.interceptor.ts      # логи запросов
│   └── transform.interceptor.ts    # обёртка ответа { data, meta }
├── filters/
│   └── http-exception.filter.ts    # унифицированный формат ошибок
└── pipes/
    └── parse-cuid.pipe.ts          # валидирует CUID в URL
```

### `src/modules/` - бизнес-модули
Каждый модуль = controller + service + DTO. Изолирован, имеет одну ответственность.

```
modules/
├── auth/
│   ├── auth.module.ts
│   ├── auth.controller.ts          # POST /auth/register, /login, /refresh, /logout, GET /me
│   ├── auth.service.ts             # хэширование пароля, выдача токенов
│   ├── strategies/
│   │   ├── jwt.strategy.ts         # Passport strategy для access token
│   │   └── jwt-refresh.strategy.ts # для refresh token
│   └── dto/
│       ├── register.dto.ts
│       └── login.dto.ts
│
├── users/
│   ├── users.module.ts
│   ├── users.service.ts            # CRUD пользователей
│   ├── users.controller.ts         # /users/me, /users/:id (admin)
│   └── dto/
│
├── products/
│   ├── products.module.ts
│   ├── products.controller.ts      # GET /products, /products/:slug, admin CRUD
│   ├── products.service.ts         # filtering, search, pagination
│   └── dto/
│       ├── create-product.dto.ts
│       ├── update-product.dto.ts
│       └── filter-products.dto.ts  # query params
│
├── categories/
│   ├── categories.module.ts
│   ├── categories.controller.ts    # GET /categories (tree), admin CRUD
│   ├── categories.service.ts
│   └── dto/
│
├── cart/
│   ├── cart.module.ts
│   ├── cart.controller.ts          # GET /cart, POST /cart/items, ...
│   ├── cart.service.ts             # add/remove/update items, apply promo
│   └── dto/
│
├── orders/
│   ├── orders.module.ts
│   ├── orders.controller.ts        # POST /orders, GET /orders (мои), admin endpoints
│   ├── orders.service.ts           # создание заказа из корзины, смена статуса
│   ├── orders.gateway.ts           # WebSocket для real-time обновлений
│   └── dto/
│
├── payments/
│   ├── payments.module.ts
│   ├── payments.controller.ts      # POST /payments/intent
│   ├── webhook.controller.ts       # POST /payments/webhook (Stripe)
│   ├── stripe.service.ts           # обёртка над Stripe SDK
│   └── dto/
│
├── uploads/
│   ├── uploads.module.ts
│   ├── uploads.controller.ts       # POST /uploads/image (admin)
│   └── uploads.service.ts          # загрузка в Cloudinary / S3
│
├── loyalty/
│   ├── loyalty.module.ts
│   └── loyalty.service.ts          # начисление points, повышение уровня
│
└── email/
    ├── email.module.ts
    ├── email.service.ts            # Resend API
    └── templates/                  # HTML-шаблоны писем
```

### `prisma/schema.prisma` - модель БД
Содержит все таблицы:

- **User** - пользователь, роль (USER/ADMIN), points, loyaltyTier
- **RefreshToken** - токены для refresh flow
- **Address** - адреса доставки пользователя
- **Category** - категории с вложенностью
- **Product** - товар (напиток / зерно / оборудование), origin, flavorNotes
- **ProductOption** - опции (размер, помол)
- **ProductVariant** - конкретный SKU с ценой и остатком
- **Cart** + **CartItem** - корзина (если хранится на бэке)
- **Order** + **OrderItem** - заказы
- **Promo** - промокоды
- **Favorite** - избранное
- **Review** - отзывы (рейтинг + текст)
- **Subscription** - подписка на регулярную доставку кофе

---

## Поток данных (типичный запрос)

Пример: пользователь добавляет товар в корзину.

```
[Frontend]                                    [Backend]
ProductPage clicks "Add to cart"
  │
  ▼
CartStore.add(variantId, qty)
  │
  ▼
CartApi.addItem() ──── POST /cart/items ───▶ CartController.add()
                                                │
                                                ▼
                                            CartService.add()
                                                │
                                                ▼
                                            PrismaService (DB)
                                                │
                                       ◀────────┘
  │ ◀── { items: [...] }
  ▼
CartStore.items.set(...)
  │
  ▼ (signal triggers)
Header cart badge re-renders
GSAP FLIP animation (product flies to cart)
ToastService.success("Added to cart")
```

---

## Где что искать (cheat sheet)

| Задача | Куда смотреть |
|---|---|
| Изменить палитру / шрифты | `apps/frontend/src/styles/tokens.css` |
| Добавить новую страницу | Создай папку в `apps/frontend/src/app/features/<name>/` + добавь маршрут в `app.routes.ts` |
| Добавить новое API-поле | (1) Prisma schema → migrate, (2) DTO в `apps/backend/src/modules/.../dto/`, (3) тип в `packages/shared/`, (4) использовать на фронте |
| Поменять текст хедера / футера | `apps/frontend/src/app/layouts/main-layout/` |
| Изменить анимацию появления секций | `apps/frontend/src/app/shared/directives/intersect.directive.ts` + CSS в секции |
| Добавить новый JWT-protected endpoint | Создай метод в controller, по умолчанию защищён глобальным `JwtAuthGuard`. Для публичного - добавь `@Public()` |
| Засеять новые товары | `apps/backend/prisma/seed.ts` → `pnpm db:seed` |
| Запустить только бэк / только фронт | `pnpm dev:backend` / `pnpm dev:frontend` |
| Открыть Prisma Studio (UI для БД) | `pnpm db:studio` |

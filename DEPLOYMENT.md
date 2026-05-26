# Deployment guide

Инструкция по деплою Minimal Brew на **free-tier сервисы**. Цель - собрать рабочий стенд бесплатно (или почти).

## Архитектура

```
                      ┌─────────────────────┐
                      │    User browser     │
                      └──────────┬──────────┘
                                 │ HTTPS
                                 ▼
                 ┌────────────────────────────┐
                 │   Vercel (Angular SPA)     │   ← static / edge
                 │   https://minimal-brew.... │
                 └─────────────┬──────────────┘
                               │ HTTPS (CORS)
                               ▼
                 ┌────────────────────────────┐
                 │  Railway (NestJS API)      │
                 │  https://api.minimal-brew. │
                 └─┬────────┬──────────┬──────┘
                   │        │          │
        ┌──────────┘  ┌─────┘     ┌────┴────┐
        ▼             ▼           ▼         ▼
   ┌────────┐   ┌──────────┐ ┌────────┐ ┌────────┐
   │  Neon  │   │ Upstash  │ │Cloud.. │ │ Resend │
   │  (PG)  │   │ (Redis)  │ │(images)│ │(email) │
   └────────┘   └──────────┘ └────────┘ └────────┘

                 (Stripe для платежей - test mode)
```

| Сервис | Что хостит | Free tier лимит | Платная альтернатива |
|---|---|---|---|
| **Vercel** | Angular SPA | Unlimited static deploys | $20/мес pro |
| **Railway** | NestJS API | $5 кредитов / мес* | $5/мес hobby |
| **Neon** | PostgreSQL | 0.5 GB storage, 100 ч/мес compute | $19/мес |
| **Upstash** | Redis | 10K команд/день | Pay-per-request |
| **Cloudinary** | Images | 25 credits/мес, 25 GB storage | от $89/мес |
| **Resend** | Email | 3000 писем/мес | $20/мес |
| **Stripe** | Payments | Test mode бесплатно навсегда | Комиссия в live |

\* Railway: после $5 trial требуется привязка карты. Альтернатива - **Render** (есть free web service, но засыпает после 15 мин неактивности).

---

## Шаг 0 - Подготовка

1. Создай аккаунт на **GitHub** (если ещё нет) и запушь репозиторий.
2. Зарегистрируйся на всех сервисах ниже (везде есть signup через GitHub):
   - [Vercel](https://vercel.com)
   - [Railway](https://railway.app) (или [Render](https://render.com))
   - [Neon](https://neon.tech)
   - [Upstash](https://upstash.com)
   - [Cloudinary](https://cloudinary.com)
   - [Resend](https://resend.com)
   - [Stripe](https://stripe.com) - в test mode

---

## Шаг 1 - База данных: Neon (PostgreSQL)

1. Залогинься в [Neon](https://console.neon.tech).
2. **Create Project** → выбери регион ближе к Railway (например, `eu-central-1`).
3. На дашборде проекта найди **Connection string**. Выглядит так:
   ```
   postgresql://user:pass@ep-xxx.eu-central-1.aws.neon.tech/neondb?sslmode=require
   ```
4. **Скопируй её - это будет `DATABASE_URL` для бэка.**
5. **Опционально:** создай отдельный branch для production, чтобы dev не мешал prod.

> 💡 Neon serverless = база засыпает при простое, первый запрос после паузы ~500мс холодный.

---

## Шаг 2 - Redis: Upstash

1. Зайди на [Upstash Console](https://console.upstash.com).
2. **Create Database** → имя `minimal-brew-redis`, regio ближе к API, тип **Regional** (не Global), TLS включи.
3. На странице БД скопируй **`UPSTASH_REDIS_REST_URL`** или **`REDIS_URL`** (стандартный с паролем).
   ```
   rediss://default:xxxxxxxx@global-xxx.upstash.io:6380
   ```
4. **Сохрани - это `REDIS_URL`.**

---

## Шаг 3 - Хранилище картинок: Cloudinary

1. Зайди на [Cloudinary Console](https://console.cloudinary.com).
2. На главной странице найди **Cloud Name**, **API Key**, **API Secret**.
3. Сохрани:
   ```
   CLOUDINARY_CLOUD_NAME=xxxxx
   CLOUDINARY_API_KEY=xxxxx
   CLOUDINARY_API_SECRET=xxxxx
   ```
4. (Опционально) создай **Upload preset** в Settings → Upload → "Add upload preset" в режиме `Signed`. Сохрани имя пресета.

---

## Шаг 4 - Email: Resend

1. Зарегистрируйся на [Resend](https://resend.com).
2. **Domains** → добавь свой домен (можно купить на Namecheap, ~$10/год). Если домена нет - пиши с дефолтного `onboarding@resend.dev` (только в тесте).
3. Подтверди DNS-записи (TXT, MX, DKIM).
4. **API Keys** → создай ключ.
5. Сохрани:
   ```
   RESEND_API_KEY=re_xxxxxxxxxx
   RESEND_FROM="hello@yourdomain.com"
   ```

---

## Шаг 5 - Платежи: Stripe (test mode)

1. Зарегистрируйся на [Stripe](https://stripe.com).
2. В **Dashboard** убедись, что включён **TEST MODE** (тумблер вверху).
3. **Developers → API keys**:
   - **Secret key** (`sk_test_...`) - сохрани как `STRIPE_SECRET_KEY`.
   - **Publishable key** (`pk_test_...`) - будет использоваться на фронте.
4. Webhook (настроим после деплоя бэка):
   - **Developers → Webhooks** → **Add endpoint**
   - URL: `https://api.yourdomain.com/payments/webhook` (или Railway URL)
   - События: `payment_intent.succeeded`, `payment_intent.payment_failed`
   - Скопируй **Signing secret** (`whsec_...`) → `STRIPE_WEBHOOK_SECRET`

> 💡 Тестовые карты: **4242 4242 4242 4242** (success), **4000 0000 0000 9995** (declined).

---

## Шаг 6 - Деплой бэкенда: Railway

### Вариант A - Railway

1. Зайди на [Railway](https://railway.app) → **New Project → Deploy from GitHub repo**.
2. Выбери репозиторий.
3. Railway автоматически создаст сервис. **Settings → Root Directory** установи `apps/backend`.
4. **Build settings:**
   - Build command: `pnpm install --frozen-lockfile && pnpm prisma:generate && pnpm build`
   - Start command: `pnpm prisma:migrate:deploy && pnpm start:prod`
5. **Variables** - добавь все env vars из `.env.example`:
   ```
   NODE_ENV=production
   DATABASE_URL=<из Neon>
   REDIS_URL=<из Upstash>
   JWT_ACCESS_SECRET=<сгенерируй: openssl rand -hex 32>
   JWT_REFRESH_SECRET=<сгенерируй: openssl rand -hex 32>
   JWT_ACCESS_TTL=15m
   JWT_REFRESH_TTL=7d
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_WEBHOOK_SECRET=whsec_... (позже)
   RESEND_API_KEY=re_...
   RESEND_FROM=hello@yourdomain.com
   CLOUDINARY_CLOUD_NAME=...
   CLOUDINARY_API_KEY=...
   CLOUDINARY_API_SECRET=...
   FRONTEND_URL=https://minimal-brew.vercel.app  (пока Vercel не задеплоен - поставь временно *)
   PORT=3000
   ```
6. **Generate domain** → получишь URL типа `https://minimal-brew-production-xxxx.up.railway.app`.
7. **Custom domain** (опц.) → `api.yourdomain.com`, добавь CNAME.

### Вариант B - Render (если Railway недоступен)

1. [Render Dashboard](https://dashboard.render.com) → **New → Web Service**.
2. Connect repo, **Root Directory** = `apps/backend`.
3. Runtime: Node, build/start commands те же, что выше.
4. Plan: Free.
5. Environment variables - те же.

> ⚠️ Render Free засыпает после 15 мин неактивности. Первый запрос будет ~30 сек.

---

## Шаг 7 - Деплой фронтенда: Vercel

1. [Vercel Dashboard](https://vercel.com/dashboard) → **Add New → Project** → import GitHub repo.
2. **Configure project:**
   - Framework Preset: **Angular**
   - Root Directory: `apps/frontend`
   - Build command: `pnpm install --frozen-lockfile && pnpm build`
   - Output directory: `dist/frontend/browser`
   - Install command: `pnpm install`
3. **Environment variables:**
   ```
   NG_APP_API_URL=https://<твой-railway-url>
   NG_APP_STRIPE_PUBLISHABLE_KEY=pk_test_...
   ```
4. **Deploy** → получишь URL `https://<your-project>.vercel.app`.
5. **Custom domain** (опц.) → `minimal-brew.yourdomain.com`.

> 💡 Vercel дополнительно дает превью-деплои на каждый PR - удобно ревьюить изменения.

---

## Шаг 8 - Связать всё вместе

1. **На бэке** обнови `FRONTEND_URL` на реальный Vercel URL → бэк перезапустится с правильным CORS.
2. **В Stripe** обнови URL webhook на реальный Railway URL.
3. **На фронте** проверь, что `NG_APP_API_URL` указывает на Railway.
4. Открой свой Vercel URL - должно работать.

---

## Шаг 9 - Миграции и сид в production

После первого деплоя бэка нужно прогнать миграции и (опц.) засеять товары.

### Миграции
Они применяются автоматически на старте, если в start command стоит `pnpm prisma:migrate:deploy`. Если что - можно вручную:
```bash
# из Railway: Settings → Shell
pnpm prisma migrate deploy
```

### Сид (только первый раз)
```bash
pnpm prisma db seed
```

После этого создай админ-пользователя - можно через Prisma Studio или curl на endpoint регистрации, а затем вручную поменять роль:
```sql
UPDATE "User" SET role = 'ADMIN' WHERE email = 'admin@example.com';
```

---

## Шаг 10 - Custom domain (опционально)

1. Купи домен на [Namecheap](https://www.namecheap.com) (~$10/год) или [Cloudflare](https://www.cloudflare.com/products/registrar/).
2. **Frontend (Vercel):**
   - Vercel → Project → **Domains** → add `minimal-brew.com`
   - В DNS-регистраторе добавь CNAME / A-record, который покажет Vercel.
3. **Backend (Railway):**
   - Railway → Service → **Settings → Networking → Custom Domain** → `api.minimal-brew.com`
   - В DNS добавь CNAME.
4. **Resend:** добавь домен в Resend, подтверди DNS (TXT, MX, DKIM).

---

## Проверочный чек-лист

После деплоя пройдись по списку:

- [ ] Открывается главная: `https://your-frontend.vercel.app`
- [ ] Каталог показывает товары (значит, бэк и БД работают)
- [ ] Регистрация / логин (значит, JWT работает, CORS настроен)
- [ ] Корзина добавляет товары
- [ ] Чекаут открывается, Stripe Elements рендерится
- [ ] Тестовая оплата картой 4242 4242 4242 4242 проходит
- [ ] Письмо о заказе пришло (Resend)
- [ ] Картинка товара загружается в админке (Cloudinary)
- [ ] Swagger открыт: `https://your-api.railway.app/api/docs`
- [ ] Lighthouse score > 90 для главной (Vercel автоматически проверяет)

---

## Поддержка проекта

### Логи

- **Vercel:** Dashboard → Project → Deployments → клик на деплой → **Logs**
- **Railway:** Dashboard → Service → **Deployments** → клик → **Logs**
- **Neon:** Dashboard → Project → **Monitoring**
- **Upstash:** Dashboard → DB → **Stats**

### Бэкапы

- **Neon** автоматически делает point-in-time снимки (7 дней на free tier). Можно создать branch на любой timestamp.
- Для критичных данных настрой ручной экспорт раз в неделю:
  ```bash
  pg_dump $DATABASE_URL > backup-$(date +%Y%m%d).sql
  ```

### Мониторинг

Минимум - **Sentry** (free tier 5K событий/мес):
1. Создай project в Sentry для Angular и для NestJS.
2. Установи `@sentry/angular` и `@sentry/nestjs`.
3. Добавь DSN в env vars.

---

## Удешевление / альтернативы

| Если | Альтернатива |
|---|---|
| Railway free tier истёк | **Render** (free web service, но с холодным стартом) или **Fly.io** ($5 credits/мес) |
| Neon free tier мал | **Supabase** (Postgres + auth + storage, free 500 MB) |
| Vercel ограничения | **Netlify** (аналогично) или **Cloudflare Pages** |
| Resend дорого | **Brevo (ex-Sendinblue)** - 300 писем/день free |
| Cloudinary мало | **ImageKit** - 20 GB storage free |

---

## Troubleshooting

**Бэк не отвечает / 502:**
- Проверь логи Railway. Часто причина - отсутствие env переменной.
- Проверь, что `start` команда корректна и `PORT` env var передаётся.

**CORS error на фронте:**
- В бэке убедись, что `FRONTEND_URL` env var совпадает с реальным URL фронта (без слэша в конце).
- В `main.ts` бэка должно быть `app.enableCors({ origin: process.env.FRONTEND_URL, credentials: true })`.

**Prisma не может подключиться к Neon:**
- Убедись, что в `DATABASE_URL` есть `?sslmode=require`.
- Для serverless Neon с pgbouncer добавь `&pgbouncer=true&connection_limit=1`.

**Stripe webhook возвращает 400:**
- Webhook signing secret в Railway должен совпадать с тем, что в Stripe Dashboard.
- В контроллере webhook'а **не** парсь body как JSON - нужен raw body (см. NestJS docs).

**View Transitions API не работает:**
- Это chrome-only фича. На Safari/Firefox нужен fallback (просто без анимации).

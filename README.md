# Minimal Brew ☕

> A minimalist specialty coffee e-commerce. Built as a full-stack pet project with **Angular** + **NestJS**.

![status](https://img.shields.io/badge/status-WIP-orange)
![angular](https://img.shields.io/badge/Angular-17-DD0031)
![nestjs](https://img.shields.io/badge/NestJS-10-E0234E)
![prisma](https://img.shields.io/badge/Prisma-5-2D3748)
![tailwind](https://img.shields.io/badge/Tailwind-3-38B2AC)

---

## ✨ What it is

Minimal Brew is a learning project that demonstrates a complete full-stack e-commerce flow:

- **Beautiful, minimalist UI** with smooth animations (parallax, scroll-triggered, FLIP, view transitions)
- **Specialty coffee theme** — beans with origins/flavor notes, brew guides, subscriptions
- **Full e-commerce flow** — catalog → product → cart → multi-step checkout → Stripe payment → order tracking
- **Auth with JWT + refresh tokens** stored in `httpOnly` cookies
- **Admin panel** for managing products and orders
- **Dark / light theme** with view-transition animation
- **Free-tier friendly deploy** — Vercel + Railway + Neon + Upstash + Cloudinary + Resend

## 🧱 Tech stack

### Frontend (`apps/frontend`)
- **Angular 17+** — standalone components, signals
- **Tailwind CSS** — utility-first styling
- **GSAP** — advanced animations (FLIP, scroll-trigger)
- **Lottie** (`ngx-lottie`) — animated illustrations
- **Angular CDK** — drawer, overlay, drag&drop

### Backend (`apps/backend`)
- **NestJS 10** — modular, DI-driven backend
- **Prisma 5** — type-safe ORM
- **PostgreSQL 16** — primary database
- **Redis** — cache + BullMQ queues
- **Passport + JWT** — authentication
- **Stripe** — payments (test mode)
- **Resend** — transactional email
- **Swagger** — auto-generated API docs at `/api/docs`

### Shared (`packages/shared`)
- TypeScript types and enums shared between frontend and backend

## 📁 Repository layout

```
minimal-brew/
├── apps/
│   ├── frontend/              # Angular SPA
│   └── backend/               # NestJS API
├── packages/
│   └── shared/                # Shared TS types
├── docker-compose.yml         # Postgres + Redis (local dev)
├── pnpm-workspace.yaml
└── package.json
```

See [`PROJECT_STRUCTURE.md`](./PROJECT_STRUCTURE.md) for a full file-by-file breakdown of what each directory and file is responsible for.

## 🚀 Quick start (local dev)

### Prerequisites
- Node **22** (use `nvm use` — see `.nvmrc`)
- **pnpm 9+** (`corepack enable && corepack prepare pnpm@9.15.1 --activate`)
- **Docker Desktop** + Docker Compose
- **Git**

> First time setting up a dev machine? See [`LOCAL_SETUP.md`](./LOCAL_SETUP.md) — step-by-step install instructions for Windows, macOS and Linux.

### 1. Clone and install
```bash
git clone https://github.com/<your-user>/minimal-brew.git
cd minimal-brew
pnpm install
```

### 2. Set up env vars
```bash
cp .env.example .env
# edit .env if you want — defaults work for local dev
```

### 3. Start Postgres + Redis
```bash
pnpm db:up
```

### 4. Run migrations and seed sample products
```bash
pnpm db:migrate
pnpm db:seed
```

### 5. Run apps (in two terminals)
```bash
# terminal 1 — backend at http://localhost:3000
pnpm dev:backend

# terminal 2 — frontend at http://localhost:4200
pnpm dev:frontend
```

Open [http://localhost:4200](http://localhost:4200).

API docs (Swagger) — [http://localhost:3000/api/docs](http://localhost:3000/api/docs).

## 🎨 Design system

- **Colors:** warm beige / coffee / cream palette + single `#C8794A` accent. Full token set in `apps/frontend/src/styles/tokens.css`.
- **Type:** `Fraunces` (headings) + `Inter` (body) + `JetBrains Mono` (numbers).
- **Spacing scale:** 4-8-12-16-24-32-48-64-96-128.
- **Radius:** 4 / 8 / 16 / 9999.
- **Theme:** dark / light, toggled with View Transitions API.

## ✨ Animation techniques

- **Scroll-triggered fade-up** for sections (Intersection Observer + Angular Animations)
- **Parallax** on hero (`appParallax` directive + scroll listener)
- **FLIP "fly-to-cart"** for "Add to cart" (GSAP `Flip` plugin)
- **View transitions** for theme switch and route transitions
- **Stagger animations** for catalog cards
- **Skeleton loaders** instead of spinners
- **Lottie** on success / empty states

## 🗺️ Roadmap

See [`minimal-brew-plan.md`](./minimal-brew-plan.md) (or the original plan) for the full sprint roadmap.

Current status: **Sprint 0–1 in progress** (monorepo scaffolding + design system + home page).

- [x] Sprint 0 — Monorepo, Docker, Prisma, Tailwind, tokens
- [x] Sprint 1 — Home page, hero, header, footer, dark theme
- [ ] Sprint 2 — Catalog + product page
- [ ] Sprint 3 — Auth + cart
- [ ] Sprint 4 — Checkout + Stripe
- [ ] Sprint 5 — Account
- [ ] Sprint 6 — Brew Guide, Origins map, Quiz
- [ ] Sprint 7 — Admin panel
- [ ] Sprint 8 — Polish + deploy

## 🚢 Deploy

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for step-by-step deployment to free-tier services:

| Service | Platform |
|---|---|
| Frontend (Angular) | **Vercel** |
| Backend (NestJS) | **Railway** |
| PostgreSQL | **Neon** |
| Redis | **Upstash** |
| Images | **Cloudinary** |
| Email | **Resend** |
| Payments | **Stripe** (test mode) |

## 📜 License

MIT — feel free to use this as a learning reference for your own portfolio project.

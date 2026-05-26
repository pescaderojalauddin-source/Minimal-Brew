# Local Setup - что установить на ПК, чтобы запустить Minimal Brew

Этот документ - пошаговая инструкция «с нуля»: какие программы скачать, в каком порядке поставить и как проверить, что всё работает. Подходит для Windows, macOS и Linux.

После установки переходи к [README.md](./README.md#быстрый-старт) - там команды для запуска самого проекта.

---

## TL;DR - что вообще нужно

| Программа     | Зачем                                       | Минимальная версия |
| ------------- | ------------------------------------------- | ------------------ |
| **Node.js**   | Запуск Angular и NestJS, всё на JavaScript  | **v22.x**          |
| **pnpm**      | Менеджер пакетов (быстрее и удобнее npm)    | **9.x**            |
| **Git**       | Клонировать репозиторий                     | любой свежий       |
| **Docker**    | Локальный PostgreSQL + Redis в один клик    | **20+**            |
| **VS Code**   | Редактор кода (не обязателен, но удобен)    | свежий             |

Дальше - детали по каждой ОС.

---

## 1. Node.js (v22)

Node.js - это среда выполнения JavaScript на твоём компьютере. Без него ничего не запустится.

> Мы используем версию **22** (LTS). В корне репозитория лежит файл `.nvmrc` со строкой `22` - это подсказка для версионных менеджеров.

### Windows

Самый простой способ - поставить **nvm-windows** (умеет переключать версии):
1. Скачай инсталлятор: <https://github.com/coreybutler/nvm-windows/releases> → `nvm-setup.exe`.
2. Установи. Открой **новый** PowerShell и выполни:
   ```powershell
   nvm install 22
   nvm use 22
   node -v   # должно показать v22.x.x
   ```

Альтернатива (без nvm): <https://nodejs.org/en/download> → скачай LTS-инсталлятор и поставь.

### macOS

Через **nvm** (рекомендуется):
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
# перезапусти терминал
nvm install 22
nvm use 22
node -v
```

Или через **Homebrew**:
```bash
brew install node@22
```

### Linux (Ubuntu/Debian)

Через **nvm** (рекомендуется):
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
source ~/.bashrc
nvm install 22
nvm use 22
node -v
```

---

## 2. pnpm (v9)

Это менеджер пакетов - он скачивает зависимости проекта. У нас monorepo, и pnpm работает с ним намного лучше, чем npm.

После установки Node.js включи **corepack** (встроен в Node) - он сам подтянет нужную версию pnpm:

```bash
corepack enable
corepack prepare pnpm@9.15.1 --activate
pnpm -v   # должно показать 9.15.x
```

Если по какой-то причине corepack не сработал - установи pnpm напрямую:

```bash
npm install -g pnpm@9.15.1
```

---

## 3. Git

Без него не получится клонировать репозиторий с GitHub.

- **Windows:** <https://git-scm.com/download/win> → скачай и поставь со стандартными настройками.
- **macOS:** уже встроен. Проверь: `git --version`. Если нет - `xcode-select --install` или `brew install git`.
- **Linux:** `sudo apt install git` (Ubuntu/Debian) или `sudo dnf install git` (Fedora).

После установки клонируй проект:
```bash
git clone https://github.com/pescaderojalauddin-source/Minimal-Brew.git
cd Minimal-Brew
```

---

## 4. Docker Desktop (для PostgreSQL + Redis)

В проекте есть `docker-compose.yml`, который поднимает базу данных и Redis одной командой. Без Docker пришлось бы ставить Postgres и Redis вручную - это долго и больно.

### Windows / macOS

Скачай **Docker Desktop**: <https://www.docker.com/products/docker-desktop>.

- На Windows понадобится включить **WSL 2** - инсталлятор подскажет, как это сделать.
- На macOS - просто перетащи `.app` в Applications.

После установки запусти Docker Desktop (значок в трее / меню-баре должен стать зелёным) и проверь:
```bash
docker --version
docker compose version
```

### Linux

Поставь Docker Engine + plugin для compose:
```bash
sudo apt update
sudo apt install -y docker.io docker-compose-plugin
sudo systemctl enable --now docker
sudo usermod -aG docker $USER
# перезайди в систему, чтобы группа применилась
```

Проверка: `docker run --rm hello-world`.

---

## 5. VS Code (рекомендуется, но не обязательно)

Скачай: <https://code.visualstudio.com/>.

Полезные расширения для этого проекта (через `Ctrl+Shift+X`):

| Расширение                        | Зачем                                |
| --------------------------------- | ------------------------------------ |
| **Angular Language Service**      | Подсветка и автокомплит в шаблонах   |
| **Tailwind CSS IntelliSense**     | Подсказки классов Tailwind           |
| **ESLint**                        | Лайв-линт TypeScript                 |
| **Prettier - Code formatter**     | Автоформатирование при сохранении    |
| **Prisma**                        | Подсветка `schema.prisma`            |
| **EditorConfig for VS Code**      | Подхватывает наш `.editorconfig`     |

В `.vscode/settings.json` (можешь создать у себя) рекомендую:
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[typescript]": { "editor.defaultFormatter": "esbenp.prettier-vscode" },
  "[html]": { "editor.defaultFormatter": "esbenp.prettier-vscode" }
}
```

---

## 6. Проверка, что всё установлено

В терминале выполни последовательно:

```bash
node -v          # v22.x.x
pnpm -v          # 9.15.x
git --version    # любая свежая
docker --version # 20+
docker compose version
```

Если все четыре команды отвечают версиями - можно идти к README.md и запускать проект.

---

## 7. Запуск проекта (для справки)

После клонирования и установки всех инструментов:

```bash
cd Minimal-Brew
pnpm install            # ставим все зависимости

cp .env.example .env    # настройки окружения
                        # на Windows PowerShell: Copy-Item .env.example .env

pnpm db:up              # поднимаем PostgreSQL + Redis в Docker
pnpm db:migrate         # создаём таблицы
pnpm db:seed            # заливаем тестовые товары и админа

# в одной вкладке терминала:
pnpm dev:backend        # http://localhost:3000  (Swagger на /api/docs)

# в другой вкладке:
pnpm dev:frontend       # http://localhost:4200
```

Если что-то не запускается - смотри секцию **Troubleshooting** ниже.

---

## 8. Troubleshooting

### `pnpm: command not found`
Не сделан `corepack enable`. Выполни `corepack enable && corepack prepare pnpm@9.15.1 --activate`, открой **новый** терминал.

### `Cannot connect to the Docker daemon`
Docker Desktop не запущен (Windows/macOS) - открой его. На Linux: `sudo systemctl start docker` и перезайди в систему, если только что добавил себя в группу `docker`.

### `Error: P1001: Can't reach database server at localhost:5432`
База не поднята. Запусти `pnpm db:up` и подожди 5–10 секунд, пока Postgres стартует.

### Порт `4200` или `3000` уже занят
Найди процесс и убей его:
- **macOS/Linux:** `lsof -i :4200` → `kill <PID>`
- **Windows:** `netstat -ano | findstr :4200` → `taskkill /PID <PID> /F`

Или измени порт в `package.json` (`dev:frontend`) / `.env` (`PORT=` для бэка).

### Angular CLI спрашивает про аналитику
При первом запуске может появиться вопрос `Would you like to share pseudonymous usage data...`. Отвечай `N` или один раз выполни:
```bash
pnpm exec ng analytics disable
```

### На Windows ошибка про длинные пути
Включи поддержку длинных путей одной командой в PowerShell (от админа):
```powershell
git config --system core.longpaths true
```

### Версия Node не совпадает с `.nvmrc`
Если используешь `nvm` - в корне проекта выполни `nvm use`. Если установлен `node@20` глобально - поставь 22 (см. раздел 1).

---

Готово. Если что-то всё ещё не работает - открой issue в репозитории с выводом терминала.

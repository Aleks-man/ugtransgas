# СТО «ТрансГаз»

Сайт автосервиса по установке, диагностике и обслуживанию газобаллонного оборудования в Крыму. Проект включает многостраничный React-интерфейс, галерею выполненных работ и заготовку API для будущей обработки заявок.

## Возможности

- адаптивная главная страница с услугами, ценами, этапами работ и контактами;
- отдельные страницы услуг, галереи и контактов;
- фильтрация фотографий работ по марке автомобиля;
- страницы политики обработки персональных данных и пользовательского соглашения;
- клиентская навигация без перезагрузки страницы;
- минимальный Express API с эндпоинтом проверки состояния.

> [!NOTE]
> Форма заявки пока работает только на стороне интерфейса и не отправляет данные на сервер. Backend подготовлен для дальнейшей реализации API.

## Технологии

**Frontend:** React 19, TypeScript, Vite, Framer Motion, Lucide React, Oxlint.

**Backend:** Node.js, Express, TypeScript, CORS, dotenv. Prisma и PostgreSQL добавлены как основа для дальнейшего развития API, но база данных пока не используется.

## Требования

- Node.js 20.x;
- npm (поставляется вместе с Node.js).

## Быстрый старт

Клонируйте репозиторий и установите зависимости из его корня:

```bash
git clone https://github.com/Aleks-man/ugtransgas.git
cd ugtransgas
npm install
```

Запустите frontend в режиме разработки:

```bash
npm run dev
```

После запуска сайт будет доступен по адресу, который Vite выведет в терминале — обычно `http://localhost:5173`.

## Запуск backend

Скопируйте пример переменных окружения:

```bash
cp backend/.env.example backend/.env
```

На Windows PowerShell:

```powershell
Copy-Item backend/.env.example backend/.env
```

Затем запустите API из корня проекта:

```bash
npm run dev:backend
```

По умолчанию сервер работает на `http://localhost:4000`. Проверка состояния:

```http
GET /health
```

Ответ:

```json
{ "status": "ok" }
```

### Переменные окружения backend

| Переменная | Назначение | Значение по умолчанию |
| --- | --- | --- |
| `PORT` | Порт HTTP-сервера | `4000` |
| `DATABASE_URL` | Строка подключения к PostgreSQL для будущей интеграции Prisma | — |

## Команды

Все основные команды выполняются из корня репозитория.

| Команда | Описание |
| --- | --- |
| `npm run dev` | Запустить frontend в режиме разработки |
| `npm run dev:frontend` | То же самое, с явным указанием workspace |
| `npm run dev:backend` | Запустить backend с автоматической перезагрузкой |
| `npm run build` | Проверить TypeScript и собрать frontend |
| `npm run lint` | Проверить frontend с помощью Oxlint |
| `npm run gallery:generate` | Обновить манифест галереи по файлам изображений |
| `npm run preview` | Локально открыть production-сборку frontend |

Для сборки и запуска backend отдельно:

```bash
npm --workspace backend run build
npm --workspace backend run start
```

## Структура проекта

```text
ugtransgas/
├── frontend/
│   ├── public/works-gallery/   # фотографии и манифест галереи
│   └── src/
│       ├── components/         # переиспользуемые компоненты
│       ├── data/               # контент сайта и юридические документы
│       ├── pages/              # страницы приложения
│       ├── sections/           # секции главной страницы
│       └── styles/             # общие стили и стили страниц
├── backend/
│   └── src/server.ts           # точка входа Express API
├── package.json                # npm workspaces и общие команды
└── README.md
```

## Маршруты сайта

| Путь | Страница |
| --- | --- |
| `/` | Главная |
| `/services` | Услуги |
| `/works` | Галерея работ |
| `/contacts` | Контакты и форма заявки |
| `/privacy` | Политика обработки персональных данных |
| `/agreement` | Пользовательское соглашение |

## Галерея работ

Фотографии хранятся в `frontend/public/works-gallery/<марка>/`, а данные для интерфейса — в `frontend/public/works-gallery/manifest.json`. Название папки используется как slug марки.

Манифест автоматически обновляется перед `npm run dev` и `npm run build`. Его также можно создать вручную:

```bash
npm run gallery:generate
```

Генератор сканирует папки марок, находит изображения в поддерживаемых форматах (`AVIF`, `GIF`, `JPEG`, `PNG` и `WebP`) и сортирует их по имени. Настройки отображаемых названий отдельных марок находятся в `frontend/scripts/generate-gallery-manifest.mjs`.

## Развертывание

Frontend можно развернуть как статическое Vite-приложение. Для Vercel уже добавлен файл `frontend/vercel.json`, который перенаправляет клиентские маршруты на `index.html`.

Рекомендуемые настройки проекта на Vercel:

- Root Directory: `frontend`;
- Build Command: `npm run build`;
- Output Directory: `dist`;
- Node.js: `20.x`.

Backend разворачивается отдельно как Node.js-сервис. Перед production-запуском потребуется настроить переменные окружения и реализовать необходимые API-методы.

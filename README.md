# NORDCRAFT — демо интернет-магазин (портфолио)

Премиум витрина товаров для дома и офиса в спокойной скандинавской эстетике: освещение, текстиль, кухня, декор, мебель. Проект рассчитан на демонстрацию **реалистичного e-commerce UI** без бэкенда: mock-каталог, корзина с `localStorage`, фильтры, поиск, оформление заказа с валидацией и экраном успеха.

![Статус](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwindcss&logoColor=white)

## Возможности

- Главная с hero-блоком и блоком «популярное»
- Каталог с **поиском**, фильтрами по **категории** и **цене**, **сортировкой** (цена, рейтинг, популярность)
- Карточка товара: описание, рейтинг, количество, добавление в корзину
- Корзина: изменение количества, удаление, итог
- Checkout: форма с **валидацией**, псевдо-отправка и **страница успеха**
- Страницы «О компании» и контакты
- Базовая **SEO** (`react-helmet-async`: title, description, canonical, noindex на 404/успехе при необходимости)
- Адаптивная вёрстка, favicon

## Стек и почему он такой

| Технология | Зачем |
|------------|--------|
| **React + Vite** | Быстрая сборка, HMR, минимальный бандл. Для портфолио проще и прозрачнее, чем Next.js, когда SSR/API не нужны. |
| **React Router** | Полноценная маршрутизация SPA, совместима с GitHub Pages при правильном `base`. |
| **Tailwind CSS v4** | Предсказуемый дизайн-системный UI, скорость вёрстки, единый визуальный язык «как у продакшена». |
| **Context API** | Корзина — один изолированный домен состояния; без Redux/Zustand, чтобы не перегружать кейс. |
| **react-helmet-async** | Управление `<title>` и meta на уровне страниц без SSR. |
| **Mock JSON/JS** | Данные в `src/data/products.js` — легко заменить на fetch к API. |

## Быстрый старт

Требуется **Node.js 20+** (рекомендуется LTS).

```bash
npm install
npm run dev
```

Откройте в браузере адрес из терминала (обычно `http://localhost:5173`).

Сборка и локальный превью продакшн-бандла:

```bash
npm run build
npm run preview
```

## GitHub Pages

1. Создайте репозиторий на GitHub (например `e-commerce`). Имя должно совпадать с путём в **`vite.config.js`**: константа `REPO_NAME` задаёт `base` для продакшн-сборки (`/${REPO_NAME}/`). Если репозиторий называется иначе — **измените `REPO_NAME`** на имя репозитория.

2. Установите зависимости и выполните деплой (ветка `gh-pages` с содержимым `dist/`):

   ```bash
   npm install
   npm run deploy
   ```

   При первом запуске `gh-pages` запросит доступ к репозиторию (или настройте `git remote`).

3. В настройках репозитория: **Settings → Pages → Build and deployment → Branch**: выберите ветку **`gh-pages`**, папка **`/ (root)`**.

4. Сайт будет доступен по адресу:

   `https://<ваш-username>.github.io/<имя-репозитория>/`

После деплоя подождите 1–2 минуты. Прямые ссылки на внутренние маршруты (например `/catalog`) обслуживаются за счёт копии **`404.html`** = **`index.html`** в `dist` (плагин в `vite.config.js`), чтобы GitHub Pages отдал SPA.

## Скрипты

| Команда | Действие |
|---------|----------|
| `npm run dev` | Режим разработки |
| `npm run build` | Продакшн-сборка в `dist/` |
| `npm run preview` | Превью сборки |
| `npm run lint` | ESLint |
| `npm run deploy` | `build` + публикация на `gh-pages` |

## Структура проекта

```
e-commerce/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/       # Navbar, Footer, Layout, ProductCard, Filters, SEO, …
│   ├── context/          # CartContext — корзина + localStorage
│   ├── data/             # products.js — mock-каталог
│   ├── lib/              # format.js — форматирование цен
│   ├── pages/            # Home, Catalog, ProductPage, Cart, Checkout, …
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js        # base для GitHub Pages, Tailwind, SPA 404
├── package.json
└── README.md
```

## Лицензия и дисклеймер

Демонстрационный проект для портфолио. Бренд NORDCRAFT, контакты и заказы **вымышлены**; оплата и доставка не выполняются.

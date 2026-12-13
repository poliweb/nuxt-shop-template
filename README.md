# Nuxt 4 Minimal Starter

Look at the [Nuxt 4 documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install the dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm run dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm run build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm run preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## Каталог и корзина

| Адрес | Что там |
|-------|---------|
| `/catalog` | Каталог с фильтрами (категория, размер, цена, скидка) и сортировкой. Фильтры хранятся в адресе страницы |
| `/product/<slug>` | Страница товара с выбором размера |
| `/cart` | Корзина. Ещё она открывается панелью по иконке в шапке |
| `/checkout` | Заглушка оформления заказа |

- **Тестовые данные** — `server/data/products.json` (36 товаров).
- **Источник данных** — `server/utils/productSource.ts`. Чтобы подключить настоящую товарную систему, замените три функции в этом файле; страницы и API (`/api/products`, `/api/products/:slug`, `/api/products/lookup`) менять не нужно.
- **Корзина** хранится в `localStorage` браузера под ключом `stride:cart:v1`.
- **Тесты**: `npm run test` (Vitest: разбор фильтров, фильтрация, корзина, API).

Спецификация и план — в `specs/001-product-catalog-cart/`.

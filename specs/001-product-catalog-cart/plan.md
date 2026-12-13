# План реализации: Каталог товаров с фильтрами и корзиной

**Ветка**: `001-product-catalog-cart` | **Дата**: 2026-12-13 | **Спецификация**: [spec.md](./spec.md)

**Вход**: спецификация фичи из `specs/001-product-catalog-cart/spec.md`

## Кратко

Добавить в магазин кроссовок STRIDE три вещи: страницу каталога с фильтрами и сортировкой в URL, страницу товара с выбором размера и корзину (выезжающая панель + отдельная страница), которая хранится в `localStorage`. Товары лежат в JSON-файле на сервере сайта и отдаются через собственные эндпоинты Nuxt. Их контракт ([contracts/api.md](./contracts/api.md)) позволит позже заменить источник без изменения страниц. Фильтрация выполняется на сервере. Правила разбора параметров вынесены в `shared/` и общие для браузера и сервера. Окно размеров, панель и уведомления — свои доступные компоненты без новых UI-зависимостей. Оформление заказа — заглушка.

## Технический контекст

**Язык/версия**: TypeScript 5 (новый код), Vue 3.5 SFC с `<script setup lang="ts">`. Существующие компоненты на JS не переписываются, только правятся точечно.

**Основные зависимости**: Nuxt ^4.5 (SSR, file-based routing, Nitro server routes, папка `shared/`), @nuxtjs/tailwindcss 6 (существующие токены `court/paper/ink/signal/deep/line`). Новых runtime-зависимостей нет.

**Хранилище**: `server/data/products.json` — тестовый набор из 36 товаров. Корзина — `localStorage` браузера (`stride:cart:v1`).

**Тестирование**: Vitest + @nuxt/test-utils + happy-dom (новые dev-зависимости). Сквозные сценарии проверяются вручную по [quickstart.md](./quickstart.md).

**Целевая платформа**: современные браузеры (последние 2 версии Chrome, Firefox, Safari, Edge; iOS Safari 16+), Node.js 22 на сервере.

**Тип проекта**: веб-приложение Nuxt (один проект: фронтенд + серверные маршруты Nitro).

**Цели по производительности**: первые карточки быстрее 2 с на Fast 4G (SC-003, помогает SSR); ответ `/api/products` быстрее 0,5 с на каталоге до 500 товаров (SC-002).

**Ограничения**: без аккаунтов и персональных данных; без новых UI-библиотек; интерфейс на русском; разметка корзины рендерится только на клиенте (`<ClientOnly>`), чтобы не было рассинхрона гидратации.

**Масштаб**: 36 тестовых товаров (расчёт до 500); 4 новые страницы, около 10 новых компонентов, 3 эндпоинта.

## Проверка на соответствие конституции

*Проверка: пройти до Phase 0 и повторить после Phase 1.*

`.specify/memory/constitution.md` — незаполненный шаблон, утверждённых принципов нет. Формальных проверок нет, нарушений нет.

Вместо них план следует общим правилам здравого смысла (не обязательным):
- без новых runtime-зависимостей, пока хватает возможностей Nuxt и Vue — **соблюдено**;
- правила, общие для браузера и сервера, описаны в одном месте (`shared/`) и покрыты юнит-тестами — **соблюдено**;
- визуальный стиль соответствует существующей главной (FR-023) — **соблюдено**.

**Повторная проверка после Phase 1**: дизайн не вводит ничего, что противоречило бы перечисленному. Рекомендация: заполнить конституцию (`/speckit-constitution`), чтобы у следующих фич были настоящие проверки.

## Структура проекта

### Документация (эта фича)

```text
specs/001-product-catalog-cart/
├── spec.md
├── plan.md              # этот файл
├── research.md          # Phase 0
├── data-model.md        # Phase 1
├── quickstart.md        # Phase 1
├── contracts/
│   ├── api.md           # эндпоинты /api/products*
│   └── ui.md            # маршруты, состояния, диалоги
├── checklists/requirements.md
└── tasks.md             # Phase 2 (/speckit-tasks, ещё не создан)
```

### Исходный код (корень репозитория)

```text
shared/                                  # общий код приложения и сервера (Nuxt 4)
├── types/catalog.ts                     # Product, ProductSize, Category, CatalogQuery, CartLine
└── utils/
    ├── categories.ts                    # 5 категорий: slug → название
    ├── catalogQuery.ts                  # parseCatalogQuery / serializeCatalogQuery
    └── formatPrice.ts                   # «12 990 ₽»

server/
├── data/products.json                   # тестовый набор, 36 товаров
├── utils/
│   ├── productSource.ts                 # чтение источника (точка будущей замены)
│   └── filterProducts.ts                # фильтр + сортировка + фасеты + пагинация
└── api/products/
    ├── index.get.ts                     # GET /api/products
    ├── lookup.get.ts                    # GET /api/products/lookup
    └── [slug].get.ts                    # GET /api/products/:slug

app/
├── error.vue                            # страница ошибки 404/500 в стиле сайта
├── pages/
│   ├── catalog.vue                      # новая
│   ├── product/[slug].vue               # новая
│   ├── cart.vue                         # новая
│   └── checkout.vue                     # новая, заглушка
├── components/
│   ├── Catalog/
│   │   ├── Filters.vue                  # категории, размеры, цена, скидка, сброс
│   │   ├── ActiveFilters.vue            # чипы выбранных фильтров
│   │   ├── SortSelect.vue
│   │   ├── Grid.vue                     # сетка + «Показать ещё» + пустое состояние и ошибка
│   │   ├── MobileFiltersSheet.vue
│   │   ├── ProductCard.vue              # карточка каталога: ссылка на товар, SizePicker, «Нет в наличии»
│   │   └── SizePicker.vue               # окно выбора размера (FR-013a)
│   ├── Cart/
│   │   ├── Drawer.vue                   # панель (FR-015a)
│   │   ├── LineItem.vue                 # общая строка для панели и страницы
│   │   └── Summary.vue
│   ├── ToastHost.vue
│   ├── AppHeader.vue                    # правка: реальный счётчик и открытие панели
│   └── Home/CategoryStrip.vue           # правка: NuxtLink → /catalog?category=
├── composables/
│   ├── useCart.ts                       # состояние, add/setQty/remove, count — без запросов к серверу
│   ├── useCartView.ts                   # lookup + buildCartView: статусы, total; только в панели и на /cart
│   ├── useCatalogQuery.ts               # связь route.query ↔ CatalogQuery
│   ├── useDialog.ts                     # фокус-ловушка, Esc, возврат фокуса
│   └── useToast.ts
├── plugins/cart.client.ts               # загрузка и сохранение в localStorage
└── layouts/default.vue                  # правка: CartDrawer + ToastHost

tests/
├── unit/
│   ├── catalogQuery.test.ts
│   ├── filterProducts.test.ts
│   └── cart.test.ts
└── api/products.test.ts                 # через @nuxt/test-utils/e2e

vitest.config.ts                         # новое
```

**Решение о структуре**: один Nuxt-проект, используются стандартные папки Nuxt 4 (`app/`, `server/`, `shared/`). `Home/ProductCard.vue` и товары на главной не меняются (FR-003a): у них нет slug-ов и размеров. Для каталога делается отдельная `Catalog/ProductCard.vue` с той же вёрсткой и дополнительным поведением. Пункты меню «коллекции» и «распродажа» ведут на несуществующие страницы — это вне рамок фичи.

## Риски и заметки

- **Гидратация**: если счётчик корзины рендерить на сервере, будет рассинхрон. Решение — `<ClientOnly>` с заглушкой нулевой ширины.
- **Выдача «скачет» при вводе цены**: задержка 400 мс и `router.push` только после неё.
- **«Показать ещё» при `page=N` в ссылке**: сервер отдаёт сразу `N × 12` товаров. Сколько товаров покажется при открытии ссылки, определено заранее (SC-004).

## Отслеживание сложности

Нарушений нет, таблица не нужна.

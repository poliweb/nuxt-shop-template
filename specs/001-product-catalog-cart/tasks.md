---

description: "Задачи реализации фичи «Каталог товаров с фильтрами и корзиной»"
---

# Задачи: Каталог товаров с фильтрами и корзиной

**Вход**: проектные документы из `specs/001-product-catalog-cart/`

**Документы**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/api.md](./contracts/api.md), [contracts/ui.md](./contracts/ui.md), [quickstart.md](./quickstart.md)

**Тесты**: в спецификации тесты не требуются, но план (research.md R6) закладывает Vitest для чистой логики: разбор параметров, фильтрация, корзина. Поэтому тестовые задачи есть только для этой логики и идут после реализации, а не по TDD. Интерфейс проверяется вручную по quickstart.md.

**Организация**: задачи сгруппированы по пользовательским историям, чтобы каждую можно было реализовать и проверить отдельно.

## Формат: `[ID] [P?] [Story] Описание`

- **[P]**: можно выполнять параллельно (разные файлы, нет зависимостей от незавершённых задач)
- **[Story]**: история, к которой относится задача (US1, US2, US3)
- Пути указаны от корня репозитория. Структура — Nuxt 4: `app/`, `server/`, `shared/`, `tests/`

## Общие правила для всех задач

- Новый код — TypeScript, компоненты — `<script setup lang="ts">`.
- Стили — только Tailwind с токенами из `tailwind.config.ts` (`court`, `paper`, `ink`, `signal`, `deep`, `line`; шрифты `font-display`, `font-sans`, `font-mono`). Вёрстку брать за образец из `app/components/Home/ProductCard.vue` и `app/components/Home/CategoryStrip.vue`.
- Все тексты интерфейса — на русском.
- Не менять `app/components/Home/ProductCard.vue`, `app/components/Home/BestSellers.vue` и товары на главной (FR-003a).

---

## Phase 1: Setup (общая инфраструктура)

**Цель**: подключить тестовый раннер и подготовить папки.

- [X] T001 Установить dev-зависимости `vitest`, `@nuxt/test-utils`, `happy-dom` (`npm i -D vitest @nuxt/test-utils happy-dom`) и добавить в `package.json` скрипт `"test": "vitest run"`
- [X] T002 Создать `vitest.config.ts` в корне через `defineVitestConfig` из `@nuxt/test-utils/config`, `environment: 'nuxt'`, `include: ['tests/**/*.test.ts']`
- [X] T003 [P] Создать папки `shared/types/`, `shared/utils/`, `server/data/`, `server/utils/`, `server/api/products/`, `app/composables/`, `app/plugins/`, `app/components/Catalog/`, `app/components/Cart/`, `tests/unit/`, `tests/api/`

---

## Phase 2: Foundational (блокирующая основа)

**Цель**: типы, данные, серверная логика каталога и общие компоненты интерфейса, без которых не работает ни одна история.

**⚠️ ВАЖНО**: работа над историями начинается только после завершения этой фазы.

- [X] T004 Описать типы в `shared/types/catalog.ts` по data-model.md:
  - `CategorySlug = 'run' | 'basketball' | 'street' | 'training' | 'skate'`;
  - `Category { slug, name }`;
  - `ProductSize { size: string; available: boolean }`;
  - `Product { id: number; slug: string; name: string; category: CategorySlug; price: number; oldPrice?: number; tag?: string; description: string; image: string; tint: 'signal' | 'deep'; sizes: ProductSize[]; popularity: number; createdAt: string }`;
  - `SortKey = 'popular' | 'price-asc' | 'price-desc' | 'new'`;
  - `CatalogQuery { category: CategorySlug[]; size: string[]; priceMin?: number; priceMax?: number; sale: boolean; sort: SortKey; page: number }`;
  - `CatalogResponse { items: Product[]; total: number; hasMore: boolean; facets: { categories: { slug: CategorySlug; name: string; count: number }[]; sizes: string[]; price: { min: number; max: number } }; applied: CatalogQuery }`;
  - `CartLine { productId: number; size: string; qty: number }`.
- [X] T005 [P] Создать `shared/utils/categories.ts`: массив `CATEGORIES` в порядке run → «Бег», basketball → «Баскетбол», street → «Улица», training → «Тренировки», skate → «Скейт», а также функции `isCategorySlug(v): v is CategorySlug` и `categoryName(slug)`.
- [X] T006 [P] Создать `shared/utils/formatPrice.ts`: `formatPrice(n)` → `n.toLocaleString('ru-RU') + ' ₽'`, результат вида «12 990 ₽» (FR-002).
- [X] T007 Создать `shared/utils/catalogQuery.ts`: константа `PAGE_SIZE = 12`, функции `defaultCatalogQuery()`, `parseCatalogQuery(raw: Record<string, unknown>): CatalogQuery` и `serializeCatalogQuery(q): Record<string, string>`. Правила data-model.md:
  - `category` и `size` — списки через запятую; неизвестные категории отбрасываются, дубли убираются; размер должен соответствовать `^\d{2}(\.5)?$`;
  - `priceMin`/`priceMax` — «Целое ≥ 0. Если больше `priceMax`, оба отбрасываются»;
  - `sale` — «`true` только при `sale=1`»;
  - `sort` — «Неизвестное значение → по умолчанию» (`popular`);
  - `page` — «Целое ≥ 1»;
  - сериализация не пишет значения по умолчанию (`sort=popular`, `page=1`, пустые списки, `sale` = false).

  Функции должны работать и с массивами значений из `route.query`. Зависит от T004 и T005.
- [X] T008 [P] Создать `server/data/products.json` — 36 товаров по типу `Product`, по 6–8 на каждую из 5 категорий:
  - `id` от 1 до 36, уникальные `slug` формата `^[a-z0-9-]+$`, английские названия моделей в стиле главной (Pulse Runner, Court Vector и т. п.) и русские описания;
  - цены 7 990–21 990 ₽; примерно у 8 товаров `oldPrice` больше `price` и метка вида «-25%»; у части товаров метки «Хит» и «Новинка»;
  - у всех `image: "/img/NikeShoes.png"`, `tint` чередуется `signal`/`deep`;
  - у каждого товара размеры `'36'`…`'46'`, часть из них `available: false`; у 2 товаров все размеры `available: false`;
  - `popularity` от 0 до 100, `createdAt` — разные ISO-даты 2026 года.
- [X] T009 Создать `server/utils/productSource.ts` — единственное место, которое знает об источнике данных: `getAllProducts(): Promise<Product[]>` (импорт `~~/server/data/products.json`), `getProductBySlug(slug)`, `getProductsByIds(ids: number[])`. Зависит от T004 и T008.
- [X] T010 Создать `server/utils/filterProducts.ts` с функцией `queryCatalog(products: Product[], q: CatalogQuery): CatalogResponse`:
  - фильтры с «ИЛИ» внутри `category` и внутри `size` и «И» между фильтрами (FR-006); фильтр `size` учитывает только размеры с `available: true`; `sale` — у товара есть `oldPrice`; цена — `priceMin ≤ price ≤ priceMax`;
  - сортировка: `popular` — по `popularity` по убыванию, при равенстве по `id`; `price-asc`/`price-desc` — по цене; `new` — по `createdAt` по убыванию;
  - пагинация: `items` — первые `page × PAGE_SIZE` товаров, `hasMore = total > items.length`;
  - фасеты: `categories[].count` считается со всеми фильтрами, кроме категории; `sizes` — отсортированный список всех размеров каталога; `price` — min/max по всему каталогу;
  - `applied = q`.

  Зависит от T007.
- [X] T011 Создать `server/api/products/index.get.ts`: `parseCatalogQuery(getQuery(event))` → `queryCatalog(await getAllProducts(), q)`, ответ по [contracts/api.md](./contracts/api.md). На некорректные параметры не отвечать 400. Зависит от T009 и T010.
- [X] T012 [P] Создать `app/composables/useDialog.ts`: `useDialog(panelRef, { onClose })` возвращает `open(triggerEl)` и `close()`. При открытии запоминает элемент-триггер, переводит фокус на первый фокусируемый элемент панели и удерживает Tab/Shift+Tab внутри неё. Esc вызывает `close`. При закрытии фокус возвращается на триггер. Блокировка прокрутки `body` на время открытия.
- [X] T013 [P] Создать `app/composables/useToast.ts` (`useState<Toast[]>('toasts')`, `show({ text, action?: { label, onClick } })`, автоматическое скрытие через 4 с) и `app/components/ToastHost.vue`: фиксированная область снизу справа с `aria-live="polite"`, стиль `bg-ink text-paper`, кнопка действия `text-signal`.
- [X] T014 Подключить `<ToastHost />` в `app/layouts/default.vue` после `<app-footer/>`. Зависит от T013.
- [X] T015 [P] Создать `app/error.vue` — страница ошибки в стиле сайта (FR-023): обёрнута в `<NuxtLayout>`, чтобы были шапка и подвал; при `error.statusCode === 404` заголовок «Страница не найдена» или `error.statusMessage` (например, «Товар не найден»), иначе «Что-то пошло не так»; кнопка «Перейти в каталог» → `clearError({ redirect: '/catalog' })`.

**Контрольная точка**: `curl localhost:3000/api/products | jq .total` → 36. Основа готова.

---

## Phase 3: User Story 1 — Просмотр каталога (Priority: P1) 🎯 MVP

**Цель**: страница `/catalog` с сеткой карточек и кнопкой «Показать ещё», страница товара `/product/[slug]` с выбором размера.

**Независимая проверка**: quickstart.md, разделы 1 (первые 2 и 4-я команды) и 2. На `/catalog` 12 карточек и «Найдено 36», «Показать ещё» даёт 24 и `page=2` в URL, клик по карточке открывает страницу товара.

- [X] T016 [P] [US1] Создать `server/api/products/[slug].get.ts`: `getProductBySlug(getRouterParam(event, 'slug'))`. Если товар не найден — `throw createError({ statusCode: 404, statusMessage: 'Товар не найден' })`.
- [X] T017 [P] [US1] Создать `app/composables/useCatalogQuery.ts`:
  - `query = computed(() => parseCatalogQuery(route.query))`;
  - `update(patch, { replace = false })` — сливает изменения, сбрасывает `page` к 1, если меняется что-то кроме `page`, и вызывает `router.push`/`router.replace` с `serializeCatalogQuery`;
  - `reset()` — очищает все фильтры, сортировку оставляет.
- [X] T018 [P] [US1] Создать `app/components/Catalog/ProductCard.vue` с пропсом `product: Product`:
  - вёрстка как в `Home/ProductCard.vue` (тонировка по `tint`, метка, картинка, `ticket-edge`, категория через `categoryName`, цена и перечёркнутая `oldPrice` через `formatPrice`);
  - вся карточка — `NuxtLink` на `/product/${product.slug}`;
  - кнопку избранного не показывать (вне рамок фичи);
  - на месте кнопки корзины — слот `#action` (заполняется в US3).
- [X] T019 [US1] Создать `app/components/Catalog/Grid.vue` с пропсами `items`, `total`, `hasMore`, `pending`, `error` и событиями `more`, `retry`, `reset`. Разметка:
  - сетка `grid-cols-2 md:grid-cols-3 xl:grid-cols-4` из `CatalogProductCard`;
  - кнопка «Показать ещё», если `hasMore`;
  - при `pending` сетка приглушается `opacity-50`, но не исчезает;
  - пустое состояние «Ничего не найдено» с кнопкой «Сбросить фильтры» (событие `reset`);
  - ошибка «Не удалось загрузить каталог» с кнопкой «Повторить» (событие `retry`).

  Зависит от T018.
- [X] T020 [US1] Создать `app/pages/catalog.vue`:
  - `useCatalogQuery()`; `useFetch<CatalogResponse>('/api/products', { query: computed(() => serializeCatalogQuery(query.value)) })`, при этом `useFetch` должен перезапрашивать данные при смене URL;
  - заголовок «Каталог» в стиле `font-display` как в `Home/BestSellers.vue`, строка «Найдено N» (`font-mono`);
  - `CatalogGrid`: событие `more` → `update({ page: page + 1 }, { replace: true })`, `retry` → `refresh()`;
  - `useHead({ title: 'Каталог — STRIDE' })`.

  Зависит от T011, T017 и T019.
- [X] T021 [US1] Создать `app/pages/product/[slug].vue`:
  - загрузка через `useFetch('/api/products/' + slug)`; при 404 — `showError({ statusCode: 404, statusMessage: 'Товар не найден' })`;
  - разметка: изображение, категория, название, цена/старая цена, описание, ссылка «← В каталог»;
  - группа выбора размера `role="radiogroup"`, `aria-label="Размер"`: размеры — кнопки `role="radio"`; недоступные — `disabled`, `line-through`, `opacity-40`; выбранный размер хранится в `ref<string | null>`, выбранная кнопка `bg-ink text-paper`;
  - место под кнопку «В корзину» оставить для US3.

  Зависит от T016.
- [X] T022 [P] [US1] Написать `tests/unit/catalogQuery.test.ts`: разбор пустого запроса → значения по умолчанию; `category=run,foo,run` → `['run']`; `priceMin=20000&priceMax=100` → обе цены `undefined`; `sort=xxx` → `popular`; `page=0`/`page=abc` → 1; сериализация пропускает значения по умолчанию; `parse(serialize(q))` равно `q`.

**Контрольная точка**: история 1 полностью работает и проверяется отдельно. Это MVP.

---

## Phase 4: User Story 2 — Фильтрация и сортировка (Priority: P2)

**Цель**: фильтры по категории, размеру, цене и скидке, сортировка, активные фильтры, мобильная панель, переход из полосы категорий на главной.

**Независимая проверка**: quickstart.md, раздел 3 (пункты 1–7) и третья команда раздела 1.

- [X] T023 [P] [US2] Создать `app/components/Catalog/Filters.vue` с пропсами `query: CatalogQuery`, `facets` и событием `update(patch)`:
  - группа «Категория» — чекбоксы с подписью и `count` из фасетов (FR-005);
  - группа «Размер» — сетка кнопок-переключателей `aria-pressed` из `facets.sizes`;
  - группа «Цена» — два `input type="number"` («от» и «до») с плейсхолдерами `facets.price.min`/`max`, отправка `update` через 400 мс после ввода (research.md R5);
  - чекбокс «Со скидкой»;
  - каждая группа в `<fieldset>` с `<legend>` (FR-022).
- [X] T024 [P] [US2] Создать `app/components/Catalog/SortSelect.vue`: нативный `<select>` с подписью «Сортировка» и вариантами «По популярности» (`popular`), «Сначала дешевле» (`price-asc`), «Сначала дороже» (`price-desc`), «Новинки» (`new`), событие `update:modelValue` (FR-009).
- [X] T025 [P] [US2] Создать `app/components/Catalog/ActiveFilters.vue`: чип для каждого выбранного значения (категория, размер, «от X ₽», «до Y ₽», «Со скидкой»), у каждого кнопка × с `aria-label="Убрать фильтр …"`; кнопка «Сбросить всё», если есть хотя бы один фильтр (FR-008). События `remove(patch)` и `reset`.
- [X] T026 [P] [US2] Создать `app/components/Catalog/MobileFiltersSheet.vue`:
  - кнопка «Фильтры (k)» видна только на `< md`;
  - нижняя панель через `<Teleport to="body">`, `role="dialog"`, `aria-modal="true"`, использует `useDialog`;
  - внутри — `CatalogFilters`, внизу липкая кнопка «Показать N товаров» (N = `total`), которая закрывает панель (FR-012).
- [X] T027 [US2] Встроить фильтры в `app/pages/catalog.vue`:
  - раскладка на `md+` — боковая колонка `CatalogFilters` (≈ 260px) и основная колонка;
  - над сеткой — строка «Найдено N» + `CatalogSortSelect`, под ней `CatalogActiveFilters`;
  - на `< md` — `CatalogMobileFiltersSheet` вместо колонки;
  - все события ведут к `update(...)` через `router.push` (кнопка «Назад» должна возвращать фильтры); событие `reset` у Grid — к `reset()`;
  - после ответа сервера, если `serializeCatalogQuery(data.applied)` отличается от текущего URL, заменить URL через `router.replace` (некорректные значения пропадают из адреса).

  Зависит от T023–T026.
- [X] T028 [US2] Изменить `app/components/Home/CategoryStrip.vue`: добавить в массив `categories` поле `slug` (Бег → run, Баскетбол → basketball, Улица → street, Тренировки → training, Скейт → skate) и заменить `<button>` на `<NuxtLink :to="{ path: '/catalog', query: { category: category.slug } }">`, сохранив все классы (FR-011).
- [X] T029 [P] [US2] Написать `tests/unit/filterProducts.test.ts` на небольшом наборе тестовых товаров:
  - две категории → «ИЛИ»; категория + цена → «И»;
  - `size` не находит товар, у которого этот размер недоступен;
  - `sale` отбирает только товары с `oldPrice`;
  - каждая из 4 сортировок;
  - `page=2` → 24 товара и правильный `hasMore`;
  - `facets.categories[].count` не учитывает фильтр по категории.
- [X] T030 [P] [US2] Написать `tests/api/products.test.ts` через `setup()` и `$fetch` из `@nuxt/test-utils/e2e`: сценарии из раздела 1 quickstart.md (`total` = 36 и 12 товаров, фильтр `run` + цена, `applied` отбрасывает некорректные значения, 404 для неизвестного slug).

**Контрольная точка**: истории 1 и 2 работают; фильтры сохраняются в ссылке.

---

## Phase 5: User Story 3 — Корзина (Priority: P3)

**Цель**: добавление в корзину со страницы товара и через окно размеров в каталоге, счётчик в шапке, панель и страница корзины, сохранение в `localStorage`, заглушка оформления заказа.

**Независимая проверка**: quickstart.md, раздел 4 (пункты 1–10) и пятая команда раздела 1.

- [X] T031 [P] [US3] Создать `server/api/products/lookup.get.ts`:
  - `ids` из query: числа через запятую; оставить только целые числа больше 0, убрать дубли, взять не больше 50;
  - ответ `{ items: await getProductsByIds(ids) }`; пустой или отсутствующий `ids` → `{ items: [] }`.
- [X] T032 [US3] Создать `app/composables/useCart.ts`:
  - состояние: `lines = useState<CartLine[]>('cart', () => [])`, `drawerOpen = useState('cartDrawer', () => false)`, `MAX_QTY = 10`;
  - `add(productId, size)`: позиция определяется парой `(productId, size)` (FR-014); если позиция уже есть — `qty + 1`, но если там уже 10, показать уведомление «Не больше 10 пар одного размера» и не менять количество; при успешном добавлении показать уведомление «Добавлено в корзину» с действием «Открыть корзину» (открывает панель);
  - `setQty(productId, size, qty)`: при `qty <= 0` удалить позицию, иначе ограничить диапазоном 1–10; `remove(productId, size)`;
  - `count = computed(() => сумма qty по lines)` — считается без запроса к серверу и используется в шапке;
  - в этом композабле НЕ должно быть `useFetch` и запросов к серверу: его вызывают плагин, шапка и окно размеров на каждой карточке;
  - экспорт функции `sanitizeCart(raw: unknown): CartLine[]`: принимает только формат `{ v: 1, lines: [...] }`, отбрасывает строки с неправильными типами, приводит `qty` к диапазону 1–10, сливает дубли пар.
- [X] T033 [US3] Создать `app/composables/useCartView.ts` — корзина для показа (`CartView` из data-model.md). Вызывать его ТОЛЬКО в `Cart/Drawer.vue` и `pages/cart.vue`.
  - экспорт чистой функции `buildCartView(lines: CartLine[], products: Product[]): CartView`: каждой позиции назначить `status`: `'ok'`, если товар найден и размер `available`, иначе `'unavailable'`; `count` — сумма `qty`; `total` — сумма `price × qty` только по позициям `ok` (SC-006); `hasAvailable` — есть хотя бы одна позиция `ok`;
  - сам `useCartView()`: берёт `lines` из `useCart()`; `ids` — `computed` из уникальных `productId`; данные — `useFetch('/api/products/lookup', { key: 'cart-lookup', query: { ids: computed(() => ids.value.join(',')) }, server: false, watch: [ids] })`; возвращает `view = computed(() => buildCartView(lines, data.items ?? []))` и `pending`.

  Зависит от T031 и T032.
- [X] T034 [US3] Создать `app/plugins/cart.client.ts`: при старте читать `localStorage['stride:cart:v1']` через `JSON.parse` внутри try/catch → `sanitizeCart`; при любой ошибке корзина пустая и без сообщений. Затем `watch(lines, …, { deep: true })` сохраняет `{ v: 1, lines }`. Зависит от T032.
- [X] T035 [P] [US3] Создать `app/components/Catalog/SizePicker.vue` с пропсом `product: Product`:
  - кнопка-иконка корзины в стиле кнопки из `Home/ProductCard.vue` (`bg-ink`, `hover:bg-signal`), `aria-label="Добавить в корзину"`, `@click.prevent.stop`, чтобы не срабатывала ссылка карточки;
  - если ни одного доступного размера нет — кнопка `disabled` с подписью «Нет в наличии» (FR-013a);
  - окно: `<Teleport to="body">`, позиционируется над кнопкой, на мобильных — по центру; `role="dialog"`, `aria-modal="true"`, заголовок «Выберите размер — {name}»; использует `useDialog`; закрывается по клику по фону;
  - сетка размеров: недоступные `disabled` и перечёркнуты; клик по доступному → `useCart().add(product.id, size)` → окно закрывается; URL и прокрутка не меняются. Здесь используется только `useCart()`, без `useCartView()`.
- [X] T036 [US3] Вставить `<CatalogSizePicker :product="product" />` в слот `#action` у `CatalogProductCard` в `app/components/Catalog/Grid.vue`. Зависит от T035 и T019.
- [X] T037 [US3] Добавить кнопку «В корзину» в `app/pages/product/[slug].vue`:
  - если размер не выбран — товар не добавляется, под группой размеров появляется текст «Выберите размер» с `role="alert"`, фокус переходит на группу размеров;
  - иначе — `useCart().add(id, size)`.

  Зависит от T032.
- [X] T038 [P] [US3] Создать `app/components/Cart/LineItem.vue` с пропсом `item` (позиция + `product` + `status`) и вариантом `compact` для панели:
  - разметка: картинка, название — ссылка на товар, «Размер 42», цена за штуку, количество с кнопками − и + (`aria-label="Уменьшить количество"`/`"Увеличить количество"`), сумма позиции, кнопка «Удалить»;
  - «+» неактивна при `qty = 10` с подсказкой «Не больше 10 пар»;
  - «−» при `qty = 1` удаляет позицию;
  - если `status === 'unavailable'` — строка приглушена, пометка «Нет в наличии», количество изменить нельзя, есть только «Удалить».
- [X] T039 [P] [US3] Создать `app/components/Cart/Summary.vue` с пропсами `count: number`, `total: number`, `hasAvailable: boolean` и `showCartLink?: boolean`:
  - строки «Товаров: N» и «Итого: {formatPrice(total)}»;
  - кнопка «Оформить заказ» → `/checkout`, только если `hasAvailable === true`; если доступных позиций нет (корзина пуста или все позиции «Нет в наличии»), кнопки нет (FR-021);
  - кнопка «Перейти в корзину» → `/cart`, если `showCartLink`.
- [X] T040 [US3] Создать `app/components/Cart/Drawer.vue`:
  - панель справа шириной `min(420px, 100vw)` через `<Teleport to="body">`, затемнённый фон `bg-ink/40`; `role="dialog"`, `aria-modal="true"`, `aria-labelledby` указывает на заголовок «Корзина»;
  - использует `useDialog`, открытием управляет `drawerOpen`; закрывается по Esc, крестику и клику по фону;
  - данные — из `useCartView()`; внутри: список `CartLineItem compact` по `view.items` и `<CartSummary :count :total :has-available show-cart-link />`;
  - пустая корзина — «Корзина пуста» и ссылка «Перейти в каталог», которая закрывает панель;
  - пока загружаются актуальные данные — скелет строк (FR-015a);
  - переход по любой ссылке внутри панели закрывает её.

  Зависит от T033, T038 и T039.
- [X] T041 [US3] Изменить `app/components/AppHeader.vue`:
  - кнопка корзины открывает панель (`drawerOpen = true`, триггер передаётся в `useDialog`);
  - число `2` в счётчике заменить на `useCart().count` внутри `<ClientOnly>` (без `useCartView`, без запроса к серверу); счётчик скрыт, если товаров 0;
  - `aria-label` кнопки — «Корзина, N товаров» (FR-015).
- [X] T042 [US3] Подключить `<ClientOnly><CartDrawer /></ClientOnly>` в `app/layouts/default.vue`. Зависит от T040.
- [X] T043 [US3] Создать `app/pages/cart.vue`:
  - данные — из `useCartView()`; заголовок «Корзина» в стиле каталога; на `md+` две колонки — список `CartLineItem` (полный вид) и `<CartSummary :count :total :has-available />` (липкий);
  - пустая корзина — «Корзина пуста» и ссылка «Перейти в каталог»;
  - всё содержимое внутри `<ClientOnly>` с заглушкой-скелетом (FR-015b, FR-016);
  - `useHead({ title: 'Корзина — STRIDE' })`.

  Зависит от T033, T038 и T039.
- [X] T044 [P] [US3] Создать `app/pages/checkout.vue`: заголовок «Оформление скоро появится», короткий поясняющий текст, ссылка «← Вернуться в корзину» на `/cart`. Корзину страница не трогает (FR-021).
- [X] T045 [P] [US3] Написать `tests/unit/cart.test.ts`:
  - `sanitizeCart`: `'oops'`, `null`, `{ v: 2 }` → `[]`; строки с неверными типами отбрасываются; `qty` 15 → 10; дубли пар сливаются;
  - логика `add`/`setQty`: повторное добавление той же пары увеличивает `qty`; больше 10 не становится; `setQty(…, 0)` удаляет позицию;
  - `buildCartView`: `total` не учитывает позиции `unavailable`; размер с `available: false` → `unavailable`; товара нет в `products` → `unavailable`; `hasAvailable` = false, если все позиции `unavailable`.

**Контрольная точка**: все три истории работают и проверяются отдельно.

---

## Phase 6: Polish и сквозные задачи

- [X] T046 [P] Проверить адаптивность `/catalog`, `/product/[slug]`, `/cart`, `/checkout` и панели корзины на ширине 375, 768 и 1440 px; исправить переполнения в соответствующих файлах `app/pages/*.vue` и `app/components/{Catalog,Cart}/*.vue`.
- [X] T047 [P] Пройти раздел 5 quickstart.md только с клавиатуры; добавить видимый фокус `focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal` всем интерактивным элементам в `app/components/Catalog/*.vue` и `app/components/Cart/*.vue`, где его не видно (SC-007).
- [X] T048 Запустить `npm run test` и `npm run build`; исправить ошибки типов и тестов.
- [X] T049 Пройти quickstart.md целиком (разделы 1–6) и отметить результаты; несоответствия завести исправлениями в затронутых файлах.
- [X] T050 [P] Дополнить `README.md` разделом «Каталог и корзина»: адреса страниц, где лежат тестовые данные (`server/data/products.json`), как заменить источник (`server/utils/productSource.ts`), команда `npm run test`.

---

## Зависимости и порядок выполнения

### Зависимости фаз

- **Setup (Phase 1)**: нет зависимостей.
- **Foundational (Phase 2)**: после Setup. Блокирует все истории.
- **US1 (Phase 3)**: после Foundational.
- **US2 (Phase 4)**: после US1 — фильтры встраиваются в `app/pages/catalog.vue` и `Grid.vue` из US1. Серверная фильтрация готова уже в Phase 2.
- **US3 (Phase 5)**: после Foundational. Для T036 (окно размеров в каталоге) и T037 (кнопка на странице товара) нужны файлы US1 (T019, T021). Остальные задачи US3 (T031–T035, T038–T045) можно начинать параллельно с US1.
- **Polish (Phase 6)**: после всех нужных историй.

### Порядок внутри истории

Сервер и композаблы → компоненты → страницы и встраивание → тесты логики.

### Возможности для параллельной работы

- Phase 1: T003 параллельно с T001–T002.
- Phase 2: T005, T006, T008, T012, T013, T015 — параллельно; T007 → T010 → T011 — последовательно.
- US1: T016, T017, T018, T022 — параллельно.
- US2: T023–T026, T029, T030 — параллельно; затем T027; T028 — в любой момент.
- US3: T031, T035, T038, T039, T044, T045 — параллельно; T032 → T033, T034; T033 + T038 + T039 → T040 → T042; T033 → T043.

---

## Пример параллельного запуска: User Story 1

```text
Одновременно:
  T016 [US1] server/api/products/[slug].get.ts
  T017 [US1] app/composables/useCatalogQuery.ts
  T018 [US1] app/components/Catalog/ProductCard.vue
  T022 [US1] tests/unit/catalogQuery.test.ts
Затем: T019 → T020, и T021
```

## Пример параллельного запуска: User Story 2

```text
Одновременно:
  T023 Filters.vue · T024 SortSelect.vue · T025 ActiveFilters.vue · T026 MobileFiltersSheet.vue
  T028 Home/CategoryStrip.vue · T029 filterProducts.test.ts · T030 products.test.ts
Затем: T027 (встраивание в catalog.vue)
```

## Пример параллельного запуска: User Story 3

```text
Одновременно:
  T031 lookup.get.ts · T035 SizePicker.vue · T038 LineItem.vue · T039 Summary.vue · T044 checkout.vue
Затем: T032 → T033, T034; T040 → T041, T042; T036; T037; T043; T045
```

---

## Стратегия реализации

### Сначала MVP (только User Story 1)

1. Phase 1 + Phase 2.
2. Phase 3 (US1).
3. **Стоп и проверка**: quickstart.md, раздел 2. Каталог уже можно показывать.

### Поэтапная поставка

1. Основа → US1 → проверка → демо (MVP).
2. + US2 → проверка раздела 3 → демо.
3. + US3 → проверка раздела 4 → демо.
4. Polish → полный прогон quickstart.md.

## Заметки

- [P] = разные файлы, нет зависимостей от незавершённых задач.
- Метка [USn] связывает задачу с историей для отслеживания.
- После каждой задачи или логической группы — коммит.
- На каждой контрольной точке историю можно проверить отдельно.

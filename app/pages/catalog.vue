<template>
    <main class="mx-auto max-w-[1400px] px-5 py-10 md:px-8 md:py-16">
        <div class="border-b border-line pb-5">
            <h1 class="font-display text-3xl uppercase tracking-tight text-ink sm:text-5xl">Каталог</h1>
        </div>

        <div class="mt-8 grid gap-8 md:grid-cols-[240px_1fr] lg:grid-cols-[260px_1fr]">
            <aside class="hidden md:block" aria-label="Фильтры">
                <CatalogFilters v-if="facets" :query="query" :facets="facets" @update="update" />
            </aside>

            <div class="min-w-0">
                <div class="flex flex-col gap-4">
                    <CatalogMobileFiltersSheet v-if="facets" :query="query" :facets="facets" :total="total"
                        @update="update" />

                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <p class="font-mono text-xs uppercase tracking-widest text-ink/50" aria-live="polite">
                            Найдено {{ total }} {{ plural(total, PRODUCT_FORMS) }}
                            <span v-if="pending" class="ml-2 inline-block h-2 w-2 animate-pulse bg-signal align-middle"
                                aria-hidden="true" />
                        </p>
                        <CatalogSortSelect :model-value="query.sort" @update:model-value="update({ sort: $event })" />
                    </div>

                    <CatalogActiveFilters :query="query" @remove="update" @reset="reset()" />
                </div>

                <div class="mt-6">
                    <CatalogGrid :items="data?.items ?? []" :total="total" :has-more="data?.hasMore ?? false"
                        :pending="pending" :error="error" @more="update({ page: query.page + 1 }, { replace: true })"
                        @retry="refresh()" @reset="reset()" />
                </div>
            </div>
        </div>
    </main>
</template>

<script setup lang="ts">
import type { CatalogResponse } from '#shared/types/catalog'

const route = useRoute()
const router = useRouter()
const { query, update, reset } = useCatalogQuery()

const { data, pending, error, refresh } = await useFetch<CatalogResponse>('/api/products', {
    query: computed(() => serializeCatalogQuery(query.value)),
    key: 'catalog'
})

const total = computed(() => data.value?.total ?? 0)
const facets = computed(() => data.value?.facets)

// Если сервер отбросил некорректные значения, убираем их и из адреса страницы.
watch(data, (d) => {
    if (!d || import.meta.server) return
    const normalized = serializeCatalogQuery(d.applied)
    // Ответ устарел (покупатель уже сменил фильтры) — ничего не трогаем.
    if (JSON.stringify(normalized) !== JSON.stringify(serializeCatalogQuery(query.value))) return
    const raw = route.query
    const same = Object.keys(raw).length === Object.keys(normalized).length
        && Object.entries(normalized).every(([k, v]) => raw[k] === v)
    if (!same) router.replace({ path: route.path, query: normalized })
}, { immediate: true })

useHead({ title: 'Каталог — STRIDE' })
</script>

<template>
    <div>
        <div v-if="error && !items.length" class="flex flex-col items-start gap-4 border border-line bg-paper px-6 py-12">
            <p class="font-display text-2xl uppercase text-ink">Не удалось загрузить каталог</p>
            <button type="button" :class="btnClass" @click="emit('retry')">Повторить</button>
        </div>

        <div v-else-if="!pending && !items.length" class="flex flex-col items-start gap-4 border border-line bg-paper px-6 py-12">
            <p class="font-display text-2xl uppercase text-ink">Ничего не найдено</p>
            <p class="font-sans text-sm text-ink/60">Попробуйте изменить или снять часть фильтров.</p>
            <button type="button" :class="btnClass" @click="emit('reset')">Сбросить фильтры</button>
        </div>

        <template v-else>
            <ul class="grid grid-cols-2 gap-4 transition-opacity md:grid-cols-3 md:gap-5 xl:grid-cols-4"
                :class="{ 'opacity-50': pending }" :aria-busy="pending">
                <li v-for="product in items" :key="product.id">
                    <CatalogProductCard :product="product">
                        <template #action>
                            <CatalogSizePicker :product="product" />
                        </template>
                    </CatalogProductCard>
                </li>
            </ul>

            <div v-if="hasMore" class="mt-10 flex justify-center">
                <button type="button" :class="btnClass" :disabled="pending" @click="emit('more')">
                    Показать ещё
                </button>
            </div>
        </template>
    </div>
</template>

<script setup lang="ts">
import type { Product } from '#shared/types/catalog'

defineProps<{
    items: Product[]
    total: number
    hasMore: boolean
    pending: boolean
    error: unknown
}>()

const emit = defineEmits<{ more: [], retry: [], reset: [] }>()

const btnClass = 'border border-ink bg-ink px-6 py-3 font-sans text-sm font-semibold uppercase tracking-wide text-paper transition-colors hover:bg-signal hover:border-signal disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal'
</script>

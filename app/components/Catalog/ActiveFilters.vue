<template>
    <ul v-if="chips.length" class="flex flex-wrap items-center gap-2" aria-label="Выбранные фильтры">
        <li v-for="chip in chips" :key="chip.key">
            <button type="button" :aria-label="`Убрать фильтр «${chip.label}»`"
                class="flex items-center gap-x-2 border border-ink bg-paper px-3 py-1.5 font-sans text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                @click="emit('remove', chip.patch)">
                {{ chip.label }}
                <span aria-hidden="true">×</span>
            </button>
        </li>
        <li>
            <button type="button"
                class="px-2 py-1.5 font-mono text-[11px] uppercase tracking-widest text-signal underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                @click="emit('reset')">
                Сбросить всё
            </button>
        </li>
    </ul>
</template>

<script setup lang="ts">
import type { CatalogQuery } from '#shared/types/catalog'

const props = defineProps<{ query: CatalogQuery }>()
const emit = defineEmits<{ remove: [patch: Partial<CatalogQuery>], reset: [] }>()

const chips = computed(() => {
    const q = props.query
    const out: { key: string, label: string, patch: Partial<CatalogQuery> }[] = []
    for (const c of q.category) {
        out.push({ key: `c-${c}`, label: categoryName(c), patch: { category: q.category.filter(x => x !== c) } })
    }
    for (const s of q.size) {
        out.push({ key: `s-${s}`, label: `Размер ${s}`, patch: { size: q.size.filter(x => x !== s) } })
    }
    if (q.priceMin !== undefined) out.push({ key: 'pmin', label: `от ${formatPrice(q.priceMin)}`, patch: { priceMin: undefined } })
    if (q.priceMax !== undefined) out.push({ key: 'pmax', label: `до ${formatPrice(q.priceMax)}`, patch: { priceMax: undefined } })
    if (q.sale) out.push({ key: 'sale', label: 'Со скидкой', patch: { sale: false } })
    return out
})
</script>

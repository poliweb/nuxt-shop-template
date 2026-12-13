<template>
    <div class="flex flex-col gap-8">
        <fieldset>
            <legend :class="legendClass">Категория</legend>
            <div class="mt-3 flex flex-col gap-2">
                <label v-for="c in facets.categories" :key="c.slug"
                    class="flex cursor-pointer items-center gap-x-3 font-sans text-sm text-ink">
                    <input type="checkbox" :checked="query.category.includes(c.slug)" :class="checkClass"
                        @change="toggleCategory(c.slug)" />
                    <span class="flex-1">{{ c.name }}</span>
                    <span class="font-mono text-xs text-ink/40">{{ c.count }}</span>
                </label>
            </div>
        </fieldset>

        <fieldset>
            <legend :class="legendClass">Размер (RU)</legend>
            <div class="mt-3 grid grid-cols-4 gap-1.5">
                <button v-for="s in facets.sizes" :key="s" type="button" :aria-pressed="query.size.includes(s)"
                    :aria-label="`Размер ${s}`"
                    class="border py-2 font-mono text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                    :class="query.size.includes(s) ? 'border-ink bg-ink text-paper' : 'border-line bg-paper text-ink hover:border-ink'"
                    @click="toggleSize(s)">
                    {{ s }}
                </button>
            </div>
        </fieldset>

        <fieldset>
            <legend :class="legendClass">Цена, ₽</legend>
            <div class="mt-3 flex items-center gap-x-2">
                <label class="flex-1">
                    <span class="sr-only">Цена от</span>
                    <input v-model="priceMin" type="number" inputmode="numeric" min="0" step="100"
                        :placeholder="`от ${facets.price.min}`" :class="inputClass" />
                </label>
                <span class="text-ink/40" aria-hidden="true">—</span>
                <label class="flex-1">
                    <span class="sr-only">Цена до</span>
                    <input v-model="priceMax" type="number" inputmode="numeric" min="0" step="100"
                        :placeholder="`до ${facets.price.max}`" :class="inputClass" />
                </label>
            </div>
        </fieldset>

        <fieldset>
            <legend class="sr-only">Скидки</legend>
            <label class="flex cursor-pointer items-center gap-x-3 font-sans text-sm text-ink">
                <input type="checkbox" :checked="query.sale" :class="checkClass"
                    @change="emit('update', { sale: !query.sale })" />
                Со скидкой
            </label>
        </fieldset>
    </div>
</template>

<script setup lang="ts">
import type { CatalogFacets, CatalogQuery, CategorySlug } from '#shared/types/catalog'

const props = defineProps<{ query: CatalogQuery, facets: CatalogFacets }>()
const emit = defineEmits<{ update: [patch: Partial<CatalogQuery>] }>()

const legendClass = 'font-mono text-xs uppercase tracking-widest text-ink/60'
const checkClass = 'h-4 w-4 accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal'
const inputClass = 'w-full border border-line bg-paper px-3 py-2 font-mono text-sm text-ink placeholder:text-ink/30 focus:border-ink focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal'

function toggle<T>(list: T[], v: T): T[] {
    return list.includes(v) ? list.filter(x => x !== v) : [...list, v]
}

function toggleCategory(slug: CategorySlug) {
    emit('update', { category: toggle(props.query.category, slug) })
}

function toggleSize(size: string) {
    emit('update', { size: toggle(props.query.size, size) })
}

// Поля цены: локальное значение + применение через 400 мс после окончания ввода.
const priceMin = ref<string | number>(props.query.priceMin ?? '')
const priceMax = ref<string | number>(props.query.priceMax ?? '')

watch(() => props.query.priceMin, v => { if (String(v ?? '') !== String(priceMin.value)) priceMin.value = v ?? '' })
watch(() => props.query.priceMax, v => { if (String(v ?? '') !== String(priceMax.value)) priceMax.value = v ?? '' })

function toNum(v: string | number): number | undefined {
    const s = String(v).trim()
    if (!/^\d+$/.test(s)) return undefined
    return Number(s)
}

let timer: ReturnType<typeof setTimeout> | undefined
watch([priceMin, priceMax], ([min, max]) => {
    clearTimeout(timer)
    timer = setTimeout(() => {
        const nextMin = toNum(min)
        const nextMax = toNum(max)
        if (nextMin === props.query.priceMin && nextMax === props.query.priceMax) return
        emit('update', { priceMin: nextMin, priceMax: nextMax })
    }, 400)
})

onBeforeUnmount(() => clearTimeout(timer))
</script>

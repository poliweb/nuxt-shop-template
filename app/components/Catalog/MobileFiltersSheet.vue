<template>
    <div class="md:hidden">
        <button ref="trigger" type="button" aria-haspopup="dialog" :aria-expanded="open"
            class="flex w-full items-center justify-center gap-x-2 border border-ink bg-paper px-4 py-3 font-sans text-sm font-semibold uppercase tracking-wide text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
            @click="show">
            Фильтры<span v-if="activeCount"> ({{ activeCount }})</span>
        </button>

        <Teleport to="body">
            <div v-if="open" class="fixed inset-0 z-[60] flex items-end bg-ink/40" @click.self="hide">
                <div ref="panel" role="dialog" aria-modal="true" :aria-labelledby="titleId" tabindex="-1"
                    class="flex max-h-[85vh] w-full flex-col bg-court outline-none">
                    <div class="flex items-center justify-between border-b border-line px-5 py-4">
                        <h2 :id="titleId" class="font-display text-xl uppercase text-ink">Фильтры</h2>
                        <button type="button" aria-label="Закрыть фильтры"
                            class="p-1 text-ink/60 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                            @click="hide">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                                <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
                            </svg>
                        </button>
                    </div>
                    <div class="flex-1 overflow-y-auto px-5 py-6">
                        <CatalogFilters :query="query" :facets="facets" @update="emit('update', $event)" />
                    </div>
                    <div class="border-t border-line bg-paper px-5 py-4">
                        <button type="button"
                            class="w-full bg-ink px-6 py-3 font-sans text-sm font-semibold uppercase tracking-wide text-paper hover:bg-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                            @click="hide">
                            Показать {{ total }} {{ plural(total, PRODUCT_FORMS) }}
                        </button>
                    </div>
                </div>
            </div>
        </Teleport>
    </div>
</template>

<script setup lang="ts">
import type { CatalogFacets, CatalogQuery } from '#shared/types/catalog'

const props = defineProps<{ query: CatalogQuery, facets: CatalogFacets, total: number }>()
const emit = defineEmits<{ update: [patch: Partial<CatalogQuery>] }>()

const open = ref(false)
const trigger = ref<HTMLElement | null>(null)
const panel = ref<HTMLElement | null>(null)
const titleId = useId()
const dialog = useDialog(panel, { onClose: hide })

const activeCount = computed(() => {
    const q = props.query
    return q.category.length + q.size.length + (q.sale ? 1 : 0)
        + (q.priceMin !== undefined ? 1 : 0) + (q.priceMax !== undefined ? 1 : 0)
})

function show() {
    open.value = true
    dialog.open(trigger.value)
}

function hide() {
    open.value = false
    dialog.close()
}
</script>

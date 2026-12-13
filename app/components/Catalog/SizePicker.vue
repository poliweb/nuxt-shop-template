<template>
    <div>
        <button ref="trigger" type="button" :disabled="!inStock"
            :aria-label="inStock ? `Добавить в корзину: ${product.name}` : `${product.name}: нет в наличии`"
            aria-haspopup="dialog" :aria-expanded="open"
            class="flex h-9 items-center justify-center bg-ink text-paper transition-colors hover:bg-signal disabled:cursor-not-allowed disabled:bg-ink/20 disabled:text-ink/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            :class="inStock ? 'w-9' : 'px-2'" @click.prevent.stop="show">
            <IconsCart v-if="inStock" class="h-4 w-4" />
            <span v-else class="font-mono text-[10px] uppercase tracking-wider">Нет в наличии</span>
        </button>

        <Teleport to="body">
            <div v-if="open" class="fixed inset-0 z-[60] flex items-end justify-center bg-ink/30 p-4 sm:items-center"
                @click.self="hide">
                <div ref="panel" role="dialog" aria-modal="true" :aria-labelledby="titleId" tabindex="-1"
                    class="w-full max-w-sm border border-ink bg-paper p-5 shadow-xl outline-none">
                    <div class="flex items-start justify-between gap-x-4">
                        <h2 :id="titleId" class="font-display text-xl uppercase leading-tight text-ink">
                            Выберите размер — {{ product.name }}
                        </h2>
                        <button type="button" aria-label="Закрыть"
                            class="-m-1 p-1 text-ink/60 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                            @click="hide">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                                <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
                            </svg>
                        </button>
                    </div>
                    <p class="mt-1 font-mono text-xs text-ink/50">{{ formatPrice(product.price) }} · RU</p>

                    <div class="mt-4 grid grid-cols-4 gap-2">
                        <button v-for="s in product.sizes" :key="s.size" type="button" :disabled="!s.available"
                            :aria-label="s.available ? `Размер ${s.size}` : `Размер ${s.size}, нет в наличии`"
                            class="border py-2.5 font-mono text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                            :class="s.available ? 'border-line bg-paper text-ink hover:border-ink hover:bg-ink hover:text-paper' : 'cursor-not-allowed border-line text-ink/30 line-through'"
                            @click="choose(s.size)">
                            {{ s.size }}
                        </button>
                    </div>
                </div>
            </div>
        </Teleport>
    </div>
</template>

<script setup lang="ts">
import type { Product } from '#shared/types/catalog'

const props = defineProps<{ product: Product }>()

const open = ref(false)
const trigger = ref<HTMLElement | null>(null)
const panel = ref<HTMLElement | null>(null)
const titleId = useId()

const inStock = computed(() => props.product.sizes.some(s => s.available))

const dialog = useDialog(panel, { onClose: hide })
const { add } = useCart()

function show() {
    if (!inStock.value) return
    open.value = true
    dialog.open(trigger.value)
}

function hide() {
    open.value = false
    dialog.close()
}

function choose(size: string) {
    add(props.product.id, size)
    hide()
}
</script>

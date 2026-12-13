<template>
    <Teleport to="body">
        <Transition enter-from-class="opacity-0" leave-to-class="opacity-0"
            enter-active-class="transition-opacity duration-200" leave-active-class="transition-opacity duration-200">
            <div v-if="drawerOpen" class="fixed inset-0 z-[60] bg-ink/40" @click.self="close">
                <aside ref="panel" role="dialog" aria-modal="true" :aria-labelledby="titleId" tabindex="-1"
                    class="ml-auto flex h-full w-[min(420px,100vw)] flex-col bg-paper shadow-2xl outline-none">
                    <div class="flex items-center justify-between border-b border-line px-5 py-4">
                        <h2 :id="titleId" class="font-display text-2xl uppercase text-ink">Корзина</h2>
                        <button type="button" aria-label="Закрыть корзину"
                            class="p-1 text-ink/60 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                            @click="close">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                                <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
                            </svg>
                        </button>
                    </div>

                    <div v-if="!view.items.length" class="flex flex-1 flex-col items-start gap-4 px-5 py-10">
                        <p class="font-display text-xl uppercase text-ink">Корзина пуста</p>
                        <NuxtLink to="/catalog"
                            class="font-mono text-xs uppercase tracking-widest text-signal underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                            @click="close">
                            Перейти в каталог →
                        </NuxtLink>
                    </div>

                    <template v-else>
                        <div class="flex-1 overflow-y-auto px-5" @click="onInnerClick">
                            <ul v-if="loading" class="divide-y divide-line" aria-busy="true">
                                <li v-for="n in Math.min(view.items.length, 4)" :key="n" class="flex gap-4 py-4">
                                    <div class="h-20 w-20 animate-pulse bg-line/50" />
                                    <div class="flex flex-1 flex-col gap-2">
                                        <div class="h-3 w-2/3 animate-pulse bg-line/50" />
                                        <div class="h-3 w-1/3 animate-pulse bg-line/50" />
                                    </div>
                                </li>
                            </ul>
                            <ul v-else class="divide-y divide-line">
                                <CartLineItem v-for="item in view.items" :key="`${item.productId}-${item.size}`"
                                    :item="item" compact />
                            </ul>
                        </div>
                        <div class="border-t border-line px-5 py-5">
                            <CartSummary :count="view.count" :total="view.total" :has-available="view.hasAvailable"
                                show-cart-link @navigate="close" />
                        </div>
                    </template>
                </aside>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup lang="ts">
const { drawerOpen } = useCart()
const { view, loading } = useCartView()

const panel = ref<HTMLElement | null>(null)
const titleId = useId()
const dialog = useDialog(panel, { onClose: close })

function close() {
    drawerOpen.value = false
}

watch(drawerOpen, async (isOpen) => {
    if (isOpen) {
        await nextTick()
        // Если открыли из шапки — фокус вернётся на иконку корзины.
        dialog.open(document.querySelector<HTMLElement>('[data-cart-trigger]'))
    }
    else {
        dialog.close()
    }
})

// Переход по любой ссылке внутри панели закрывает её.
function onInnerClick(e: MouseEvent) {
    if ((e.target as HTMLElement).closest('a')) close()
}

// Смена страницы (например, «Назад» в браузере) тоже закрывает панель.
const route = useRoute()
watch(() => route.fullPath, close)
</script>

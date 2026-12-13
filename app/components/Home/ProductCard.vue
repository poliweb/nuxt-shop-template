<template>
    <article class="group border border-line bg-paper transition-all hover:-translate-y-1 hover:border-ink">
        <div class="relative aspect-square" :class="tintClass">
            <span v-if="product.tag"
                class="absolute left-3 top-3 bg-ink px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-paper">
                {{ product.tag }}
            </span>

            <button class="absolute right-3 top-3 text-ink/40 transition-colors hover:text-signal" aria-label="В избранное">
                <IconsFavorite class="h-5 w-5" />
            </button>

            <div class="flex h-full items-center justify-center p-8">
                <img src="/img/NikeShoes.png" alt=""
                    class="w-full mix-blend-multiply grayscale contrast-125 transition-transform duration-300 group-hover:-translate-y-1" />
            </div>
        </div>

        <div class="ticket-edge flex flex-col gap-1 px-4 py-4">
            <p class="font-mono text-[11px] uppercase tracking-widest text-ink/40">{{ product.category }}</p>
            <h3 class="font-sans text-sm font-semibold text-ink">{{ product.name }}</h3>

            <div class="mt-2 flex items-center justify-between">
                <div class="flex items-baseline gap-x-2">
                    <span class="font-display text-lg text-ink">{{ product.price.toLocaleString('ru-RU') }} ₽</span>
                    <span v-if="product.oldPrice" class="font-mono text-xs text-ink/35 line-through">
                        {{ product.oldPrice.toLocaleString('ru-RU') }} ₽
                    </span>
                </div>

                <button
                    class="flex h-9 w-9 items-center justify-center bg-ink text-paper transition-colors hover:bg-signal"
                    aria-label="Добавить в корзину">
                    <IconsCart class="h-4 w-4" />
                </button>
            </div>
        </div>
    </article>
</template>

<script setup>
const props = defineProps({
    product: { type: Object, required: true }
})

const tintClass = computed(() => (props.product.tint === 'deep' ? 'bg-deep/10' : 'bg-signal/10'))
</script>

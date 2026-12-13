<template>
    <li class="flex gap-4 py-4" :class="{ 'opacity-60': unavailable }">
        <div class="h-20 w-20 shrink-0 border border-line sm:h-24 sm:w-24"
            :class="item.product?.tint === 'deep' ? 'bg-deep/10' : 'bg-signal/10'">
            <img v-if="item.product" :src="item.product.image" alt=""
                class="h-full w-full object-contain p-2 mix-blend-multiply grayscale contrast-125" />
        </div>

        <div class="flex min-w-0 flex-1 flex-col gap-1">
            <div class="flex items-start justify-between gap-x-3">
                <div class="min-w-0">
                    <NuxtLink v-if="item.product" :to="`/product/${item.product.slug}`"
                        class="font-sans text-sm font-semibold text-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal">
                        {{ item.product.name }}
                    </NuxtLink>
                    <span v-else class="font-sans text-sm font-semibold text-ink">Товар больше не продаётся</span>
                    <p class="font-mono text-xs text-ink/50">Размер {{ item.size }}</p>
                </div>
                <p v-if="!unavailable && item.product" class="shrink-0 font-display text-base text-ink">
                    {{ formatPrice(item.product.price * item.qty) }}
                </p>
            </div>

            <p v-if="unavailable" class="font-mono text-[11px] font-semibold uppercase tracking-widest text-signal">
                Нет в наличии
            </p>
            <p v-else-if="item.product && !compact" class="font-mono text-xs text-ink/50">
                {{ formatPrice(item.product.price) }} за пару
            </p>

            <div class="mt-auto flex items-center justify-between gap-x-3 pt-2">
                <div v-if="!unavailable" class="flex items-center border border-line" role="group"
                    :aria-label="`Количество: ${item.qty}`">
                    <button type="button" :class="qtyBtn" aria-label="Уменьшить количество"
                        @click="setQty(item.productId, item.size, item.qty - 1)">−</button>
                    <span class="w-8 text-center font-mono text-sm text-ink" aria-live="polite">{{ item.qty }}</span>
                    <button type="button" :class="qtyBtn" :disabled="item.qty >= MAX_QTY"
                        :aria-label="item.qty >= MAX_QTY ? 'Увеличить количество: не больше 10 пар' : 'Увеличить количество'"
                        :title="item.qty >= MAX_QTY ? 'Не больше 10 пар' : undefined"
                        @click="setQty(item.productId, item.size, item.qty + 1)">+</button>
                </div>
                <span v-else />
                <button type="button"
                    class="font-mono text-[11px] uppercase tracking-widest text-ink/50 hover:text-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                    @click="remove(item.productId, item.size)">
                    Удалить
                </button>
            </div>
            <p v-if="!unavailable && item.qty >= MAX_QTY" class="font-mono text-[11px] text-ink/40">Не больше 10 пар</p>
        </div>
    </li>
</template>

<script setup lang="ts">
import type { CartItemView } from '#shared/types/catalog'

const props = defineProps<{ item: CartItemView, compact?: boolean }>()

const { setQty, remove } = useCart()

const unavailable = computed(() => props.item.status === 'unavailable')

const qtyBtn = 'h-8 w-8 font-mono text-base text-ink transition-colors hover:bg-ink hover:text-paper disabled:cursor-not-allowed disabled:text-ink/20 disabled:hover:bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal'
</script>

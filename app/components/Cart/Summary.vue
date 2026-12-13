<template>
    <div class="flex flex-col gap-4">
        <dl class="flex flex-col gap-2">
            <div class="flex items-baseline justify-between">
                <dt class="font-mono text-xs uppercase tracking-widest text-ink/50">Товаров</dt>
                <dd class="font-mono text-sm text-ink">{{ count }}</dd>
            </div>
            <div class="flex items-baseline justify-between">
                <dt class="font-mono text-xs uppercase tracking-widest text-ink/50">Итого</dt>
                <dd class="font-display text-2xl text-ink">{{ formatPrice(total) }}</dd>
            </div>
        </dl>

        <NuxtLink v-if="hasAvailable" to="/checkout" :class="primary" @click="emit('navigate')">
            Оформить заказ
        </NuxtLink>
        <NuxtLink v-if="showCartLink" to="/cart" :class="secondary" @click="emit('navigate')">
            Перейти в корзину
        </NuxtLink>
    </div>
</template>

<script setup lang="ts">
defineProps<{ count: number, total: number, hasAvailable: boolean, showCartLink?: boolean }>()
const emit = defineEmits<{ navigate: [] }>()

const base = 'block w-full px-6 py-3 text-center font-sans text-sm font-semibold uppercase tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal'
const primary = `${base} bg-ink text-paper hover:bg-signal`
const secondary = `${base} border border-ink text-ink hover:bg-ink hover:text-paper`
</script>

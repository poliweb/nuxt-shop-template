<template>
    <div v-if="!view.items.length" class="mt-8 flex flex-col items-start gap-4 border border-line bg-paper px-6 py-12">
        <p class="font-display text-2xl uppercase text-ink">Корзина пуста</p>
        <NuxtLink to="/catalog"
            class="bg-ink px-6 py-3 font-sans text-sm font-semibold uppercase tracking-wide text-paper hover:bg-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal">
            Перейти в каталог
        </NuxtLink>
    </div>

    <div v-else class="mt-8 grid items-start gap-8 md:grid-cols-[1fr_340px]">
        <div class="border border-line bg-paper px-5">
            <ul v-if="loading" class="divide-y divide-line" aria-busy="true">
                <li v-for="n in view.items.length" :key="n" class="flex gap-4 py-4">
                    <div class="h-24 w-24 animate-pulse bg-line/50" />
                    <div class="flex flex-1 flex-col gap-2">
                        <div class="h-3 w-2/3 animate-pulse bg-line/50" />
                        <div class="h-3 w-1/3 animate-pulse bg-line/50" />
                    </div>
                </li>
            </ul>
            <ul v-else class="divide-y divide-line">
                <CartLineItem v-for="item in view.items" :key="`${item.productId}-${item.size}`" :item="item" />
            </ul>
        </div>

        <div class="border border-line bg-paper p-5 md:sticky md:top-32">
            <CartSummary :count="view.count" :total="view.total" :has-available="view.hasAvailable" />
        </div>
    </div>
</template>

<script setup lang="ts">
// Отдельный компонент, чтобы useCartView() (запрос только в браузере) жил внутри <ClientOnly>.
const { view, loading } = useCartView()
</script>

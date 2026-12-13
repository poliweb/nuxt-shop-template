<template>
    <section class="mx-auto max-w-[1400px] px-5 py-16 md:px-8 md:py-24">
        <div class="flex items-end justify-between border-b border-line pb-5">
            <h2 class="font-display text-3xl uppercase tracking-tight text-ink sm:text-4xl">Хиты продаж</h2>
            <p class="font-mono text-xs uppercase tracking-widest text-ink/40">{{ products.length }} моделей</p>
        </div>

        <div class="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            <HomeProductCard v-for="product in products" :key="product.id" :product="product" />
        </div>
    </section>
</template>

<script setup>
const products = [
    { id: 1, name: 'Pulse Runner', category: 'Бег', price: 12990, tag: 'Хит', tint: 'signal' },
    { id: 2, name: 'Court Vector', category: 'Баскетбол', price: 15490, tint: 'deep' },
    { id: 3, name: 'Street Lane', category: 'Улица', price: 9990, oldPrice: 13990, tag: '-30%', tint: 'signal' },
    { id: 4, name: 'Cinder Track', category: 'Бег', price: 13990, tag: 'Новинка', tint: 'deep' },
]
</script>

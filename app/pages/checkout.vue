<template>
    <main class="mx-auto flex min-h-[60vh] max-w-[1400px] flex-col items-start justify-center gap-6 px-5 py-24 md:px-8">
        <p class="font-mono text-xs uppercase tracking-widest text-signal">Оформление заказа</p>
        <h1 class="font-display text-4xl uppercase tracking-tight text-ink sm:text-6xl">Оформление скоро появится</h1>
        <p class="max-w-prose font-sans text-sm text-ink/70">
            Мы готовим удобное оформление заказа. Ваша корзина сохранена — вы сможете вернуться к ней в любой момент.
        </p>
        <NuxtLink to="/cart"
            class="font-mono text-xs uppercase tracking-widest text-ink underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal">
            ← Вернуться в корзину
        </NuxtLink>
    </main>
</template>

<script setup lang="ts">
useHead({ title: 'Оформление заказа — STRIDE' })
</script>

<template>
    <main class="mx-auto max-w-[1400px] px-5 py-10 md:px-8 md:py-16">
        <div class="border-b border-line pb-5">
            <h1 class="font-display text-3xl uppercase tracking-tight text-ink sm:text-5xl">Корзина</h1>
        </div>

        <ClientOnly>
            <CartPageContent />
            <template #fallback>
                <div class="mt-8 grid gap-8 md:grid-cols-[1fr_340px]" aria-busy="true">
                    <div class="flex flex-col gap-4">
                        <div v-for="n in 3" :key="n" class="h-24 animate-pulse bg-line/40" />
                    </div>
                    <div class="h-48 animate-pulse bg-line/40" />
                </div>
            </template>
        </ClientOnly>
    </main>
</template>

<script setup lang="ts">
useHead({ title: 'Корзина — STRIDE' })
</script>

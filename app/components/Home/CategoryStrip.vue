<template>
    <section class="mx-auto max-w-[1400px] px-5 md:px-8">
        <div class="scrollbar-none flex gap-3 overflow-x-auto pb-2">
            <NuxtLink v-for="category in categories" :key="category.name"
                :to="{ path: '/catalog', query: { category: category.slug } }"
                class="group flex shrink-0 items-center gap-x-2 rounded-sm border border-line bg-paper px-5 py-3 transition-colors hover:border-ink hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal">
                <span class="h-1.5 w-1.5 shrink-0 bg-signal" />
                <span class="font-sans text-sm font-medium uppercase tracking-wide text-ink transition-colors group-hover:text-paper">
                    {{ category.name }}
                </span>
            </NuxtLink>
        </div>
    </section>
</template>

<script setup>
const categories = [
    { name: 'Бег', slug: 'run' },
    { name: 'Баскетбол', slug: 'basketball' },
    { name: 'Улица', slug: 'street' },
    { name: 'Тренировки', slug: 'training' },
    { name: 'Скейт', slug: 'skate' },
]
</script>

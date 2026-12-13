<template>
    <section class="border-y border-line bg-paper">
        <div class="mx-auto grid max-w-[1400px] grid-cols-2 gap-x-6 gap-y-8 px-5 py-10 md:grid-cols-4 md:px-8">
            <div v-for="feature in features" :key="feature.title" class="flex items-start gap-x-3">
                <span class="mt-1 h-2 w-2 shrink-0 bg-signal" />
                <div>
                    <p class="font-sans text-sm font-semibold text-ink">{{ feature.title }}</p>
                    <p class="mt-1 font-mono text-xs leading-relaxed text-ink/50">{{ feature.text }}</p>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
const features = [
    { title: 'Доставка', text: 'по РФ за 2–4 дня' },
    { title: 'Возврат', text: '30 дней на обмен' },
    { title: 'Оригинал', text: 'официальный дистрибьютор' },
    { title: 'Оплата', text: 'частями, без переплат' },
]
</script>

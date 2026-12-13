<template>
    <section class="mx-auto max-w-[1400px] px-5 py-16 md:px-8 md:py-20">
        <div class="flex flex-col items-start justify-between gap-6 border border-dashed border-line p-8 md:flex-row md:items-center md:p-12">
            <div>
                <h2 class="font-display text-2xl uppercase tracking-tight text-ink sm:text-3xl">Будь в курсе дропов</h2>
                <p class="mt-2 font-mono text-xs uppercase tracking-wide text-ink/50">Письмо по пятницам. Никакого спама.</p>
            </div>

            <form v-if="!subscribed" class="flex w-full max-w-sm gap-x-2" @submit.prevent="subscribed = true">
                <input v-model="email" type="email" required placeholder="you@mail.ru"
                    class="w-full border border-line bg-paper px-4 py-3 font-sans text-sm text-ink placeholder:text-ink/30 focus:border-ink focus:outline-none" />
                <button type="submit"
                    class="shrink-0 bg-signal px-5 py-3 text-sm font-semibold uppercase tracking-wide text-paper transition-transform hover:-translate-y-0.5">
                    Подписаться
                </button>
            </form>
            <p v-else class="font-mono text-sm text-ink">Готово — ждите письмо в пятницу.</p>
        </div>
    </section>
</template>

<script setup>
const email = ref('')
const subscribed = ref(false)
</script>

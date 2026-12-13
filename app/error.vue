<template>
    <NuxtLayout>
        <main class="mx-auto flex min-h-[60vh] max-w-[1400px] flex-col items-start justify-center gap-6 px-5 py-24 md:px-8">
            <p class="font-mono text-xs uppercase tracking-widest text-signal">Ошибка {{ error.statusCode }}</p>
            <h1 class="font-display text-4xl uppercase tracking-tight text-ink sm:text-6xl">{{ title }}</h1>
            <button type="button"
                class="bg-ink px-6 py-3 font-sans text-sm font-semibold uppercase tracking-wide text-paper transition-colors hover:bg-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                @click="clearError({ redirect: '/catalog' })">
                Перейти в каталог
            </button>
        </main>
    </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const title = computed(() => {
    // Свои сообщения пишем по-русски; служебные английские от Nuxt/h3 не показываем.
    const msg = props.error.message
    const own = msg && /[а-яё]/i.test(msg) ? msg : undefined
    if (props.error.statusCode === 404) return own ?? 'Страница не найдена'
    return own ?? 'Что-то пошло не так'
})

useHead({ title: computed(() => `${title.value} — STRIDE`) })
</script>

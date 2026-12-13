<template>
    <div class="sticky top-0 z-50">
        <!-- Бегущая строка -->
        <div class="overflow-hidden bg-ink py-2 text-paper">
            <div class="flex w-max animate-marquee gap-x-10 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.2em]">
                <span v-for="n in 2" :key="n" class="flex items-center gap-x-10">
                    <span v-for="(item, i) in tickerItems" :key="i" class="flex items-center gap-x-10">
                        {{ item }}
                        <span class="text-signal">•</span>
                    </span>
                </span>
            </div>
        </div>

        <!-- Основная шапка -->
        <section class="border-b border-line bg-paper/90 backdrop-blur">
            <div class="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 md:px-8">
                <NuxtLink to="/" @click="menuOpen = false">
                    <Logo />
                </NuxtLink>

                <nav class="hidden items-center gap-x-8 md:flex">
                    <NuxtLink v-for="item in menuItems" :key="item.link" :to="item.link"
                        class="underline-grow font-sans text-sm font-medium uppercase tracking-wide text-ink/80 hover:text-ink">
                        {{ item.name }}
                    </NuxtLink>
                </nav>

                <div class="flex items-center gap-x-5 text-ink">
                    <button class="hidden transition-colors hover:text-signal md:block" aria-label="Профиль">
                        <IconsUser class="h-6 w-6" />
                    </button>
                    <button class="hidden transition-colors hover:text-signal md:block" aria-label="Избранное">
                        <IconsFavorite class="h-6 w-6" />
                    </button>
                    <button type="button" data-cart-trigger
                        class="relative transition-colors hover:text-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                        :aria-label="cartLabel" aria-haspopup="dialog" :aria-expanded="drawerOpen"
                        @click="drawerOpen = true">
                        <IconsCart class="h-6 w-6" />
                        <ClientOnly>
                            <span v-if="cartCount > 0" aria-hidden="true"
                                class="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-signal px-1 font-mono text-[10px] font-semibold text-paper">
                                {{ cartCount > 99 ? '99+' : cartCount }}
                            </span>
                        </ClientOnly>
                    </button>
                    <button class="text-ink md:hidden" aria-label="Меню" @click="menuOpen = !menuOpen">
                        <svg v-if="!menuOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
                        </svg>
                        <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
                        </svg>
                    </button>
                </div>
            </div>

            <!-- Мобильное меню -->
            <nav v-if="menuOpen" class="flex flex-col border-t border-line bg-paper px-5 py-4 md:hidden">
                <NuxtLink v-for="item in menuItems" :key="item.link" :to="item.link" @click="menuOpen = false"
                    class="border-b border-line py-3 font-sans text-sm font-medium uppercase tracking-wide text-ink last:border-none">
                    {{ item.name }}
                </NuxtLink>
                <div class="mt-3 flex items-center gap-x-6 pt-1 text-ink">
                    <button class="flex items-center gap-x-2 text-sm uppercase tracking-wide">
                        <IconsUser class="h-5 w-5" /> Профиль
                    </button>
                    <button class="flex items-center gap-x-2 text-sm uppercase tracking-wide">
                        <IconsFavorite class="h-5 w-5" /> Избранное
                    </button>
                </div>
            </nav>
        </section>
    </div>
</template>

<script setup>
const menuOpen = ref(false)

const { count: cartCount, drawerOpen } = useCart()
// Корзина известна только в браузере: до монтирования подпись совпадает с серверной.
const mounted = ref(false)
onMounted(() => { mounted.value = true })
const cartLabel = computed(() => mounted.value && cartCount.value > 0
    ? `Корзина, ${cartCount.value} ${plural(cartCount.value, PRODUCT_FORMS)}`
    : 'Корзина')

const menuItems = [
    { link: '/', name: 'главная' },
    { link: '/catalog', name: 'каталог' },
    { link: '/collections', name: 'коллекции' },
    { link: '/sale', name: 'распродажа' },
    { link: '/contacts', name: 'контакты' },
]

const tickerItems = [
    'бесплатная доставка от 5 000 ₽',
    'новый дроп каждую пятницу',
    'обмен и возврат — 30 дней',
]
</script>

<style scoped></style>

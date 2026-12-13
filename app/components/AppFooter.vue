<template>
    <footer class="bg-ink text-paper">
        <div class="mx-auto max-w-[1400px] px-5 py-16 md:px-8">
            <div class="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr_1.2fr]">
                <div>
                    <span class="font-display text-2xl font-semibold uppercase tracking-tight">
                        Stride<span class="text-signal">.</span>
                    </span>
                    <p class="mt-4 max-w-xs text-sm leading-relaxed text-paper/60">
                        Беговые, баскетбольные и уличные кроссовки для тех, кто задаёт темп города.
                    </p>
                </div>

                <div>
                    <h3 class="font-mono text-xs uppercase tracking-[0.2em] text-paper/40">Каталог</h3>
                    <ul class="mt-4 space-y-3 text-sm">
                        <li v-for="item in catalogLinks" :key="item">
                            <a href="#" class="underline-grow text-paper/80 hover:text-paper">{{ item }}</a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 class="font-mono text-xs uppercase tracking-[0.2em] text-paper/40">Покупателям</h3>
                    <ul class="mt-4 space-y-3 text-sm">
                        <li v-for="item in helpLinks" :key="item">
                            <a href="#" class="underline-grow text-paper/80 hover:text-paper">{{ item }}</a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 class="font-mono text-xs uppercase tracking-[0.2em] text-paper/40">Мы на связи</h3>
                    <p class="mt-4 text-sm text-paper/80">г. Москва, ул. Беговая, 12</p>
                    <a href="mailto:hello@stride.shop" class="underline-grow mt-1 inline-block text-sm text-paper/80 hover:text-paper">
                        hello@stride.shop
                    </a>
                    <div class="mt-5 flex gap-x-4 font-mono text-xs uppercase tracking-wide text-paper/60">
                        <a href="#" class="hover:text-signal">Telegram</a>
                        <a href="#" class="hover:text-signal">VK</a>
                    </div>
                </div>
            </div>

            <div class="mt-14 flex flex-col-reverse items-center justify-between gap-4 border-t border-paper/15 pt-6 md:flex-row">
                <p class="font-mono text-[11px] uppercase tracking-widest text-paper/40">
                    © {{ year }} Stride. Все права защищены.
                </p>
                <div class="flex gap-x-2 font-mono text-[10px] uppercase tracking-widest text-paper/50">
                    <span class="rounded-sm border border-paper/20 px-2 py-1">Visa</span>
                    <span class="rounded-sm border border-paper/20 px-2 py-1">Mastercard</span>
                    <span class="rounded-sm border border-paper/20 px-2 py-1">Мир</span>
                    <span class="rounded-sm border border-paper/20 px-2 py-1">СБП</span>
                </div>
            </div>
        </div>
    </footer>
</template>

<script setup>
const year = new Date().getFullYear()

const catalogLinks = ['Бег', 'Баскетбол', 'Улица', 'Тренировки', 'Скейт']
const helpLinks = ['Доставка', 'Возврат и обмен', 'Как выбрать размер', 'Контакты', 'О магазине']
</script>

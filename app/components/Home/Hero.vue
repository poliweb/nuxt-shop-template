<template>
    <section class="mx-auto max-w-[1400px] px-5 pb-16 pt-10 md:px-8 md:pb-24 md:pt-14">
        <div class="grid items-center gap-12 md:grid-cols-2 md:gap-8">
            <!-- Текст -->
            <div>
                <p class="font-mono text-xs uppercase tracking-[0.25em] text-signal">Дроп 03 — SS26</p>

                <h1 class="mt-4 font-display text-5xl uppercase leading-[0.95] tracking-tight text-ink sm:text-6xl lg:text-7xl">
                    Твой темп.<br />Твои правила.
                </h1>

                <p class="mt-6 max-w-md text-base leading-relaxed text-ink/70">
                    Беговые и уличные кроссовки для тех, кто задаёт ритм города.
                    Ограниченные дропы каждую пятницу — успей взять свой размер.
                </p>

                <div class="mt-8 flex flex-wrap items-center gap-4">
                    <NuxtLink to="/catalog"
                        class="bg-signal px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-paper transition-transform hover:-translate-y-0.5">
                        Смотреть дроп
                    </NuxtLink>
                    <NuxtLink to="/catalog"
                        class="border border-ink px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-ink transition-colors hover:bg-ink hover:text-paper">
                        Весь каталог
                    </NuxtLink>
                </div>

                <!-- Спецификация как на бирке коробки -->
                <dl class="ticket-edge mt-10 flex max-w-lg flex-wrap gap-x-8 gap-y-3 pt-5 font-mono text-xs uppercase tracking-wide text-ink/60">
                    <div><dt class="text-ink/40">Арт.</dt><dd>ST-0452</dd></div>
                    <div><dt class="text-ink/40">Цена от</dt><dd>12 990 ₽</dd></div>
                    <div><dt class="text-ink/40">Цвета</dt><dd>5</dd></div>
                    <div><dt class="text-ink/40">Размеры</dt><dd>35–46</dd></div>
                </dl>
            </div>

            <!-- Визуал -->
            <div class="relative">
                <div class="diagonal aspect-[4/3] bg-signal/15 md:aspect-square">
                    <div class="flex h-full w-full items-center justify-center p-10">
                        <img src="/img/NikeShoes.png" alt="Кроссовок дропа SS26"
                            class="w-full max-w-md -rotate-6" />
                    </div>
                </div>

                <div class="absolute right-6 top-4 rotate-6 border border-ink bg-paper px-3 py-2 shadow-[3px_3px_0_0_theme(colors.ink)] md:right-2">
                    <p class="font-mono text-[11px] font-semibold uppercase tracking-widest text-ink">New</p>
                </div>
            </div>
        </div>
    </section>
</template>

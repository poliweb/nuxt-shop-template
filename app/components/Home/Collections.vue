<template>
    <section class="mx-auto max-w-[1400px] px-5 py-16 md:px-8 md:py-24">
        <h2 class="font-display text-3xl uppercase tracking-tight text-ink sm:text-4xl">Коллекции</h2>

        <div class="mt-8 grid gap-4 md:grid-cols-2 md:gap-5">
            <NuxtLink to="/collections"
                class="group relative flex min-h-[22rem] flex-col justify-end overflow-hidden bg-ink p-8">
                <img src="/img/NikeShoes.png" alt=""
                    class="absolute -right-8 top-10 w-64 rotate-3 grayscale mix-blend-screen opacity-20 transition-transform duration-500 group-hover:scale-105" />
                <p class="font-mono text-xs uppercase tracking-widest text-paper/50">Бег</p>
                <h3 class="mt-2 max-w-xs font-display text-3xl uppercase leading-none text-paper">Бег по городу</h3>
            </NuxtLink>

            <div class="grid gap-4 md:gap-5">
                <NuxtLink to="/collections"
                    class="group relative flex min-h-[10rem] flex-col justify-end overflow-hidden bg-signal/15 p-6">
                    <img src="/img/NikeShoes.png" alt=""
                        class="absolute -right-6 -top-4 w-40 -rotate-6 grayscale mix-blend-multiply opacity-30 transition-transform duration-500 group-hover:scale-105" />
                    <p class="font-mono text-xs uppercase tracking-widest text-ink/50">Баскетбол</p>
                    <h3 class="mt-1 font-display text-2xl uppercase leading-none text-ink">Площадка</h3>
                </NuxtLink>

                <NuxtLink to="/collections"
                    class="group relative flex min-h-[10rem] flex-col justify-end overflow-hidden bg-deep/10 p-6">
                    <img src="/img/NikeShoes.png" alt=""
                        class="absolute -right-6 -top-4 w-40 rotate-6 grayscale mix-blend-multiply opacity-30 transition-transform duration-500 group-hover:scale-105" />
                    <p class="font-mono text-xs uppercase tracking-widest text-ink/50">Улица</p>
                    <h3 class="mt-1 font-display text-2xl uppercase leading-none text-ink">Уличный стиль</h3>
                </NuxtLink>
            </div>
        </div>
    </section>
</template>

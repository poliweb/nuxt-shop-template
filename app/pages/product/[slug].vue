<template>
    <main v-if="product" class="mx-auto max-w-[1400px] px-5 py-10 md:px-8 md:py-16">
        <NuxtLink to="/catalog"
            class="font-mono text-xs uppercase tracking-widest text-ink/60 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal">
            ← В каталог
        </NuxtLink>

        <div class="mt-6 grid gap-8 md:grid-cols-2 md:gap-12">
            <div class="relative aspect-square border border-line"
                :class="product.tint === 'deep' ? 'bg-deep/10' : 'bg-signal/10'">
                <span v-if="product.tag"
                    class="absolute left-4 top-4 bg-ink px-2 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-paper">
                    {{ product.tag }}
                </span>
                <div class="flex h-full items-center justify-center p-10">
                    <img :src="product.image" :alt="product.name" class="w-full mix-blend-multiply grayscale contrast-125" />
                </div>
            </div>

            <div class="flex flex-col gap-6">
                <div>
                    <p class="font-mono text-xs uppercase tracking-widest text-ink/40">{{ categoryName(product.category) }}</p>
                    <h1 class="mt-2 font-display text-4xl uppercase tracking-tight text-ink sm:text-5xl">{{ product.name }}</h1>
                    <div class="mt-4 flex items-baseline gap-x-3">
                        <span class="font-display text-3xl text-ink">{{ formatPrice(product.price) }}</span>
                        <span v-if="product.oldPrice" class="font-mono text-sm text-ink/40 line-through">
                            <span class="sr-only">Старая цена: </span>{{ formatPrice(product.oldPrice) }}
                        </span>
                    </div>
                </div>

                <p class="max-w-prose font-sans text-sm leading-relaxed text-ink/70">{{ product.description }}</p>

                <div>
                    <p :id="sizeLabelId" class="font-mono text-xs uppercase tracking-widest text-ink/60">Размер (RU)</p>
                    <div ref="sizeGroup" role="radiogroup" :aria-labelledby="sizeLabelId" tabindex="-1"
                        class="mt-3 grid grid-cols-4 gap-2 outline-none sm:grid-cols-6">
                        <button v-for="s in product.sizes" :key="s.size" type="button" role="radio"
                            :aria-checked="selected === s.size" :disabled="!s.available"
                            :aria-label="s.available ? `Размер ${s.size}` : `Размер ${s.size}, нет в наличии`"
                            class="border py-3 font-mono text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                            :class="sizeClass(s)" @click="select(s.size)">
                            {{ s.size }}
                        </button>
                    </div>
                    <p v-if="sizeError" role="alert" class="mt-2 font-sans text-sm text-signal">Выберите размер</p>
                </div>

                <button type="button" :disabled="!inStock"
                    class="flex items-center justify-center gap-x-3 bg-ink px-6 py-4 font-sans text-sm font-semibold uppercase tracking-wide text-paper transition-colors hover:bg-signal disabled:cursor-not-allowed disabled:bg-ink/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                    @click="addToCart">
                    <IconsCart class="h-5 w-5" />
                    {{ inStock ? 'В корзину' : 'Нет в наличии' }}
                </button>
            </div>
        </div>
    </main>
</template>

<script setup lang="ts">
import type { Product, ProductSize } from '#shared/types/catalog'

const route = useRoute()
const slug = computed(() => String(route.params.slug))

const { data: product, error } = await useFetch<Product>(() => `/api/products/${slug.value}`)

if (error.value?.statusCode === 404 || (!product.value && error.value)) {
    throw showError({
        statusCode: error.value?.statusCode ?? 500,
        message: error.value?.statusCode === 404 ? 'Товар не найден' : 'Не удалось загрузить товар'
    })
}

const sizeLabelId = useId()
const sizeGroup = ref<HTMLElement | null>(null)
const selected = ref<string | null>(null)
const sizeError = ref(false)

const inStock = computed(() => product.value?.sizes.some(s => s.available) ?? false)

watch(slug, () => {
    selected.value = null
    sizeError.value = false
})

function select(size: string) {
    selected.value = size
    sizeError.value = false
}

function sizeClass(s: ProductSize) {
    if (!s.available) return 'border-line text-ink/30 line-through cursor-not-allowed'
    if (selected.value === s.size) return 'border-ink bg-ink text-paper'
    return 'border-line bg-paper text-ink hover:border-ink'
}

const { add } = useCart()

function addToCart() {
    if (!product.value) return
    if (!selected.value) {
        sizeError.value = true
        sizeGroup.value?.focus()
        return
    }
    add(product.value.id, selected.value)
}

useHead({ title: computed(() => product.value ? `${product.value.name} — STRIDE` : 'STRIDE') })
</script>

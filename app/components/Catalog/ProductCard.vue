<template>
    <article class="group relative border border-line bg-paper transition-all hover:-translate-y-1 hover:border-ink">
        <NuxtLink :to="`/product/${product.slug}`"
            class="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal">
            <div class="relative aspect-square" :class="tintClass">
                <span v-if="product.tag"
                    class="absolute left-3 top-3 bg-ink px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-paper">
                    {{ product.tag }}
                </span>

                <div class="flex h-full items-center justify-center p-8">
                    <img :src="product.image" :alt="product.name" loading="lazy"
                        class="w-full mix-blend-multiply grayscale contrast-125 transition-transform duration-300 group-hover:-translate-y-1" />
                </div>
            </div>

            <div class="ticket-edge flex flex-col gap-1 px-4 pb-4 pt-4">
                <p class="font-mono text-[11px] uppercase tracking-widest text-ink/40">{{ categoryName(product.category) }}</p>
                <h3 class="font-sans text-sm font-semibold text-ink">{{ product.name }}</h3>

                <div class="mt-2 flex min-h-9 flex-wrap items-baseline gap-x-2 pr-11">
                    <span class="font-display text-lg text-ink">{{ formatPrice(product.price) }}</span>
                    <span v-if="product.oldPrice" class="font-mono text-xs text-ink/35 line-through">
                        <span class="sr-only">Старая цена: </span>{{ formatPrice(product.oldPrice) }}
                    </span>
                </div>
            </div>
        </NuxtLink>

        <!-- Действие вне ссылки, чтобы не вкладывать кнопку в <a> -->
        <div class="absolute bottom-4 right-4">
            <slot name="action" />
        </div>
    </article>
</template>

<script setup lang="ts">
import type { Product } from '#shared/types/catalog'

const props = defineProps<{ product: Product }>()

const tintClass = computed(() => (props.product.tint === 'deep' ? 'bg-deep/10' : 'bg-signal/10'))
</script>

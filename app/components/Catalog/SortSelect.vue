<template>
    <label class="flex items-center gap-x-2">
        <span class="font-mono text-xs uppercase tracking-widest text-ink/50">Сортировка</span>
        <select :value="modelValue"
            class="border border-line bg-paper px-3 py-2 font-sans text-sm text-ink focus:border-ink focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
            @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value as SortKey)">
            <option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option>
        </select>
    </label>
</template>

<script setup lang="ts">
import type { SortKey } from '#shared/types/catalog'

defineProps<{ modelValue: SortKey }>()
const emit = defineEmits<{ 'update:modelValue': [value: SortKey] }>()

const options: { value: SortKey, label: string }[] = [
    { value: 'popular', label: 'По популярности' },
    { value: 'price-asc', label: 'Сначала дешевле' },
    { value: 'price-desc', label: 'Сначала дороже' },
    { value: 'new', label: 'Новинки' }
]
</script>

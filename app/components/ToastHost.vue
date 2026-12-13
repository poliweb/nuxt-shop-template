<template>
    <div aria-live="polite" role="status"
        class="pointer-events-none fixed bottom-4 right-4 z-[70] flex w-[min(360px,calc(100vw-2rem))] flex-col gap-2">
        <div v-for="toast in toasts" :key="toast.id"
            class="pointer-events-auto flex items-center justify-between gap-x-4 bg-ink px-4 py-3 text-paper shadow-lg">
            <span class="font-sans text-sm">{{ toast.text }}</span>
            <button v-if="toast.action" type="button"
                class="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-widest text-signal hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                @click="onAction(toast)">
                {{ toast.action.label }}
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { Toast } from '~/composables/useToast'

const { toasts, dismiss } = useToast()

function onAction(toast: Toast) {
    toast.action?.onClick()
    dismiss(toast.id)
}
</script>

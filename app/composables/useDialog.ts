import type { Ref } from 'vue'

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Общая логика модальных окон: фокус внутрь, удержание Tab, Esc, возврат фокуса,
 * блокировка прокрутки страницы.
 */
export function useDialog(panel: Ref<HTMLElement | null | undefined>, opts: { onClose: () => void }) {
  let trigger: HTMLElement | null = null
  let active = false

  function focusables(): HTMLElement[] {
    return panel.value ? [...panel.value.querySelectorAll<HTMLElement>(FOCUSABLE)] : []
  }

  function onKeydown(e: KeyboardEvent) {
    if (!active) return
    if (e.key === 'Escape') {
      e.preventDefault()
      opts.onClose()
      return
    }
    if (e.key !== 'Tab') return
    const els = focusables()
    if (!els.length) {
      e.preventDefault()
      return
    }
    const firstEl = els[0]!
    const lastEl = els[els.length - 1]!
    if (e.shiftKey && document.activeElement === firstEl) {
      e.preventDefault()
      lastEl.focus()
    }
    else if (!e.shiftKey && document.activeElement === lastEl) {
      e.preventDefault()
      firstEl.focus()
    }
  }

  async function open(triggerEl?: HTMLElement | null) {
    if (import.meta.server) return
    trigger = triggerEl ?? (document.activeElement as HTMLElement | null)
    active = true
    document.addEventListener('keydown', onKeydown)
    document.body.style.overflow = 'hidden'
    await nextTick()
    const els = focusables()
    ;(els[0] ?? panel.value)?.focus()
  }

  function close() {
    if (!active) return
    active = false
    document.removeEventListener('keydown', onKeydown)
    document.body.style.overflow = ''
    const t = trigger
    trigger = null
    if (t && document.contains(t)) t.focus()
  }

  onBeforeUnmount(close)

  return { open, close }
}

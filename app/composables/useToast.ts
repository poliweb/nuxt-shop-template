export interface Toast {
  id: number
  text: string
  action?: { label: string, onClick: () => void }
}

let seq = 0

export function useToast() {
  const toasts = useState<Toast[]>('toasts', () => [])

  function dismiss(id: number) {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }

  function show(t: Omit<Toast, 'id'>) {
    const id = ++seq
    // Держим не больше трёх уведомлений одновременно.
    toasts.value = [...toasts.value.slice(-2), { ...t, id }]
    if (import.meta.client) setTimeout(() => dismiss(id), 4000)
  }

  return { toasts, show, dismiss }
}

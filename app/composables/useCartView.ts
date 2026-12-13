import type { CartLine, CartView, Product } from '#shared/types/catalog'

export function buildCartView(lines: CartLine[], products: Product[]): CartView {
  const byId = new Map(products.map(p => [p.id, p]))

  const items = lines.map((l) => {
    const product = byId.get(l.productId)
    const available = product?.sizes.some(s => s.size === l.size && s.available) ?? false
    return { ...l, product, status: available ? 'ok' as const : 'unavailable' as const }
  })

  const ok = items.filter(i => i.status === 'ok')

  return {
    items,
    count: lines.reduce((s, l) => s + l.qty, 0),
    total: ok.reduce((s, i) => s + i.product!.price * i.qty, 0),
    hasAvailable: ok.length > 0
  }
}

/** Корзина для показа. Вызывать только в панели корзины и на странице /cart. */
export function useCartView() {
  const { lines } = useCart()

  const ids = computed(() => [...new Set(lines.value.map(l => l.productId))].sort((a, b) => a - b).join(','))

  const { data, pending, error, refresh } = useFetch<{ items: Product[] }>('/api/products/lookup', {
    key: 'cart-lookup',
    query: computed(() => ({ ids: ids.value })),
    server: false,
    watch: [ids]
  })

  // Пока данных нет, позиции не помечаются «Нет в наличии» — показываем скелет.
  const loading = computed(() => lines.value.length > 0 && !data.value && !error.value)

  const view = computed(() => buildCartView(lines.value, data.value?.items ?? []))

  return { view, pending, loading, error, refresh }
}

import type { CartLine } from '#shared/types/catalog'

export const MAX_QTY = 10
export const CART_STORAGE_KEY = 'stride:cart:v1'

const sameLine = (productId: number, size: string) => (l: CartLine) => l.productId === productId && l.size === size

/** Проверяет и чинит то, что прочитано из localStorage. Всё подозрительное отбрасывается. */
export function sanitizeCart(raw: unknown): CartLine[] {
  if (!raw || typeof raw !== 'object') return []
  const obj = raw as { v?: unknown, lines?: unknown }
  if (obj.v !== 1 || !Array.isArray(obj.lines)) return []

  const out: CartLine[] = []
  for (const l of obj.lines as unknown[]) {
    if (!l || typeof l !== 'object') continue
    const { productId, size, qty } = l as Record<string, unknown>
    if (typeof productId !== 'number' || !Number.isInteger(productId) || productId <= 0) continue
    if (typeof size !== 'string' || !size) continue
    if (typeof qty !== 'number' || !Number.isFinite(qty)) continue
    const q = Math.min(MAX_QTY, Math.max(1, Math.floor(qty)))
    const existing = out.find(sameLine(productId, size))
    if (existing) existing.qty = Math.min(MAX_QTY, existing.qty + q)
    else out.push({ productId, size, qty: q })
  }
  return out
}

/** Чистые операции над списком позиций (их же проверяют юнит-тесты). */
export function addLine(lines: CartLine[], productId: number, size: string): { lines: CartLine[], limited: boolean } {
  const existing = lines.find(sameLine(productId, size))
  if (!existing) return { lines: [...lines, { productId, size, qty: 1 }], limited: false }
  if (existing.qty >= MAX_QTY) return { lines, limited: true }
  return {
    lines: lines.map(l => (l === existing ? { ...l, qty: l.qty + 1 } : l)),
    limited: false
  }
}

export function setLineQty(lines: CartLine[], productId: number, size: string, qty: number): CartLine[] {
  if (qty <= 0) return lines.filter(l => !sameLine(productId, size)(l))
  const q = Math.min(MAX_QTY, Math.floor(qty))
  return lines.map(l => (sameLine(productId, size)(l) ? { ...l, qty: q } : l))
}

/**
 * Состояние корзины и действия над ней. Здесь НЕТ запросов к серверу:
 * композабл вызывают плагин, шапка и окно размеров на каждой карточке.
 * Актуальные цены и статусы — в useCartView().
 */
export function useCart() {
  const lines = useState<CartLine[]>('cart', () => [])
  const drawerOpen = useState('cartDrawer', () => false)
  const { show } = useToast()

  const count = computed(() => lines.value.reduce((sum, l) => sum + l.qty, 0))

  function add(productId: number, size: string) {
    const res = addLine(lines.value, productId, size)
    if (res.limited) {
      show({ text: `Не больше ${MAX_QTY} пар одного размера` })
      return false
    }
    lines.value = res.lines
    show({
      text: 'Добавлено в корзину',
      action: { label: 'Открыть корзину', onClick: () => { drawerOpen.value = true } }
    })
    return true
  }

  function setQty(productId: number, size: string, qty: number) {
    lines.value = setLineQty(lines.value, productId, size, qty)
  }

  function remove(productId: number, size: string) {
    setQty(productId, size, 0)
  }

  return { lines, count, drawerOpen, add, setQty, remove }
}

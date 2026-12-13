import { describe, expect, it } from 'vitest'
import { addLine, sanitizeCart, setLineQty } from '../../app/composables/useCart'
import { buildCartView } from '../../app/composables/useCartView'
import type { CartLine, Product } from '../../shared/types/catalog'

describe('sanitizeCart', () => {
  it('повреждённые данные → пустая корзина', () => {
    expect(sanitizeCart('oops')).toEqual([])
    expect(sanitizeCart(null)).toEqual([])
    expect(sanitizeCart({ v: 2, lines: [] })).toEqual([])
    expect(sanitizeCart({ v: 1 })).toEqual([])
  })

  it('отбрасывает строки с неверными типами', () => {
    const lines = sanitizeCart({
      v: 1,
      lines: [
        { productId: 1, size: '42', qty: 1 },
        { productId: '2', size: '42', qty: 1 },
        { productId: 3, size: 42, qty: 1 },
        { productId: 4, size: '42' },
        null
      ]
    })
    expect(lines).toEqual([{ productId: 1, size: '42', qty: 1 }])
  })

  it('ограничивает количество диапазоном 1–10 и сливает дубли', () => {
    expect(sanitizeCart({ v: 1, lines: [{ productId: 1, size: '42', qty: 15 }] }))
      .toEqual([{ productId: 1, size: '42', qty: 10 }])
    expect(sanitizeCart({ v: 1, lines: [{ productId: 1, size: '42', qty: 0 }] }))
      .toEqual([{ productId: 1, size: '42', qty: 1 }])
    expect(sanitizeCart({ v: 1, lines: [
      { productId: 1, size: '42', qty: 3 },
      { productId: 1, size: '42', qty: 4 }
    ] })).toEqual([{ productId: 1, size: '42', qty: 7 }])
  })
})

describe('addLine / setLineQty', () => {
  it('повторное добавление той же пары увеличивает количество', () => {
    let lines: CartLine[] = []
    lines = addLine(lines, 1, '42').lines
    lines = addLine(lines, 1, '42').lines
    lines = addLine(lines, 1, '43').lines
    expect(lines).toEqual([
      { productId: 1, size: '42', qty: 2 },
      { productId: 1, size: '43', qty: 1 }
    ])
  })

  it('больше 10 не становится', () => {
    const lines: CartLine[] = [{ productId: 1, size: '42', qty: 10 }]
    const res = addLine(lines, 1, '42')
    expect(res.limited).toBe(true)
    expect(res.lines[0]!.qty).toBe(10)
    expect(setLineQty(lines, 1, '42', 11)[0]!.qty).toBe(10)
  })

  it('setQty(…, 0) удаляет позицию', () => {
    const lines: CartLine[] = [{ productId: 1, size: '42', qty: 1 }, { productId: 2, size: '40', qty: 1 }]
    expect(setLineQty(lines, 1, '42', 0)).toEqual([{ productId: 2, size: '40', qty: 1 }])
  })
})

describe('buildCartView', () => {
  const product = (id: number, price: number, available: boolean): Product => ({
    id, slug: `p-${id}`, name: `P ${id}`, category: 'run', price, description: '', image: '',
    tint: 'signal', sizes: [{ size: '42', available }], popularity: 0, createdAt: '2026-01-01'
  })

  it('итог не учитывает недоступные позиции', () => {
    const lines: CartLine[] = [
      { productId: 1, size: '42', qty: 2 },
      { productId: 2, size: '42', qty: 1 },
      { productId: 3, size: '42', qty: 1 }
    ]
    const view = buildCartView(lines, [product(1, 1000, true), product(2, 5000, false)])
    expect(view.items.map(i => i.status)).toEqual(['ok', 'unavailable', 'unavailable'])
    expect(view.total).toBe(2000)
    expect(view.count).toBe(4)
    expect(view.hasAvailable).toBe(true)
  })

  it('все позиции недоступны → hasAvailable = false', () => {
    const view = buildCartView([{ productId: 9, size: '42', qty: 1 }], [])
    expect(view.hasAvailable).toBe(false)
    expect(view.total).toBe(0)
  })
})

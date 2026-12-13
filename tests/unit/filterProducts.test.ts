import { describe, expect, it } from 'vitest'
import { queryCatalog } from '../../server/utils/filterProducts'
import { defaultCatalogQuery } from '../../shared/utils/catalogQuery'
import type { CatalogQuery, Product } from '../../shared/types/catalog'

function make(id: number, over: Partial<Product> = {}): Product {
  return {
    id,
    slug: `p-${id}`,
    name: `P ${id}`,
    category: 'run',
    price: 10000,
    description: '',
    image: '',
    tint: 'signal',
    sizes: [{ size: '42', available: true }, { size: '43', available: false }],
    popularity: 0,
    createdAt: '2026-01-01',
    ...over
  }
}

const q = (over: Partial<CatalogQuery> = {}): CatalogQuery => ({ ...defaultCatalogQuery(), ...over })

const products: Product[] = [
  make(1, { category: 'run', price: 9000, popularity: 50, createdAt: '2026-03-01' }),
  make(2, { category: 'street', price: 12000, oldPrice: 15000, popularity: 90, createdAt: '2026-05-01' }),
  make(3, { category: 'skate', price: 15000, popularity: 10, createdAt: '2026-01-01' }),
  make(4, { category: 'run', price: 13000, popularity: 50, createdAt: '2026-07-01',
    sizes: [{ size: '43', available: true }] })
]

const ids = (r: { items: Product[] }) => r.items.map(p => p.id)

describe('queryCatalog', () => {
  it('две категории объединяются по ИЛИ', () => {
    expect(ids(queryCatalog(products, q({ category: ['run', 'street'] })))).toEqual(expect.arrayContaining([1, 2, 4]))
    expect(queryCatalog(products, q({ category: ['run', 'street'] })).total).toBe(3)
  })

  it('категория и цена объединяются по И', () => {
    const r = queryCatalog(products, q({ category: ['run'], priceMin: 10000, priceMax: 14000 }))
    expect(ids(r)).toEqual([4])
  })

  it('фильтр размера не находит товар, где размер недоступен', () => {
    // У товаров 1–3 размер 43 есть, но недоступен; у товара 4 — доступен.
    expect(ids(queryCatalog(products, q({ size: ['43'] })))).toEqual([4])
  })

  it('sale отбирает только товары со старой ценой', () => {
    expect(ids(queryCatalog(products, q({ sale: true })))).toEqual([2])
  })

  it('сортировки', () => {
    expect(ids(queryCatalog(products, q({ sort: 'popular' })))).toEqual([2, 1, 4, 3])
    expect(ids(queryCatalog(products, q({ sort: 'price-asc' })))).toEqual([1, 2, 4, 3])
    expect(ids(queryCatalog(products, q({ sort: 'price-desc' })))).toEqual([3, 4, 2, 1])
    expect(ids(queryCatalog(products, q({ sort: 'new' })))).toEqual([4, 2, 1, 3])
  })

  it('пагинация: page=2 → до 24 товаров и правильный hasMore', () => {
    const many = Array.from({ length: 30 }, (_, i) => make(i + 1))
    const p1 = queryCatalog(many, q())
    expect(p1.items).toHaveLength(12)
    expect(p1.hasMore).toBe(true)
    const p2 = queryCatalog(many, q({ page: 2 }))
    expect(p2.items).toHaveLength(24)
    expect(p2.hasMore).toBe(true)
    const p3 = queryCatalog(many, q({ page: 3 }))
    expect(p3.items).toHaveLength(30)
    expect(p3.hasMore).toBe(false)
  })

  it('счётчики категорий не учитывают фильтр по категории, но учитывают остальные', () => {
    const r = queryCatalog(products, q({ category: ['skate'], sale: true }))
    const count = Object.fromEntries(r.facets.categories.map(c => [c.slug, c.count]))
    expect(count).toMatchObject({ run: 0, street: 1, skate: 0 })
    expect(r.total).toBe(0)
  })

  it('фасеты цены — по всему каталогу', () => {
    expect(queryCatalog(products, q({ category: ['skate'] })).facets.price).toEqual({ min: 9000, max: 15000 })
  })
})

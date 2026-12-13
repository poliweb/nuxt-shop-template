// @vitest-environment node
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { $fetch, fetch, setup } from '@nuxt/test-utils/e2e'
import type { CatalogResponse, Product } from '../../shared/types/catalog'

describe('API каталога', async () => {
  await setup({ rootDir: fileURLToPath(new URL('../..', import.meta.url)) })

  it('GET /api/products → 36 товаров, первая порция из 12', async () => {
    const r = await $fetch<CatalogResponse>('/api/products')
    expect(r.total).toBe(36)
    expect(r.items).toHaveLength(12)
    expect(r.hasMore).toBe(true)
  })

  it('фильтр по категории и цене', async () => {
    const r = await $fetch<CatalogResponse>('/api/products?category=run&priceMin=10000&priceMax=14000')
    expect(r.total).toBeGreaterThan(0)
    for (const p of r.items) {
      expect(p.category).toBe('run')
      expect(p.price).toBeGreaterThanOrEqual(10000)
      expect(p.price).toBeLessThanOrEqual(14000)
    }
  })

  it('некорректные параметры отбрасываются, а не дают 400', async () => {
    const r = await $fetch<CatalogResponse>('/api/products?category=foo&priceMin=20000&priceMax=100&sort=zzz')
    expect(r.applied.category).toEqual([])
    expect(r.applied.priceMin).toBeUndefined()
    expect(r.applied.sort).toBe('popular')
    expect(r.total).toBe(36)
  })

  it('GET /api/products/:slug → 404 для неизвестного товара', async () => {
    const res = await fetch('/api/products/net-takogo')
    expect(res.status).toBe(404)
  })

  it('GET /api/products/lookup отдаёт только найденные товары', async () => {
    const r = await $fetch<{ items: Product[] }>('/api/products/lookup?ids=1,2,999,abc,2')
    expect(r.items.map(p => p.id).sort()).toEqual([1, 2])
  })
})

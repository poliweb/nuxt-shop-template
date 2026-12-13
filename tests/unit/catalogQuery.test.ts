import { describe, expect, it } from 'vitest'
import { defaultCatalogQuery, parseCatalogQuery, serializeCatalogQuery } from '../../shared/utils/catalogQuery'
import type { CatalogQuery } from '../../shared/types/catalog'

describe('parseCatalogQuery', () => {
  it('пустой запрос → значения по умолчанию', () => {
    expect(parseCatalogQuery({})).toEqual(defaultCatalogQuery())
  })

  it('отбрасывает неизвестные категории и дубли', () => {
    expect(parseCatalogQuery({ category: 'run,foo,run' }).category).toEqual(['run'])
  })

  it('принимает массив значений из route.query', () => {
    expect(parseCatalogQuery({ category: ['run', 'skate'] }).category).toEqual(['run', 'skate'])
  })

  it('отбрасывает некорректные размеры', () => {
    expect(parseCatalogQuery({ size: '42,42.5,abc,7' }).size).toEqual(['42', '42.5'])
  })

  it('цена «от» больше «до» → обе цены отбрасываются', () => {
    const q = parseCatalogQuery({ priceMin: '20000', priceMax: '100' })
    expect(q.priceMin).toBeUndefined()
    expect(q.priceMax).toBeUndefined()
  })

  it('отрицательные и нечисловые цены отбрасываются', () => {
    const q = parseCatalogQuery({ priceMin: '-5', priceMax: 'abc' })
    expect(q.priceMin).toBeUndefined()
    expect(q.priceMax).toBeUndefined()
  })

  it('sale = true только при sale=1', () => {
    expect(parseCatalogQuery({ sale: '1' }).sale).toBe(true)
    expect(parseCatalogQuery({ sale: 'true' }).sale).toBe(false)
  })

  it('неизвестная сортировка → popular', () => {
    expect(parseCatalogQuery({ sort: 'xxx' }).sort).toBe('popular')
    expect(parseCatalogQuery({ sort: 'price-desc' }).sort).toBe('price-desc')
  })

  it('page=0 и page=abc → 1', () => {
    expect(parseCatalogQuery({ page: '0' }).page).toBe(1)
    expect(parseCatalogQuery({ page: 'abc' }).page).toBe(1)
    expect(parseCatalogQuery({ page: '3' }).page).toBe(3)
  })
})

describe('serializeCatalogQuery', () => {
  it('не пишет значения по умолчанию', () => {
    expect(serializeCatalogQuery(defaultCatalogQuery())).toEqual({})
  })

  it('parse(serialize(q)) возвращает q', () => {
    const q: CatalogQuery = {
      category: ['run', 'street'], size: ['42', '43'], priceMin: 10000, priceMax: 14000,
      sale: true, sort: 'price-asc', page: 2
    }
    expect(parseCatalogQuery(serializeCatalogQuery(q))).toEqual(q)
  })
})

import type { CatalogQuery, CategorySlug, SortKey } from '../types/catalog'
import { isCategorySlug } from './categories'

export const PAGE_SIZE = 12

const SORT_KEYS: SortKey[] = ['popular', 'price-asc', 'price-desc', 'new']
const SIZE_RE = /^\d{2}(\.5)?$/

export function defaultCatalogQuery(): CatalogQuery {
  return { category: [], size: [], sale: false, sort: 'popular', page: 1 }
}

/** Значение из route.query / getQuery: строка, массив строк или что угодно ещё. */
function first(v: unknown): string | undefined {
  if (Array.isArray(v)) return first(v[0])
  return typeof v === 'string' ? v : undefined
}

function list(v: unknown): string[] {
  const parts = (Array.isArray(v) ? v : [v])
    .filter((x): x is string => typeof x === 'string')
    .flatMap(x => x.split(','))
    .map(x => x.trim())
    .filter(Boolean)
  return [...new Set(parts)]
}

function nonNegInt(v: unknown): number | undefined {
  const s = first(v)
  if (s === undefined || !/^\d+$/.test(s)) return undefined
  const n = Number(s)
  return Number.isSafeInteger(n) ? n : undefined
}

export function parseCatalogQuery(raw: Record<string, unknown>): CatalogQuery {
  const q = defaultCatalogQuery()

  q.category = list(raw.category).filter(isCategorySlug) as CategorySlug[]
  q.size = list(raw.size).filter(s => SIZE_RE.test(s))

  let priceMin = nonNegInt(raw.priceMin)
  let priceMax = nonNegInt(raw.priceMax)
  if (priceMin !== undefined && priceMax !== undefined && priceMin > priceMax) {
    priceMin = undefined
    priceMax = undefined
  }
  if (priceMin !== undefined) q.priceMin = priceMin
  if (priceMax !== undefined) q.priceMax = priceMax

  q.sale = first(raw.sale) === '1'

  const sort = first(raw.sort)
  if (sort && (SORT_KEYS as string[]).includes(sort)) q.sort = sort as SortKey

  const page = nonNegInt(raw.page)
  if (page !== undefined && page >= 1) q.page = page

  return q
}

export function serializeCatalogQuery(q: CatalogQuery): Record<string, string> {
  const out: Record<string, string> = {}
  if (q.category.length) out.category = q.category.join(',')
  if (q.size.length) out.size = q.size.join(',')
  if (q.priceMin !== undefined) out.priceMin = String(q.priceMin)
  if (q.priceMax !== undefined) out.priceMax = String(q.priceMax)
  if (q.sale) out.sale = '1'
  if (q.sort !== 'popular') out.sort = q.sort
  if (q.page > 1) out.page = String(q.page)
  return out
}

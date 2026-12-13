import type { CatalogQuery, CatalogResponse, Product } from '#shared/types/catalog'
import { CATEGORIES } from '#shared/utils/categories'
import { PAGE_SIZE } from '#shared/utils/catalogQuery'

type Pred = (p: Product) => boolean

function predicates(q: CatalogQuery): { category: Pred, rest: Pred } {
  const category: Pred = p => q.category.length === 0 || q.category.includes(p.category)
  const rest: Pred = (p) => {
    if (q.size.length && !p.sizes.some(s => s.available && q.size.includes(s.size))) return false
    if (q.sale && p.oldPrice === undefined) return false
    if (q.priceMin !== undefined && p.price < q.priceMin) return false
    if (q.priceMax !== undefined && p.price > q.priceMax) return false
    return true
  }
  return { category, rest }
}

function compare(sort: CatalogQuery['sort']): (a: Product, b: Product) => number {
  switch (sort) {
    case 'price-asc': return (a, b) => a.price - b.price || a.id - b.id
    case 'price-desc': return (a, b) => b.price - a.price || a.id - b.id
    case 'new': return (a, b) => b.createdAt.localeCompare(a.createdAt) || a.id - b.id
    default: return (a, b) => b.popularity - a.popularity || a.id - b.id
  }
}

export function queryCatalog(products: Product[], q: CatalogQuery): CatalogResponse {
  const { category, rest } = predicates(q)

  const matched = products.filter(p => category(p) && rest(p)).sort(compare(q.sort))
  const items = matched.slice(0, q.page * PAGE_SIZE)

  // Счётчики категорий учитывают все фильтры, кроме самой категории.
  const withoutCategory = products.filter(rest)
  const categories = CATEGORIES.map(c => ({
    ...c,
    count: withoutCategory.filter(p => p.category === c.slug).length
  }))

  const sizes = [...new Set(products.flatMap(p => p.sizes.map(s => s.size)))]
    .sort((a, b) => Number(a) - Number(b))

  const prices = products.map(p => p.price)

  return {
    items,
    total: matched.length,
    hasMore: matched.length > items.length,
    facets: {
      categories,
      sizes,
      price: {
        min: prices.length ? Math.min(...prices) : 0,
        max: prices.length ? Math.max(...prices) : 0
      }
    },
    applied: q
  }
}

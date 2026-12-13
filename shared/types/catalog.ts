export type CategorySlug = 'run' | 'basketball' | 'street' | 'training' | 'skate'

export interface Category {
  slug: CategorySlug
  name: string
}

export interface ProductSize {
  size: string
  available: boolean
}

export interface Product {
  id: number
  slug: string
  name: string
  category: CategorySlug
  price: number
  oldPrice?: number
  tag?: string
  description: string
  image: string
  tint: 'signal' | 'deep'
  sizes: ProductSize[]
  popularity: number
  createdAt: string
}

export type SortKey = 'popular' | 'price-asc' | 'price-desc' | 'new'

export interface CatalogQuery {
  category: CategorySlug[]
  size: string[]
  priceMin?: number
  priceMax?: number
  sale: boolean
  sort: SortKey
  page: number
}

export interface CatalogFacets {
  categories: { slug: CategorySlug, name: string, count: number }[]
  sizes: string[]
  price: { min: number, max: number }
}

export interface CatalogResponse {
  items: Product[]
  total: number
  hasMore: boolean
  facets: CatalogFacets
  applied: CatalogQuery
}

export interface CartLine {
  productId: number
  size: string
  qty: number
}

export type CartItemStatus = 'ok' | 'unavailable'

export interface CartItemView extends CartLine {
  product?: Product
  status: CartItemStatus
}

export interface CartView {
  items: CartItemView[]
  count: number
  total: number
  hasAvailable: boolean
}

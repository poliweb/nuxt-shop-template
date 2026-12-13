import type { Product } from '#shared/types/catalog'
import products from '../data/products.json'

/**
 * Единственное место, которое знает, откуда берутся товары.
 * Чтобы подключить настоящую товарную систему, достаточно заменить эти три функции.
 */
export async function getAllProducts(): Promise<Product[]> {
  return products as Product[]
}

export async function getProductBySlug(slug: string | undefined): Promise<Product | undefined> {
  if (!slug) return undefined
  return (await getAllProducts()).find(p => p.slug === slug)
}

export async function getProductsByIds(ids: number[]): Promise<Product[]> {
  const wanted = new Set(ids)
  return (await getAllProducts()).filter(p => wanted.has(p.id))
}

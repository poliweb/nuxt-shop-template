import type { Category, CategorySlug } from '../types/catalog'

export const CATEGORIES: Category[] = [
  { slug: 'run', name: 'Бег' },
  { slug: 'basketball', name: 'Баскетбол' },
  { slug: 'street', name: 'Улица' },
  { slug: 'training', name: 'Тренировки' },
  { slug: 'skate', name: 'Скейт' }
]

export function isCategorySlug(v: unknown): v is CategorySlug {
  return typeof v === 'string' && CATEGORIES.some(c => c.slug === v)
}

export function categoryName(slug: CategorySlug): string {
  return CATEGORIES.find(c => c.slug === slug)?.name ?? slug
}

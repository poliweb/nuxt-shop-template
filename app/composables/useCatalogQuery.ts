import type { CatalogQuery } from '#shared/types/catalog'

export function useCatalogQuery() {
  const route = useRoute()
  const router = useRouter()

  const query = computed(() => parseCatalogQuery(route.query))

  function navigate(next: CatalogQuery, replace: boolean) {
    const to = { path: route.path, query: serializeCatalogQuery(next) }
    return replace ? router.replace(to) : router.push(to)
  }

  /** Меняет фильтры. Любое изменение, кроме самой страницы, сбрасывает page к 1. */
  function update(patch: Partial<CatalogQuery>, { replace = false } = {}) {
    const onlyPage = Object.keys(patch).every(k => k === 'page')
    const next: CatalogQuery = { ...query.value, ...patch }
    if (!onlyPage) next.page = 1
    return navigate(next, replace)
  }

  /** Снимает все фильтры, сортировку оставляет. */
  function reset() {
    return navigate({ ...defaultCatalogQuery(), sort: query.value.sort }, false)
  }

  const hasFilters = computed(() => {
    const q = query.value
    return q.category.length > 0 || q.size.length > 0 || q.sale
      || q.priceMin !== undefined || q.priceMax !== undefined
  })

  return { query, update, reset, hasFilters }
}

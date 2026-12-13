import { parseCatalogQuery } from '#shared/utils/catalogQuery'

export default defineEventHandler(async (event) => {
  // Некорректные параметры молча отбрасываются, 400 не возвращаем.
  const q = parseCatalogQuery(getQuery(event))
  return queryCatalog(await getAllProducts(), q)
})

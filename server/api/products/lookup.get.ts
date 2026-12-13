export default defineEventHandler(async (event) => {
  const raw = getQuery(event).ids
  const str = Array.isArray(raw) ? raw.join(',') : typeof raw === 'string' ? raw : ''

  const ids = [...new Set(
    str.split(',')
      .map(s => s.trim())
      .filter(s => /^\d+$/.test(s))
      .map(Number)
      .filter(n => Number.isSafeInteger(n) && n > 0)
  )].slice(0, 50)

  if (!ids.length) return { items: [] }
  return { items: await getProductsByIds(ids) }
})

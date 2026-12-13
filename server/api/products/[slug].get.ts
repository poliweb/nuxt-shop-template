export default defineEventHandler(async (event) => {
  const product = await getProductBySlug(getRouterParam(event, 'slug'))
  if (!product) {
    throw createError({ statusCode: 404, statusMessage: 'Product Not Found', message: 'Товар не найден' })
  }
  return product
})

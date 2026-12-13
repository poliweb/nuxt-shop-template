export default defineNuxtPlugin(() => {
  const { lines } = useCart()

  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    lines.value = raw ? sanitizeCart(JSON.parse(raw)) : []
  }
  catch {
    // Повреждённые данные или недоступное хранилище — начинаем с пустой корзины.
    lines.value = []
  }

  watch(lines, (value) => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({ v: 1, lines: value }))
    }
    catch {
      // Хранилище переполнено или запрещено — корзина работает до перезагрузки.
    }
  }, { deep: true })
})

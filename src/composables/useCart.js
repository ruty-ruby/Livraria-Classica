import { computed, ref, watch } from 'vue'

const storedItems =
  typeof window !== 'undefined'
    ? JSON.parse(window.localStorage.getItem('livraria-cart') || '[]')
    : []

const items = ref(Array.isArray(storedItems) ? storedItems : [])

watch(
  items,
  (value) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('livraria-cart', JSON.stringify(value))
    }
  },
  { deep: true },
)

export function useCart() {
  const total = computed(() =>
    items.value.reduce((sum, item) => sum + item.preco * item.quantidade, 0),
  )

  function add(product) {
    const existing = items.value.find((item) => item.id === product.id)

    if (existing) {
      existing.quantidade++
      return
    }

    items.value.push({ ...product, quantidade: 1 })
  }

  function increase(item) {
    const cartItem = items.value.find((cartItem) => cartItem.id === item.id)
    if (cartItem) cartItem.quantidade++
  }

  function decrease(item) {
    const cartItem = items.value.find((cartItem) => cartItem.id === item.id)

    if (!cartItem) return

    if (cartItem.quantidade > 1) {
      cartItem.quantidade--
    } else {
      remove(cartItem)
    }
  }

  function remove(item) {
    items.value = items.value.filter((cartItem) => cartItem.id !== item.id)
  }

  function clear() {
    items.value = []
  }

  return {
    items,
    total,
    add,
    increase,
    decrease,
    remove,
    clear,
  }
}

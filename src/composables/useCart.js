import { computed, ref } from 'vue'

const items = ref([])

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
    item.quantidade++
  }

  function decrease(item) {
    if (item.quantidade > 1) {
      item.quantidade--
    } else {
      remove(item)
    }
  }

  function remove(item) {
    items.value = items.value.filter((cartItem) => cartItem.id !== item.id)
  }

  return {
    items,
    total,
    add,
    increase,
    decrease,
    remove,
  }
}

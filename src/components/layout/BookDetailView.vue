<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { books } from '../../data/products.js'
import headerComp from './AppHeader.vue'
import { useCart } from '../../composables/useCart.js'

const route = useRoute()
const { add } = useCart()
const added = ref(false)

const book = computed(() => books.find((item) => item.id === Number(route.params.id)))

const addToCart = () => {
  if (!book.value) return

  add(book.value)
  added.value = true
  setTimeout(() => {
    added.value = false
  }, 1000)
}
</script>

<template>
  <headerComp />
  <div v-if="book" class="book">
    <div class="left">
      <img :src="book.image" :alt="book.title" />
    </div>

    <div class="right">
      <h1>{{ book.title }}</h1>
      <h2>{{ book.autor }}</h2>
      <p>{{ book.desc }}</p>

      <p class="price"><i class="mdi mdi-cash-multiple"></i>R$ {{ book.preco.toFixed(2) }}</p>
      <div class="actions">
        <button class="btn add-cart" type="button" @click="addToCart">
          {{ added ? 'Adicionado!' : 'Adicionar ao carrinho' }}
        </button>
        <button class="btn">
          <RouterLink to="/"> Voltar a loja </RouterLink>
        </button>
      </div>
    </div>
  </div>
</template>
<style scoped>
.book {
  display: flex;
  padding: 40px;
  gap: 40px;
  & .left {
    margin-top: 20px;
    & img {
      width: 250px;
      border-radius: 5px;
      box-shadow: 10px 10px 25px rgba(0, 0, 0, 0.671);
    }
  }
  & .right {
    display: flex;
    flex-direction: column;
    & h1 {
      font-size: 35px;
      color: #6f363a;
    }
    & h2 {
      font-size: 30px;
      color: #1e4a78;
    }
    & p {
      font-size: 18px;
      color: #282928;
    }
    & .price {
      font-size: 25px;
      font-weight: bold;
      color: #455b68;
      margin: 20px 0;
    }
    & .actions {
      display: flex;
      gap: 12px;
    }
    & button {
      background-color: #6f363a;
      min-width: 150px;
      height: 40px;
      border-radius: 5px;
      color: white;
      font-weight: bold;
      border: 2px solid #6f363a;
      transition: all 1s ease;

      & a {
        color: white;
        text-decoration: none;
        font-size: 1rem;
      }
    }
    & button:hover {
      background-color: #edddc4;
      & a {
        color: #6f363a;
      }
    }
  }
}
</style>

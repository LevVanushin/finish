import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import Cart from "./cart.vue";
import { createStore } from 'vuex'

const store = createStore({
  state(){
    return {
      finishPrice: 0,
      sum: 0,

      products: []
    }
  },
  getters: {
    getCount: (state) => {
      return state.finishPrice
    },
    getSum: (state) => {
      return state.sum
    }
  },
  mutations:{
    push(state, val, prod){
      state.finishPrice++
      state.sum+= val
      state.products.push(prod)
    }
  }
})

createApp(App)
  .use(store)
  .mount('#app')

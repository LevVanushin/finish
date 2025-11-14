<script setup>
import { computed, ref } from 'vue';
import { useStore } from 'vuex';
defineProps({
  isShown: {type: Boolean}
}); 

  const store = useStore();

  const count = computed(() => {
    return store.getters.getCount
  })

  const sum = computed(() => {
    return store.getters.getSum
  })
</script>

<template>
  <div>
    <p v-if="isShown">{{ count }} товара <br/>на сумму {{ sum }}</p>
    <img @click="cart.vue" src="../assets/Group 71.png" alt=""/>
    <button>Выйти</button>
  </div>
</template>

<style scoped>
  p{
    color: white;
    text-align: right;
  }
  div{
    display: flex;
    gap: 20px;
    align-items: center;
  }

  button{
    width: 200px;
    background: transparent;
    border: 1px #D58C51 solid;

    padding: 12px 0px;

    font-weight: 400;
    color: #D58C51;

    transition: all .2s ease-in;
  }
  button:hover{
    background-color: #D58C51;
    color: #131313;
  }

</style>

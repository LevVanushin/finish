<script setup>
import { computed, ref } from 'vue';
import { useStore } from 'vuex';
  defineProps({
    captionText: {type: String},
    descriptionText: {type: String},
    icon: {type:String},
    price: {type: Number}
  });

  let defaultImg = "../public/Group 79.png";
  let hoverImg = "../public/Group 68.png";
  let unhover = ref("../public/Group 79.png");

  function change(newImg) {
    unhover.value = newImg;
  }


  const store = useStore();
  const count = computed(() => {
    return store.getters.getCount
  })
  function pushPrice(val, product) {
    store.commit('push', val, product)
  }
</script>

<template>
  <div class="card">
    <img class="icon" :src="icon" alt="">

    <h3>{{ captionText }}</h3>

    <p class="card__desc">{{ descriptionText }}</p>

    <div class="price">
      <p>{{ price }} ₽</p>
      <img 
      @mouseover="change(hoverImg)" 
      @mouseleave="change(defaultImg)"
      @click="pushPrice(price, captionText)"

      class="add" :src="unhover" alt="">
    </div>
  </div>
</template>

<style scoped>
  @import '../reset.css';

  .card{
    width: 312px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    border: 1px #D58C51 solid;

    padding: 43px 21px 32px 21px;

  }

  .card *{
    transition: color .2s linear;
  }

  .card:hover *{
    color: #D58C51;
  }
  .icon{
    width: 270px;
    margin-bottom: 31px;
  }
  h3{
    font-size: 17px;
    font-weight: 500;
    color: white;
    margin-bottom: 13px;
    text-align: left;
  }

  .card__desc{
    text-align: left;
    font-size: 14px;
    font-weight: 400;
    color: white;
    margin-bottom: 58px;
    line-height: 1.4;
  }

  .price{
    display: flex;
    width: 100%;
    justify-content: space-between;
    align-items: flex-start;
  }

  .price p{
    color: white;
    font-size: 17px;
    font-weight: 500;
  }

  .add{
    width: 30px;
  }
</style>
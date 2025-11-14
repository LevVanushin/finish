<script setup>
import headerRight from './components/headerRight.vue';
import Card from './components/card.vue';

</script>

<template>
  <header class="header">
    <h1 class="header__caption">НАША ПРОДУКЦИЯ</h1>
    <headerRight :isShown="true"/>
  </header>

  <main class="main">
    <Card 
    caption-text="Устрицы по рокфеллеровски"
    icon="..\public\icon-1.png"
    description-text="Значимость этих проблем настолько очевидна, что укрепление и развитие структуры "
    :price="2700"
    />

    <Card 
    caption-text="Свиные ребрышки на гриле с зеленью"
    icon="..\public\icon-2.png"
    description-text="Не следует, однако забывать, что реализация намеченных плановых"
    :price="1600"
    />

    <Card 
    caption-text="Креветки по-королевски"
    icon="..\public\icon-3.png"
    description-text="Значимость этих проблем настолько очевидна, что укрепление и развитие структуры обеспечивает широкому кругу"
    :price="1820"
    />

    <Card 
    caption-text="Устрицы по рокфеллеровски"
    icon="..\public\icon-1.png"
    description-text="Значимость этих проблем настолько очевидна, что укрепление и развитие структуры "
    :price="2700"
    />

    <Card 
    caption-text="Устрицы по рокфеллеровски"
    icon="..\public\icon-1.png"
    description-text="Значимость этих проблем настолько очевидна, что укрепление и развитие структуры "
    :price="2700"
    />

    <Card 
    caption-text="Свиные ребрышки на гриле с зеленью"
    icon="..\public\icon-2.png"
    description-text="Не следует, однако забывать, что реализация намеченных плановых"
    :price="1600"
    />

    <Card 
    caption-text="Креветки по-королевски"
    icon="..\public\icon-3.png"
    description-text="Значимость этих проблем настолько очевидна, что укрепление и развитие структуры обеспечивает широкому кругу"
    :price="1820"
    />

    <Card 
    caption-text="Устрицы по рокфеллеровски"
    icon="..\public\icon-1.png"
    description-text="Значимость этих проблем настолько очевидна, что укрепление и развитие структуры "
    :price="2700"
    />
  
  </main>
</template>

<style scoped>

  .header{
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;

    margin-bottom: 81px;
  }
  .header__caption{
    color: white;
    font-size: 31px;
    font-weight: 700;
  }

  .main{
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 20px;
}
</style>

<script setup>
import HeaderPage from './components/HeaderPage.vue';
</script>

<template>
  <HeaderPage />
  <main>
    <RouterView />
  </main>
</template>

<style scoped>
main{
  padding: 20px;
}
</style>

<script setup lang="ts">
  import NavBar from './components/Layout/NavBar.vue';
</script>

<template>
  <NavBar />
  <div class="container views is-max-desktop py-4">
    <RouterView />
  </div>
</template>

<style>
  @import 'bulma/css/bulma.min.css';
  @media (max-width: 1023px) {
  .container.views {
    padding: 14px; 
  }
}
</style>

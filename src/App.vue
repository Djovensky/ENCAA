<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <!-- Persistent Topbar -->
  <header class="topbar">
    <nav>
      <RouterLink to="/">Accueil</RouterLink>
      <RouterLink to="/creer-ma-barre">Créer ma barre</RouterLink>
      <RouterLink to="/recettes">Recettes</RouterLink>
      <RouterLink to="/a-propos">A propos</RouterLink>
    </nav>
  </header>

  <!-- Main content swaps here -->
  <main class="content">
    <RouterView />
  </main>
</template>

<style scoped>

</style>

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
.topbar {
  background-color: #2c3e50;
  padding: 1rem 2rem;
}

nav {
  display: flex;
  gap: 1.5rem;
}

nav a {
  color: #ecf0f1;
  text-decoration: none;
  font-weight: 500;
}

/* Automatically added by Vue Router to the current page link */
nav a.router-link-active {
  color: #42b983;
  border-bottom: 2px solid #42b983;
}

.content {
  padding: 2rem;
}
</style>

<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <!-- Persistent Topbar -->
  <header class="topbar">
    <img class="logo" alt="logo en'caa" src="./assets/logo_encaa.png" />
    <nav class="menu">
      <RouterLink to="/">Accueil</RouterLink>
      <RouterLink to="/creer-ma-barre">Créer ma barre</RouterLink>
      <RouterLink to="/recettes">Recettes</RouterLink>
      <RouterLink to="/a-propos">A propos</RouterLink>
    </nav>
    <button class="composeBtn" @click="$router.push('/creer-ma-barre')">
      <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"></path></svg> 
      Composer
    </button>
  </header>

  <!-- Main content swaps here -->
  <main class="content">
    <RouterView />
  </main>
</template>

<style scoped>
.logo {
  height: 10rem;
  padding: 0.5rem 0 0 0;
  filter: brightness(0.8);
}

.topbar {
  width: 100%;
  height: 5rem;
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid var(--line);
  align-items: center;
  padding: 0 2rem;
}

.menu {
  display: flex;
  gap: 2rem;
  color: var(--menu-text);
  font-weight: bold;
}

.menu a,
.menu a:visited {
  color: var(--menu-text);
  text-decoration: none;
}

.menu a:hover,
.menu a:focus-visible {
  opacity: 50%;
}

.menu a.router-link-active,
.menu a.router-link-exact-active,
.menu a.router-link-active:visited {
  color: var(--brown);
}

.composeBtn {
    border: 0;
    border-radius: 12px;
    background: var(--brown);
    color: white;
    min-height: 46px;
    padding: 0 20px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    font-weight: 700;
    font-size: 0.875rem;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.composeBtn:hover {
  cursor: pointer;
  transform: translateY(-3px);
}
</style>
<script setup lang="ts">
import { ref, computed } from 'vue'
import TopBar from './components/TopBar.vue'
import Home from './components/BarMaker.vue'
import Recipes from './components/Recipes.vue'
import About from './components/About.vue'

// 1. Track which tab is currently selected
const currentTab = ref('home')

// 2. Map tab IDs to their actual components
const views: Record<string, any> = {
  home: Home,
  about: About,
  recipes: Recipes
}

// 3. Pick the active component based on currentTab
const activeComponent = computed(() => views[currentTab.value])
</script>

<template>
  <!-- Listen for the @select event from TopBar -->
  <TopBar :active-tab="currentTab" @select="currentTab = $event" />

  <main class="content">
    <component :is="activeComponent" />
  </main>
</template>

<style scoped>
.content {
  padding: 2rem;
}
</style>

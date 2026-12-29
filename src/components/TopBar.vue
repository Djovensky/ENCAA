<script setup lang="ts">
  // Declare the prop (which tab is active) and the emit (to tell the parent)
  defineProps<{ activeTab: string }>()
  const emit = defineEmits<{ (e: 'select', tab: string): void }>()

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
  ]
</script>
  
<template>
 <nav class="topbar">
      <button
        v-for="item in menuItems"
        :key="item.id"
        :class="{ active: activeTab === item.id }"
        @click="emit('select', item.id)"
      >
        {{ item.label }}
      </button>
    </nav>
</template>

<style scoped>
.topbar {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: #2c3e50;
}
button {
  background: transparent;
  border: none;
  color: #ccc;
  cursor: pointer;
  font-size: 1rem;
}
button.active {
  color: #42b883;
  font-weight: bold;
}
</style>

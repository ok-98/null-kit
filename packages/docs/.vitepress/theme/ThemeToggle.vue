<script setup lang="ts">
import { THEMES, useNullKitTheme } from './palette'

// VitePress shows its own switch in the navbar only at 1280px and up; this one
// is always there. The choice persists and the demo frames follow it.
const theme = useNullKitTheme()
</script>

<template>
  <!-- Client only: the server render cannot know the stored theme. -->
  <ClientOnly>
    <select v-model="theme" class="nk-theme-toggle" aria-label="Theme">
      <option v-for="t in THEMES" :key="t.name" :value="t.name">{{ t.label.toUpperCase() }}</option>
    </select>
  </ClientOnly>
</template>

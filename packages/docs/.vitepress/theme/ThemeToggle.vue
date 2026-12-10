<script setup lang="ts">
import { useData } from 'vitepress'

// VitePress shows its own switch in the navbar only at 1280px and up; this one
// is always there. isDark persists the choice and the demo frames follow it.
const { isDark } = useData()
</script>

<template>
  <!-- Client only: the server render cannot know the stored theme. -->
  <ClientOnly>
  <button
    class="nk-theme-toggle"
    type="button"
    :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
    @click="isDark = !isDark"
  >
    <span aria-hidden="true">{{ isDark ? '◐ DARK' : '◑ LIGHT' }}</span>
  </button>
  </ClientOnly>
</template>

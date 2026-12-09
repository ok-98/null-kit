<script setup lang="ts">
import { withBase } from 'vitepress'
</script>

<template>
  <section class="nk-hero">
    <div class="nk-hero-intro">
      <p class="nk-kicker">NULL//CORE · CSS-only · Tailwind v4</p>
      <h1 class="nk-title">null-kit</h1>
      <p class="nk-tagline">
        A brutalist component library for Tailwind v4 or plain CSS. Hard edges, slab shadows,
        toxic accents, light and dark themes. No JavaScript, no rounded corners.
      </p>
      <div class="nk-actions">
        <a class="nk-btn nk-btn-primary" :href="withBase('/getting-started')">Get started</a>
        <a class="nk-btn" :href="withBase('/components/button')">Browse components</a>
      </div>
    </div>
    <div class="nk-hero-demo">
      <p class="nk-demo-label">Live preview · real null-kit CSS · try it</p>
      <!-- Separate document: see src/public/preview/index.html -->
      <iframe
        class="nk-demo-frame"
        title="Live null-kit demo: settings panel with theme switch, select and dialog"
        :src="withBase('/preview/index.html')"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
// Live example for a ```html demo block. The markup runs in its own iframe
// document with only null-kit.min.css, so VitePress styles can't distort it
// and null-kit's document styles can't reach the docs page.
import { onBeforeUnmount, ref, watch } from 'vue'
import { withBase } from 'vitepress'

import { OPT_IN_THEMES, useNullKitTheme } from './palette'

const props = defineProps<{
  code: string // encodeURIComponent'd markup
  height?: string // fixed height in px, for fixed-position or pop-out demos
}>()

const theme = useNullKitTheme()
const frame = ref<HTMLIFrameElement>()
const autoHeight = ref(0)
let observer: ResizeObserver | undefined

// Built once: theme changes go through the watch below, not a reload.
const srcdoc = `<!doctype html>
<html lang="en" data-theme="${theme.value}">
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap">
<link rel="stylesheet" href="${withBase('/preview/null-kit.min.css')}">
${OPT_IN_THEMES.map((name) => `<link rel="stylesheet" href="${withBase(`/preview/themes/${name}.css`)}">`).join('\n')}
<style>
  body { margin: 0; padding: 24px; font-family: var(--font-sans); }
  body.row { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
  body.stack { display: grid; gap: 16px; }
</style>
</head>
<body>${decodeURIComponent(props.code)}</body>
</html>`

function onLoad() {
  const doc = frame.value?.contentDocument
  if (!doc || doc.URL !== 'about:srcdoc' || observer) return
  // Inline-level examples (buttons, badges, tags) sit in a wrapping row;
  // anything block-level stacks. Checked in plain block flow: a flex or grid
  // body would turn inline-flex children into flex.
  const kids = [...doc.body.children]
  const inline = kids.every((el) => doc.defaultView!.getComputedStyle(el).display.startsWith('inline'))
  doc.body.classList.add(kids.length && inline ? 'row' : 'stack')
  observer = new ResizeObserver(() => {
    // Round the fractional body height up, plus the frame's 3px top and
    // bottom borders (VitePress uses border-box).
    const content = Math.max(doc.body.scrollHeight, Math.ceil(doc.body.getBoundingClientRect().height))
    autoHeight.value = content + 6
  })
  observer.observe(doc.body)
}

// A srcdoc frame can finish loading before the @load listener exists.
watch(frame, (el) => {
  if (el?.contentDocument?.readyState === 'complete') onLoad()
})

// Follow the docs theme select without reloading the frame.
watch(theme, (name) => {
  frame.value?.contentDocument?.documentElement.setAttribute('data-theme', name)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <ClientOnly>
    <div class="nk-live">
      <iframe
        ref="frame"
        class="nk-live-frame"
        title="Live example"
        allow="clipboard-write"
        :srcdoc="srcdoc"
        :style="{ height: (height ? Number(height) : autoHeight || 120) + 'px' }"
        @load="onLoad"
      />
    </div>
  </ClientOnly>
</template>

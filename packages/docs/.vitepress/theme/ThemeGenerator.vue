<script setup lang="ts">
// Theme generator: pick colors, see them on live components, copy the CSS.
// The preview iframe gets the exact declarations that are shown in the output.
import { computed, reactive, ref, watch } from 'vue'
import { withBase } from 'vitepress'

type Colors = Record<string, string>

const FIELDS = [
  ['primary', 'Primary'], ['secondary', 'Secondary'], ['accent', 'Accent'], ['neutral', 'Neutral'],
  ['base', 'Base (canvas)'], ['content', 'Base content (ink)'], ['rule', 'Rule + slab shadow'],
  ['info', 'Info'], ['success', 'Success'], ['warning', 'Warning'], ['error', 'Error'],
] as const

const PRESETS: Record<'light' | 'dark', Colors> = {
  light: { primary: '#c6ff00', secondary: '#ff00a8', accent: '#00f0ff', neutral: '#000000', base: '#f2f2ee', content: '#000000', rule: '#000000', info: '#00f0ff', success: '#00ff88', warning: '#ffb800', error: '#ff2a00' },
  dark: { primary: '#c6ff00', secondary: '#ff00a8', accent: '#00f0ff', neutral: '#f2f2ee', base: '#060605', content: '#f2f2ee', rule: '#c6ff00', info: '#00f0ff', success: '#00ff88', warning: '#ffb800', error: '#ff2a00' },
}

const name = ref('mybrand')
const scheme = ref<'light' | 'dark'>('light')
const makeDefault = ref(true)
const format = ref<'plugin' | 'css'>('plugin')
const colors = reactive<Colors>({ ...PRESETS.light })
const copied = ref(false)

// Component dark overrides match [data-theme$="dark"], so a dark theme must end in "dark".
const themeName = computed(() => {
  const slug = name.value.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '') || 'mybrand'
  return scheme.value === 'dark' && !slug.endsWith('dark') ? `${slug}-dark` : slug
})

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
}
// Black or off-white text, whichever contrasts more (crossover at L = 0.18).
const on = (hex: string) => (luminance(hex) > 0.18 ? 'var(--concrete-900)' : 'var(--concrete-0)')

const declarations = computed(() => {
  const c = colors
  const mix = (pct: number) => `color-mix(in srgb, ${c.base}, ${c.content} ${pct}%)`
  const rows: [string, string][] = [
    ['--color-primary', c.primary!], ['--color-primary-content', on(c.primary!)],
    ['--color-secondary', c.secondary!], ['--color-secondary-content', on(c.secondary!)],
    ['--color-accent', c.accent!], ['--color-accent-content', on(c.accent!)],
    ['--color-neutral', c.neutral!], ['--color-neutral-content', on(c.neutral!)],
    ['--color-base-100', c.base!], ['--color-base-200', mix(7)], ['--color-base-300', mix(15)],
    ['--color-base-content', c.content!],
    ['--color-info', c.info!], ['--color-info-content', on(c.info!)],
    ['--color-success', c.success!], ['--color-success-content', on(c.success!)],
    ['--color-warning', c.warning!], ['--color-warning-content', on(c.warning!)],
    ['--color-error', c.error!], ['--color-error-content', on(c.error!)],
    ['--rule-color', c.rule!], ['--focus-ring', c.rule!],
    ['--shadow-slab-sm', '4px 4px 0 0 var(--rule-color)'],
    ['--shadow-slab', '8px 8px 0 0 var(--rule-color)'],
    ['--shadow-slab-lg', '14px 14px 0 0 var(--rule-color)'],
  ]
  return rows
})

const output = computed(() => {
  const rows = declarations.value
  if (format.value === 'plugin') {
    const head = [`name: "${themeName.value}";`, ...(makeDefault.value ? ['default: true;'] : []), `color-scheme: "${scheme.value}";`]
    return `@plugin "null-kit/theme" {\n${[...head, ...rows.map(([k, v]) => `${k}: ${v};`)].map((l) => `  ${l}`).join('\n')}\n}`
  }
  const body = [`color-scheme: ${scheme.value};`, ...rows.map(([k, v]) => `${k}: ${v};`)].map((l) => `  ${l}`).join('\n')
  const sel = `:root[data-theme="${themeName.value}"],\n[data-theme="${themeName.value}"]`
  return `${sel} {\n${body}\n}` + (makeDefault.value ? `\n\n:root:not([data-theme]) {\n${body}\n}` : '')
})

function load(preset: 'light' | 'dark') {
  scheme.value = preset
  Object.assign(colors, PRESETS[preset])
}

function hsl(h: number, s: number, l: number) {
  const a = (s / 100) * Math.min(l / 100, 1 - l / 100)
  const f = (n: number) => {
    const k = (n + h / 30) % 12
    return Math.round(255 * (l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0')
  }
  return `#${f(0)}${f(8)}${f(4)}`
}

function randomize() {
  const h = Math.floor(Math.random() * 360)
  const dark = scheme.value === 'dark'
  const ink = dark ? '#f2f2ee' : '#000000'
  const primary = hsl(h, 100, 50)
  Object.assign(colors, {
    primary, secondary: hsl((h + 150) % 360, 100, 50), accent: hsl((h + 210) % 360, 100, 50),
    neutral: ink, base: dark ? '#060605' : '#f2f2ee', content: ink, rule: dark ? primary : '#000000',
  })
}

async function copy() {
  await navigator.clipboard.writeText(output.value)
  copied.value = true
  setTimeout(() => (copied.value = false), 1500)
}

// Preview frame: built once, restyled in place so the pickers stay smooth.
const frame = ref<HTMLIFrameElement>()
const previewCss = () => {
  const body = [`color-scheme: ${scheme.value};`, ...declarations.value.map(([k, v]) => `${k}: ${v};`)].join('\n')
  return `:root[data-theme], [data-theme] {\n${body}\n}`
}
const srcdoc = `<!doctype html>
<html lang="en" data-theme="${themeName.value}">
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap">
<link rel="stylesheet" href="${withBase('/preview/null-kit.min.css')}">
<style id="gen">${previewCss()}</style>
<style>body{margin:0;padding:24px;font-family:var(--font-sans);display:grid;gap:20px}.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}</style>
</head>
<body>
  <section class="panel" style="padding:20px;display:grid;gap:14px">
    <span class="cap">Preview</span>
    <div class="row">
      <button class="btn btn-primary">Primary</button><button class="btn btn-secondary">Secondary</button>
      <button class="btn">Default</button><button class="btn btn-ghost">Ghost</button>
    </div>
    <div class="row">
      <span class="badge badge-live">Live</span><span class="badge badge-info">Info</span>
      <span class="badge badge-success">Success</span><span class="badge badge-warning">Warning</span><span class="badge badge-error">Error</span>
    </div>
    <input class="input" placeholder="Input" aria-label="Input">
    <progress class="progress" value="60" max="100" aria-label="Progress"></progress>
    <label class="row"><input type="checkbox" class="toggle" checked> Toggle</label>
  </section>
  <div class="alert alert-info">Info alert</div>
  <div class="alert alert-error">Error alert</div>
  <div class="panel panel-slab" style="padding:20px"><strong>Slab panel</strong> uses the rule color for its shadow.</div>
</body>
</html>`

function paint() {
  const doc = frame.value?.contentDocument
  const style = doc?.getElementById('gen')
  if (!doc || !style) return
  style.textContent = previewCss()
  doc.documentElement.setAttribute('data-theme', themeName.value)
}
watch([declarations, scheme, themeName], paint)
</script>

<template>
  <ClientOnly>
    <div class="tg">
      <div class="tg-controls">
        <div class="tg-row">
          <label>Name <input v-model="name" type="text" spellcheck="false"></label>
          <label>Scheme
            <select v-model="scheme"><option value="light">light</option><option value="dark">dark</option></select>
          </label>
          <label class="tg-check"><input v-model="makeDefault" type="checkbox"> Default theme</label>
        </div>
        <div class="tg-row">
          <button type="button" @click="load('light')">Start from light</button>
          <button type="button" @click="load('dark')">Start from dark</button>
          <button type="button" @click="randomize">Randomize</button>
        </div>
        <div class="tg-colors">
          <label v-for="[key, text] in FIELDS" :key="key">
            <input v-model="colors[key]" type="color">
            <span>{{ text }}</span>
            <code>{{ colors[key] }}</code>
          </label>
        </div>
        <p v-if="themeName !== name.toLowerCase()" class="tg-note">
          Theme name: <code>{{ themeName }}</code>. Dark themes must end in <code>dark</code>.
        </p>
      </div>

      <iframe ref="frame" class="tg-frame" title="Theme preview" :srcdoc="srcdoc" />

      <div class="tg-out">
        <div class="tg-row">
          <select v-model="format" aria-label="Output format">
            <option value="plugin">Tailwind @plugin</option>
            <option value="css">Plain CSS</option>
          </select>
          <button type="button" @click="copy">{{ copied ? 'Copied' : 'Copy' }}</button>
        </div>
        <pre><code>{{ output }}</code></pre>
      </div>
    </div>
  </ClientOnly>
</template>

<style scoped>
.tg { display: grid; gap: 20px; margin: 24px 0; }
.tg-row { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
.tg-controls { display: grid; gap: 16px; }
.tg-colors { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 8px; }
.tg-colors label { display: flex; align-items: center; gap: 10px; padding: 6px 10px; border: 1px solid var(--vp-c-divider); }
.tg-colors span { flex: 1; font-size: 13px; }
.tg-colors input[type='color'] { width: 32px; height: 32px; padding: 0; border: 0; background: none; cursor: pointer; }
.tg label { font-size: 13px; display: flex; gap: 8px; align-items: center; }
.tg input[type='text'], .tg select, .tg button { font: inherit; font-size: 13px; padding: 6px 10px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg-soft); color: var(--vp-c-text-1); }
.tg button { cursor: pointer; }
.tg button:hover { border-color: var(--vp-c-brand-1); }
.tg-note { font-size: 13px; color: var(--vp-c-text-2); margin: 0; }
.tg-frame { width: 100%; height: 520px; border: 3px solid var(--vp-c-text-1); background: transparent; }
.tg-out pre { margin: 12px 0 0; padding: 16px; overflow: auto; max-height: 420px; background: var(--vp-code-block-bg); font-size: 13px; }
</style>

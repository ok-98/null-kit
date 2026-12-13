import { computed, ref, watch } from 'vue'
import { useData } from 'vitepress'

// The docs theme is VitePress's isDark (light/dark mode) plus a palette.
// Together they name the null-kit theme the live demos use: palette "null"
// is light/dark, any other palette p is p / p-dark.
export const PALETTES = ['null', 'neon', 'mono', 'ice', 'phosphor', 'hazard'] as const
export type Palette = (typeof PALETTES)[number]

// Opt-in themes, loaded into demo frames from /preview/themes/<name>.css.
export const OPT_IN_THEMES = PALETTES.filter((p) => p !== 'null').flatMap((p) => [p, `${p}-dark`])

const KEY = 'nk-palette'
const palette = ref<Palette>('null')

function toPalette(value: string | null): Palette {
  return PALETTES.find((p) => p === value) ?? 'null'
}

if (typeof window !== 'undefined') {
  palette.value = toPalette(localStorage.getItem(KEY))
  watch(palette, (value) => {
    localStorage.setItem(KEY, value)
    document.documentElement.dataset.palette = value
  }, { immediate: true })
}

const label = (name: string) => name.split('-').map((w) => w[0]!.toUpperCase() + w.slice(1)).join(' ')

export const THEMES = ['light', 'dark', ...OPT_IN_THEMES].map((name) => ({ name, label: label(name) }))

export function useNullKitTheme() {
  const { isDark } = useData()
  return computed({
    get: () => palette.value === 'null'
      ? (isDark.value ? 'dark' : 'light')
      : (isDark.value ? `${palette.value}-dark` : palette.value),
    set: (name: string) => {
      isDark.value = name.endsWith('dark')
      palette.value = toPalette(name.replace(/-?dark$/, '').replace(/^light$/, '') || 'null')
    },
  })
}

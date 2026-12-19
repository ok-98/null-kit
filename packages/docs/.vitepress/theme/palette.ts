import { useData } from 'vitepress'
import { computed, ref, watch } from 'vue'

// The docs theme is VitePress's isDark (light/dark mode) plus a palette.
// Together they name the null-kit theme the live demos use: palette "null"
// is light/dark, any other palette p is p / p-dark, except single themes,
// which have no dark variant and ignore the mode.
export const PALETTES = ['null', 'neon', 'mono', 'ash', 'ice', 'phosphor', 'hazard', 'retro'] as const
export type Palette = (typeof PALETTES)[number]
const SINGLE: readonly Palette[] = ['retro']

// Opt-in themes, loaded into demo frames from /preview/themes/<name>.css.
export const OPT_IN_THEMES = PALETTES.filter((p) => p !== 'null').flatMap((p) => SINGLE.includes(p) ? [p] : [p, `${p}-dark`])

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
    get: () => SINGLE.includes(palette.value) ? palette.value : palette.value === 'null'
      ? (isDark.value ? 'dark' : 'light')
      : (isDark.value ? `${palette.value}-dark` : palette.value),
    set: (name: string) => {
      if (!SINGLE.includes(name as Palette)) isDark.value = name.endsWith('dark')
      palette.value = toPalette(name.replace(/-?dark$/, '').replace(/^light$/, '') || 'null')
    },
  })
}

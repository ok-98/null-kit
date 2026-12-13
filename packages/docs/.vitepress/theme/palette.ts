import { computed, ref, watch } from 'vue'
import { useData } from 'vitepress'

// The docs theme is VitePress's isDark (light/dark mode) plus a palette.
// Together they name the null-kit theme the live demos use.
export type Palette = 'null' | 'neon'

const KEY = 'nk-palette'
const palette = ref<Palette>('null')

if (typeof window !== 'undefined') {
  palette.value = localStorage.getItem(KEY) === 'neon' ? 'neon' : 'null'
  watch(palette, (value) => {
    localStorage.setItem(KEY, value)
    document.documentElement.dataset.palette = value
  }, { immediate: true })
}

export const THEMES = [
  { name: 'light', label: 'Light' },
  { name: 'dark', label: 'Dark' },
  { name: 'neon', label: 'Neon' },
  { name: 'neon-dark', label: 'Neon Dark' },
] as const

export function useNullKitTheme() {
  const { isDark } = useData()
  return computed({
    get: () => palette.value === 'neon'
      ? (isDark.value ? 'neon-dark' : 'neon')
      : (isDark.value ? 'dark' : 'light'),
    set: (name: string) => {
      palette.value = name.startsWith('neon') ? 'neon' : 'null'
      isDark.value = name.endsWith('dark')
    },
  })
}

import './custom.css'

import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'

import HomeHero from './HomeHero.vue'

// null-kit itself loads only inside the homepage preview iframe: its base
// layer styles whole documents and would fight VitePress's own styles.
export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'home-hero-before': () => h(HomeHero),
  }),
} satisfies Theme

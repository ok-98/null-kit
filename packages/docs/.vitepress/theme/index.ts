import './custom.css'

import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'

import Demo from './Demo.vue'
import HomeHero from './HomeHero.vue'
import ThemeToggle from './ThemeToggle.vue'

// null-kit itself loads only inside iframes (the homepage preview and <Demo>):
// its base layer styles whole documents and would fight VitePress's own styles.
export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Demo', Demo)
  },
  Layout: () => h(DefaultTheme.Layout, null, {
    'home-hero-before': () => h(HomeHero),
    'nav-bar-content-after': () => h(ThemeToggle),
  }),
} satisfies Theme

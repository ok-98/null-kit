/* eslint-disable simple-import-sort/imports -- custom.css must load after vitepress/theme (see below) */
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'

// After vitepress/theme: its :root/.dark vars have the same specificity as
// ours, so the stylesheet loaded last wins.
import './custom.css'

import Demo from './Demo.vue'
import HomeHero from './HomeHero.vue'
import ThemeGenerator from './ThemeGenerator.vue'
import ThemeToggle from './ThemeToggle.vue'

// null-kit itself loads only inside iframes (the homepage preview and <Demo>):
// its base layer styles whole documents and would fight VitePress's own styles.
export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Demo', Demo)
    app.component('ThemeGenerator', ThemeGenerator)
  },
  Layout: () => h(DefaultTheme.Layout, null, {
    'home-hero-before': () => h(HomeHero),
    'nav-bar-content-after': () => h(ThemeToggle),
  }),
} satisfies Theme

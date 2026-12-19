import assert from 'node:assert/strict'
import { Buffer } from 'node:buffer'
import { readFile } from 'node:fs/promises'
import { after, before, test } from 'node:test'
import { URL } from 'node:url'

import { chromium } from 'playwright'
import { compile } from 'tailwindcss'

import nullKit from '../index.js'
import nullKitTheme from '../theme.js'

let browser
let pluginCss
let standaloneCss

before(async () => {
  const [compiled, stylesheet] = await Promise.all([
    compile('@layer base, utilities; @layer utilities { @tailwind utilities; } @plugin "null-kit";', {
      loadModule: async () => ({ module: nullKit }),
    }),
    readFile(new URL('../dist/null-kit.css', import.meta.url), 'utf8'),
  ])
  pluginCss = compiled.build(['dark:bg-primary', 'rounded-full'])
  standaloneCss = stylesheet
  browser = await chromium.launch()
})

after(async () => {
  await browser?.close()
})

async function openPage(t, css, html, options) {
  const page = await browser.newPage(options)
  t.after(() => page.close())
  await page.setContent(html)
  await page.addStyleTag({ content: css })
  return page
}

function computed(locator, property, pseudo = null) {
  return locator.evaluate((element, [property, pseudo]) => (
    element.ownerDocument.defaultView.getComputedStyle(element, pseudo).getPropertyValue(property)
  ), [property, pseudo])
}

test('dark utilities follow the nearest theme, including under system dark mode', async (t) => {
  const page = await openPage(t, pluginCss, `
    <div id="system" class="dark:bg-primary"></div>
    <section data-theme="dark" id="dark" class="dark:bg-primary">
      <div id="dark-child" class="dark:bg-primary"></div>
      <section data-theme="light" id="light" class="dark:bg-primary">
        <div id="light-child" class="dark:bg-primary"></div>
        <div data-theme="dark" id="dark-again" class="dark:bg-primary">
          <div id="dark-again-child" class="dark:bg-primary"></div>
        </div>
      </section>
    </section>
  `, { colorScheme: 'dark' })

  const background = (id) => computed(page.locator(id), 'background-color')
  assert.equal(await background('#system'), 'rgb(198, 255, 0)')
  assert.equal(await background('#dark'), 'rgb(198, 255, 0)')
  assert.equal(await background('#dark-child'), 'rgb(198, 255, 0)')
  assert.equal(await background('#light'), 'rgb(242, 242, 238)')
  assert.equal(await background('#light-child'), 'rgba(0, 0, 0, 0)')
  assert.equal(await background('#dark-again'), 'rgb(198, 255, 0)')
  assert.equal(await background('#dark-again-child'), 'rgb(198, 255, 0)')

  await page.locator('html').evaluate((element) => { element.dataset.theme = 'light' })
  assert.equal(await background('#system'), 'rgba(0, 0, 0, 0)')
  await page.emulateMedia({ colorScheme: 'light' })
  assert.equal(await background('#dark-child'), 'rgb(198, 255, 0)')
})

test('neon themes swap primary, and neon-dark gets dark component styling', async (t) => {
  const magenta = 'rgb(255, 0, 168)'
  const html = `
    <section data-theme="neon"><table class="tbl"><thead><tr><th id="neon-th">A</th></tr></thead></table>
      <div id="neon-util" class="dark:bg-primary"></div></section>
    <section data-theme="neon-dark"><table class="tbl"><thead><tr><th id="nd-th">A</th></tr></thead></table>
      <input class="input" id="nd-input" aria-label="x"><div id="nd-util" class="dark:bg-primary"></div>
      <section data-theme="neon"><div id="nested-light" class="dark:bg-primary"></div></section></section>
  `
  const themeFile = (name) => readFile(new URL(`../dist/themes/${name}.css`, import.meta.url), 'utf8')
  const optIn = [standaloneCss, await themeFile('neon'), await themeFile('neon-dark')].join('\n')
  const standalone = await openPage(t, optIn, html)
  // Light neon: dark th, primary text. Neon-dark: primary th background, primary input text.
  assert.equal(await computed(standalone.locator('#neon-th'), 'color'), magenta)
  assert.equal(await computed(standalone.locator('#nd-th'), 'background-color'), magenta)
  assert.equal(await computed(standalone.locator('#nd-input'), 'color'), magenta)

  const compiled = await compile('@layer base, utilities; @layer utilities { @tailwind utilities; } @plugin "null-kit" { themes: light --default, dark --prefersdark, neon, neon-dark; }', {
    loadModule: async () => ({ module: nullKit }),
  })
  const plugin = await openPage(t, compiled.build(['dark:bg-primary']), html)
  assert.equal(await computed(plugin.locator('#neon-util'), 'background-color'), 'rgba(0, 0, 0, 0)')
  assert.equal(await computed(plugin.locator('#nd-util'), 'background-color'), magenta)
  assert.equal(await computed(plugin.locator('#nested-light'), 'background-color'), 'rgba(0, 0, 0, 0)')
})

const themeCss = (...names) => Promise.all(names.map((name) => readFile(new URL(`../dist/themes/${name}.css`, import.meta.url), 'utf8')))

// A canvas turns any computed color, such as oklab(), into 8-bit RGB
const rgb = (locator, property) => locator.evaluate((element, property) => {
  const { defaultView } = element.ownerDocument
  const context = element.ownerDocument.createElement('canvas').getContext('2d')
  context.fillStyle = defaultView.getComputedStyle(element).getPropertyValue(property)
  context.fillRect(0, 0, 1, 1)
  return [...context.getImageData(0, 0, 1, 1).data].join(' ')
}, property)

function contrast(a, b) {
  const luminance = (color) => {
    const [r, g, b] = color.match(/\d+/g).slice(0, 3).map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

test('table headers stay readable in themes with a dark primary', async (t) => {
  const names = ['mono', 'ash', 'mono-dark', 'ash-dark']
  const page = await openPage(t, [standaloneCss, ...await themeCss(...names)].join('\n'), names.map((name) => (
    `<section data-theme="${name}"><table class="tbl"><thead><tr><th id="${name}">A</th></tr></thead></table></section>`
  )).join(''))
  for (const name of names) {
    const th = page.locator(`#${name}`)
    const ratio = contrast(await rgb(th, 'color'), await rgb(th, 'background-color'))
    assert.ok(ratio >= 4.5, `${name}: ${ratio.toFixed(2)}:1`)
  }
})

test('buttons and FABs take their slab from the theme, across nested themes', async (t) => {
  const page = await openPage(t, [standaloneCss, ...await themeCss('ash')].join('\n'), `
    <style>* { transition: none !important } .fab { position: static !important }</style>
    <section data-theme="ash" style="padding: 20px">
      <button class="btn" id="ash-btn">A</button><button class="fab" id="ash-fab">A</button>
      <section data-theme="light" style="padding: 20px">
        <button class="btn" id="light-btn">A</button><button class="fab" id="light-fab">A</button>
      </section>
    </section>
  `)
  const slab = (theme, size) => `${theme === 'ash' ? 'rgb(201, 201, 193)' : 'rgb(0, 0, 0)'} ${size}px ${size}px 0px 0px`
  for (const [theme, rest, hover] of [['ash', 2, 4], ['light', 4, 8]]) {
    for (const part of ['btn', 'fab']) {
      const button = page.locator(`#${theme}-${part}`)
      await page.mouse.move(0, 0)
      assert.equal(await computed(button, 'box-shadow'), slab(theme, rest))
      await button.hover()
      assert.equal(await computed(button, 'box-shadow'), slab(theme, hover))
    }
  }
})

test('dark panels sit on the theme canvas, not on a fixed near-black', async (t) => {
  const page = await openPage(t, [standaloneCss, ...await themeCss('ash-dark')].join('\n'), `
    <section data-theme="ash-dark" id="canvas"><div class="panel" id="panel"></div></section>
  `)
  const canvas = await computed(page.locator('#canvas'), 'background-color')
  assert.equal(canvas, 'rgb(26, 26, 24)')
  assert.equal(await computed(page.locator('#panel'), 'background-color'), canvas)
})

test('ash pages have no texture, despite the one the default themes paint', async (t) => {
  for (const colorScheme of ['light', 'dark']) {
    const page = await openPage(t, [standaloneCss, ...await themeCss('ash', 'ash-dark')].join('\n'), '<p>A</p>', { colorScheme })
    assert.notEqual(await computed(page.locator('body'), 'background-image'), 'none')
    for (const name of ['ash', 'ash-dark']) {
      await page.locator('html').evaluate((element, theme) => { element.dataset.theme = theme }, name)
      assert.equal(await computed(page.locator('body'), 'background-image'), 'none', name)
    }
  }
})

test('links and tabs, which use the rule color as text, stay readable in ash', async (t) => {
  const names = ['ash', 'ash-dark']
  const page = await openPage(t, [standaloneCss, ...await themeCss(...names)].join('\n'), names.map((name) => (
    `<section data-theme="${name}" id="${name}"><button class="btn btn-link" style="transition: none">A</button><div class="tabs"><a class="tab tab-active" style="transition: none">A</a></div></section>`
  )).join(''))
  for (const name of names) {
    const canvas = await rgb(page.locator(`#${name}`), 'background-color')
    for (const part of ['.btn-link', '.tab-active']) {
      const ratio = contrast(await rgb(page.locator(`#${name} ${part}`), 'color'), canvas)
      assert.ok(ratio >= 4.5, `${name} ${part}: ${ratio.toFixed(2)}:1`)
    }
  }
})

test('only light and dark are built in; other themes are opt-in', async () => {
  for (const css of [standaloneCss, pluginCss]) {
    assert.match(css, /data-theme="dark"/)
    assert.doesNotMatch(css, /data-theme="(neon|mono|ash|ice|phosphor|hazard)(-dark)?"|data-theme="retro"/)
  }
  for (const name of ['neon', 'mono', 'ash', 'ice', 'phosphor', 'hazard', 'retro']) {
    for (const theme of name === 'retro' ? [name] : [name, `${name}-dark`]) {
      const css = await readFile(new URL(`../dist/themes/${theme}.css`, import.meta.url), 'utf8')
      assert.match(css, new RegExp(`\\[data-theme="${theme}"\\]`))
    }
  }
})

test('neon can be the default and system-dark theme through the plugin options', async (t) => {
  const compiled = await compile('@layer base, utilities; @layer utilities { @tailwind utilities; } @plugin "null-kit" { themes: neon --default, neon-dark --prefersdark; }', {
    loadModule: async () => ({ module: nullKit }),
  })
  const page = await openPage(t, compiled.build(['dark:[padding-top:27px]']), `
    <button class="btn btn-primary" style="transition: none">Save</button>
    <div id="util" class="dark:[padding-top:27px]"></div>
  `, { colorScheme: 'light' })
  const magenta = 'rgb(255, 0, 168)'

  assert.equal(await computed(page.getByRole('button'), 'background-color'), magenta)
  assert.equal(await computed(page.locator('html'), 'background-color'), 'rgb(242, 242, 238)')
  assert.equal(await computed(page.locator('#util'), 'padding-top'), '0px')

  await page.emulateMedia({ colorScheme: 'dark' })
  assert.equal(await computed(page.getByRole('button'), 'background-color'), magenta)
  assert.equal(await computed(page.locator('html'), 'background-color'), 'rgb(6, 6, 5)')
  assert.equal(await computed(page.locator('#util'), 'padding-top'), '27px')
})

test('dark-default utilities follow the root and explicit theme boundaries', async (t) => {
  const compiled = await compile('@layer base, utilities; @layer utilities { @tailwind utilities; } @plugin "null-kit" { themes: dark --default, light; }', {
    loadModule: async () => ({ module: nullKit }),
  })
  const page = await openPage(t, compiled.build(['dark:[padding-top:27px]']), `
    <div id="default" class="dark:[padding-top:27px]"></div>
    <section data-theme="light"><div id="light" class="dark:[padding-top:27px]"></div>
      <section data-theme="dark"><div id="dark" class="dark:[padding-top:27px]"></div></section>
    </section>
  `, { colorScheme: 'light' })

  for (const preference of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme: preference })
    assert.equal(await computed(page.locator('#default'), 'padding-top'), '27px')
    assert.equal(await computed(page.locator('#light'), 'padding-top'), '0px')
    assert.equal(await computed(page.locator('#dark'), 'padding-top'), '27px')
  }
})

test('a custom light default overrides system dark with either plugin order', async (t) => {
  const builtInPlugin = '@plugin "null-kit";'
  const customPlugin = '@plugin "null-kit/theme" { name: "brand"; default: true; color-scheme: "light"; --color-primary: #123456; }'

  for (const plugins of [builtInPlugin + customPlugin, customPlugin + builtInPlugin]) {
    const compiled = await compile(`@layer base, utilities; @layer utilities { @tailwind utilities; } ${plugins}`, {
      loadModule: async (id) => ({ module: id === 'null-kit' ? nullKit : nullKitTheme }),
    })
    const page = await openPage(t, compiled.build(['dark:[padding-top:27px]']), `
      <button class="btn btn-primary" style="transition: none">Save</button>
      <div id="default" class="dark:[padding-top:27px]"></div>
      <input class="input" aria-label="Project">
      <section data-theme="dark"><div id="dark" class="dark:[padding-top:27px]"></div></section>
    `, { colorScheme: 'dark' })

    assert.equal(await computed(page.getByRole('button'), 'background-color'), 'rgb(18, 52, 86)')
    assert.equal(await computed(page.locator('html'), 'background-color'), 'rgb(242, 242, 238)')
    assert.equal(await computed(page.locator('#default'), 'padding-top'), '0px')
    assert.equal(await computed(page.getByRole('textbox'), 'color'), 'rgb(0, 0, 0)')
    assert.equal(await computed(page.locator('#dark'), 'padding-top'), '27px')
  }
})

test('the plugin preserves Tailwind rounding outside square regions', async (t) => {
  const page = await openPage(t, pluginCss, `
    <div id="outside" class="rounded-full"></div>
    <div data-null-kit-square id="root" class="rounded-full">
      <div id="inside" class="rounded-full"></div>
    </div>
  `)

  assert.notEqual(await computed(page.locator('#outside'), 'border-top-left-radius'), '0px')
  assert.equal(await computed(page.locator('#root'), 'border-top-left-radius'), '0px')
  assert.equal(await computed(page.locator('#inside'), 'border-top-left-radius'), '0px')
})

test('standalone CSS can opt a region and its pseudo-elements into square corners', async (t) => {
  const page = await openPage(t, standaloneCss, `
    <style>.example, .example::before { border-radius: 12px; } .example::before { content: ''; }</style>
    <div id="outside" class="example"></div>
    <div data-null-kit-square><div id="inside" class="example"></div></div>
  `)

  assert.equal(await computed(page.locator('#outside'), 'border-top-left-radius'), '12px')
  assert.equal(await computed(page.locator('#inside'), 'border-top-left-radius'), '0px')
  assert.equal(await computed(page.locator('#inside'), 'border-top-left-radius', '::before'), '0px')
})

test('the design fonts are available through the optional stylesheet export', async () => {
  const fonts = await readFile(new URL(import.meta.resolve('null-kit/fonts')), 'utf8')
  assert.match(fonts, /^@import url\("https:\/\/fonts\.googleapis\.com\//)
  assert.doesNotMatch(pluginCss, /fonts\.googleapis\.com/)
  assert.doesNotMatch(standaloneCss, /fonts\.googleapis\.com/)
})

for (const [name, getCss] of [['Tailwind', () => pluginCss], ['standalone', () => standaloneCss]]) {
  test(`${name} dropdowns stay reachable near the viewport edges`, async (t) => {
    const page = await openPage(t, getCss(), `
      <button class="btn" popovertarget="menu" style="position: fixed; right: 4px; bottom: 4px; anchor-name: --menu">Open menu</button>
      <ul class="dropdown-content" id="menu" popover style="position-anchor: --menu">
        <li><button>Inspect</button></li><li><button>Restart</button></li>
      </ul>
    `, { viewport: { width: 320, height: 480 }, reducedMotion: 'reduce' })

    await page.getByRole('button', { name: 'Open menu' }).click()
    const menu = page.locator('#menu:popover-open')
    const bounds = await menu.boundingBox()
    assert.ok(bounds && bounds.x >= 0 && bounds.y >= 0)
    assert.ok(bounds.x + bounds.width <= 320 && bounds.y + bounds.height <= 480)
    await page.getByRole('button', { name: 'Restart' }).click({ trial: true, timeout: 2000 })
  })

  test(`${name} radio, toggle and rating visibly change when checked in forced colors`, async (t) => {
    const page = await openPage(t, getCss(), `
      <label><input class="radio" type="radio"> Radio</label>
      <label><input class="toggle" type="checkbox"> Toggle</label>
      <div class="rating"><input class="rating-item" type="radio" aria-label="Rating"></div>
    `, { colorScheme: 'light', forcedColors: 'active' })
    await page.mouse.move(300, 300)

    for (const label of ['Radio', 'Toggle', 'Rating']) {
      const input = page.getByLabel(label, { exact: true })
      const before = await input.screenshot({ animations: 'disabled' })
      await input.evaluate((element) => { element.checked = true })
      const after = await input.screenshot({ animations: 'disabled' })
      assert.equal(before.equals(after), false, label)
    }
  })

  test(`${name} modal descriptions use the same colors in system and explicit dark mode`, async (t) => {
    const page = await openPage(t, getCss(), `
      <dialog class="modal"><div class="modal-box"><p class="modal-desc">Description</p></div></dialog>
    `, { colorScheme: 'dark', reducedMotion: 'reduce' })
    await page.locator('dialog').evaluate((element) => element.showModal())
    const description = page.locator('.modal-desc')
    const systemColor = await computed(description, 'color')

    assert.notEqual(systemColor, 'rgb(74, 74, 66)')
    await page.locator('html').evaluate((element) => { element.dataset.theme = 'dark' })
    assert.equal(await computed(description, 'color'), systemColor)
  })

  test(`${name} primary buttons use the theme background and content colors`, async (t) => {
    const page = await openPage(t, getCss(), `
      <section data-theme="brand" style="--color-primary: #123456; --color-primary-content: #ffffff">
        <button class="btn btn-primary" style="transition: none">Save</button>
      </section>
    `)
    const button = page.getByRole('button', { name: 'Save' })
    assert.equal(await computed(button, 'background-color'), 'rgb(18, 52, 86)')
    assert.equal(await computed(button, 'color'), 'rgb(255, 255, 255)')
  })

  test(`${name} CSS colors checked controls and secondary variants from the theme`, async (t) => {
    const page = await openPage(t, getCss(), `
      <style>input { transition: none }</style>
      <section style="--color-primary: #123456; --color-primary-content: #ffffff; --color-secondary: #654321; --color-secondary-content: #eeeeee; --color-success: #224466; --color-error: #662244; --color-error-content: #ffffff">
        <input type="checkbox" class="checkbox" aria-label="Checkbox" checked>
        <input type="radio" class="radio" aria-label="Radio" checked>
        <input type="checkbox" class="toggle" aria-label="Toggle" checked>
        <span class="tag tag-secondary">Secondary</span>
        <span class="tag tag-success">Success</span>
        <span class="tooltip tooltip-open tooltip-error" data-tip="Tip text"><button>Deploy</button></span>
      </section>
    `)
    const pseudo = (name, property) => page.getByRole(name === 'Radio' ? 'radio' : 'checkbox', { name })
      .evaluate((element, property) => element.ownerDocument.defaultView.getComputedStyle(element, '::after')[property], property)

    assert.equal(await computed(page.getByRole('checkbox', { name: 'Checkbox' }), 'background-color'), 'rgb(18, 52, 86)')
    assert.equal(await pseudo('Checkbox', 'backgroundColor'), 'rgb(255, 255, 255)')
    assert.equal(await pseudo('Radio', 'backgroundColor'), 'rgb(18, 52, 86)')
    assert.equal(await computed(page.getByRole('checkbox', { name: 'Toggle' }), 'background-color'), 'rgb(18, 52, 86)')
    assert.equal(await computed(page.getByText('Secondary'), 'background-color'), 'rgb(101, 67, 33)')
    assert.equal(await computed(page.getByText('Secondary'), 'color'), 'rgb(238, 238, 238)')
    assert.equal(await computed(page.getByText('Success'), 'background-color'), 'rgb(34, 68, 102)')
    const tip = page.locator('.tooltip')
    assert.equal(await tip.evaluate((element) => element.ownerDocument.defaultView.getComputedStyle(element, '::before').backgroundColor), 'rgb(102, 34, 68)')
    assert.doesNotMatch(await tip.ariaSnapshot(), /Tip text/)
  })

  test(`${name} CSS switches shell navigation and lets the skip link focus main content`, async (t) => {
    const page = await openPage(t, getCss(), `
      <div class="app-shell" style="inline-size: 30rem">
        <a class="skip-link" href="#main-content">Skip to main content</a>
        <header class="navbar app-shell-header">
          <button type="button" class="btn app-shell-menu-toggle" commandfor="workspace-drawer" command="show-modal">Menu</button>
        </header>
        <aside class="app-shell-sidebar"><nav aria-label="Workspace"><a href="#main-content">Deployments</a></nav></aside>
        <main class="app-shell-main" id="main-content" tabindex="-1">
          <header class="page-header">
            <div class="page-header-content"><h1 class="page-header-title">Deployments</h1></div>
            <div class="page-header-actions"><a class="btn" href="#history">Deployment history</a></div>
          </header>
        </main>
        <dialog class="modal drawer" id="workspace-drawer" aria-label="Workspace">
          <div class="modal-box">
            <form method="dialog"><button class="btn">Close</button></form>
          </div>
        </dialog>
      </div>
    `, { viewport: { width: 1200, height: 600 }, reducedMotion: 'reduce' })
    const shell = page.locator('.app-shell')
    const sidebar = page.locator('.app-shell-sidebar')
    const menuButton = page.locator('.app-shell-menu-toggle')
    const skipLink = page.getByRole('link', { name: 'Skip to main content' })
    const main = page.getByRole('main')

    assert.equal(await sidebar.isHidden(), true)
    assert.equal(await menuButton.isVisible(), true)
    assert.equal(await computed(skipLink, 'clip-path'), 'inset(50%)')
    await page.keyboard.press('Tab')
    assert.equal(await computed(skipLink, 'clip-path'), 'none')
    await page.keyboard.press('Enter')
    assert.equal(await main.evaluate((element) => element.matches(':focus')), true)

    await menuButton.press('Enter')
    const drawer = page.getByRole('dialog', { name: 'Workspace' })
    assert.equal(await drawer.evaluate((element) => element.matches(':modal')), true)
    await page.keyboard.press('Escape')
    await drawer.waitFor({ state: 'hidden' })

    await shell.evaluate((element) => { element.style.inlineSize = '60rem' })
    assert.equal(await sidebar.isVisible(), true)
    assert.equal(await menuButton.isHidden(), true)
    assert.ok((await main.boundingBox()).x > (await sidebar.boundingBox()).x)

    await main.evaluate((element) => { element.style.blockSize = '3000px' })
    const root = page.locator('html')
    await root.evaluate((element) => element.ownerDocument.defaultView.scrollTo(0, 1500))
    const stuck = await sidebar.boundingBox()
    assert.equal(stuck.y, 0)
    assert.ok(stuck.height <= 600)
    await main.evaluate((element) => { element.style.blockSize = '' })
    await root.evaluate((element) => element.ownerDocument.defaultView.scrollTo(0, 0))

    await shell.evaluate((element) => { element.style.inlineSize = '20rem' })
    const title = await page.getByRole('heading', { name: 'Deployments' }).boundingBox()
    const actions = await page.locator('.page-header-actions').boundingBox()
    assert.ok(actions.y >= title.y + title.height)
  })

  test(`${name} CSS keeps code blocks dark and colors Shiki and highlight.js tokens`, async (t) => {
    const page = await openPage(t, getCss(), `
      <div class="panel code-block">
        <pre class="shiki css-variables" style="background-color:var(--shiki-background);color:var(--shiki-foreground)" tabindex="0" aria-label="Shiki"><code><span id="shiki-keyword" style="color:var(--shiki-token-keyword)">import</span></code></pre>
      </div>
      <div class="panel code-block">
        <pre tabindex="0" aria-label="highlight.js"><code id="wrapped-hljs" class="hljs"><span id="hljs-keyword" class="hljs-keyword">import</span> <span id="hljs-function" class="hljs-title function_">run</span></code></pre>
      </div>
      <section style="--code-block-keyword: #123456">
        <pre class="shiki css-variables" style="background-color:var(--shiki-background);color:var(--shiki-foreground)" aria-label="Bare Shiki"><code><span id="bare-shiki-keyword" style="color:var(--shiki-token-keyword)">import</span></code></pre>
      </section>
      <pre><code id="bare-hljs" class="hljs"><span class="hljs-string">'null-kit'</span></code></pre>
    `, { colorScheme: 'light' })
    const shiki = page.getByLabel('Shiki', { exact: true })
    const bareHljs = page.locator('#bare-hljs')

    assert.equal(await computed(page.getByLabel('Bare Shiki'), 'background-color'), 'rgb(6, 6, 5)')
    assert.equal(await computed(page.locator('#bare-shiki-keyword'), 'color'), 'rgb(18, 52, 86)')
    assert.equal(await computed(bareHljs, 'background-color'), 'rgb(6, 6, 5)')
    assert.equal(await computed(bareHljs, 'padding-top'), '16px')
    assert.equal(await computed(page.locator('#bare-hljs > span'), 'color'), 'rgb(0, 255, 136)')
    assert.equal(await computed(page.locator('#wrapped-hljs'), 'padding-top'), '0px')

    assert.equal(await computed(shiki, 'background-color'), 'rgb(6, 6, 5)')
    assert.equal(await computed(shiki, 'color'), 'rgb(242, 242, 238)')
    assert.equal(await computed(page.locator('#shiki-keyword'), 'color'), 'rgb(255, 0, 168)')
    assert.equal(await computed(page.locator('#hljs-keyword'), 'color'), 'rgb(255, 0, 168)')
    assert.equal(await computed(page.locator('#hljs-function'), 'color'), 'rgb(0, 240, 255)')
    await shiki.focus()
    assert.equal(await computed(shiki, 'outline-color'), 'rgb(198, 255, 0)')
  })

  test(`${name} CSS places code block copy buttons in the caption bar or the code's corner`, async (t) => {
    const page = await openPage(t, getCss(), `
      <figure class="panel code-block" style="inline-size: 320px">
        <figcaption class="labelbar"><span id="caption">Install</span><button class="code-block-copy" type="button">Copy</button></figcaption>
        <pre tabindex="0" role="region" aria-labelledby="caption"><code>pnpm add null-kit</code></pre>
      </figure>
      <div class="panel code-block" style="inline-size: 320px">
        <button class="code-block-copy" type="button" aria-label="Copy build command">Copy</button>
        <pre tabindex="0" role="region" aria-label="Build command"><code>pnpm build</code></pre>
      </div>
    `, { colorScheme: 'light' })
    const bar = await page.locator('.labelbar').boundingBox()
    const barButton = await page.getByRole('button', { name: 'Copy', exact: true }).boundingBox()
    const code = await page.getByRole('region', { name: 'Build command' }).boundingBox()
    const cornerButton = await page.getByRole('button', { name: 'Copy build command' }).boundingBox()

    assert.equal(await page.getByRole('region', { name: 'Install' }).count(), 1)
    assert.ok(barButton.y >= bar.y && barButton.y + barButton.height <= bar.y + bar.height)
    assert.ok(bar.x + bar.width - (barButton.x + barButton.width) < 16)
    assert.ok(cornerButton.y < code.y + 16)
    assert.ok(code.x + code.width - (cornerButton.x + cornerButton.width) < 16)
  })

  test(`${name} CSS marks every invalid control without an error class`, async (t) => {
    const page = await openPage(t, getCss(), `
      <input class="input" aria-label="Query" aria-invalid="true">
      <style>input { transition: none }</style>
      <input class="checkbox" type="checkbox" aria-label="Terms" aria-invalid="true">
      <input class="radio" type="radio" aria-label="Plan" aria-invalid="true">
      <input class="toggle" type="checkbox" aria-label="Alerts" aria-invalid="true">
      <input class="checkbox" type="checkbox" aria-label="Valid" checked>
    `, { colorScheme: 'light' })
    const border = (label) => computed(page.getByLabel(label, { exact: true }), 'border-top-color')

    for (const label of ['Query', 'Terms', 'Plan', 'Alerts']) assert.equal(await border(label), 'rgb(255, 42, 0)', label)
    assert.equal(await border('Valid'), 'rgb(0, 0, 0)')

    const dark = await openPage(t, getCss(), '<input class="input" aria-label="Query" aria-invalid="true" style="transition: none">', { colorScheme: 'dark' })
    assert.equal(await computed(dark.getByLabel('Query'), 'color'), 'rgb(255, 42, 0)')
  })

  test(`${name} CSS keeps native filter chips operable and follows the header sort state`, async (t) => {
    const page = await openPage(t, getCss(), `
      <label class="filter-chip"><input type="checkbox" name="status"><span>Live</span></label>
      <table class="tbl">
        <thead><tr>
          <th scope="col"><button class="table-sort" type="button"><span>Project</span></button></th>
        </tr></thead>
      </table>
    `, { colorScheme: 'light' })
    const chip = page.getByRole('checkbox', { name: 'Live' })
    const chipLabel = page.locator('.filter-chip > span')
    const sortButton = page.getByRole('button', { name: 'Project' })
    const header = page.getByRole('columnheader', { name: 'Project' })

    await page.keyboard.press('Tab')
    assert.equal(await computed(chipLabel, 'outline-style'), 'solid')
    await page.keyboard.press('Space')
    assert.equal(await chip.isChecked(), true)
    assert.equal(await computed(chipLabel, 'background-color'), 'rgb(198, 255, 0)')
    await chipLabel.click()
    assert.equal(await chip.isChecked(), false)
    await chipLabel.hover()
    assert.notEqual(await computed(chipLabel, 'transform'), 'none')

    assert.equal(await computed(sortButton, 'visibility', '::before'), 'visible')
    assert.equal(await computed(sortButton, 'visibility', '::after'), 'visible')
    await header.evaluate((element) => { element.ariaSort = 'ascending' })
    assert.equal(await computed(sortButton, 'visibility', '::after'), 'hidden')
    await header.evaluate((element) => { element.ariaSort = 'descending' })
    assert.equal(await computed(sortButton, 'visibility', '::before'), 'hidden')
    assert.equal(await computed(sortButton, 'visibility', '::after'), 'visible')
  })

  test(`${name} CSS stacks description lists within narrow containers and wraps long values`, async (t) => {
    const page = await openPage(t, getCss(), `
      <div id="metadata" style="width: 500px">
        <dl class="description-list">
          <div>
            <dt>Build ID</dt>
            <dd><code>sha256:4b825dc642cb6eb9a060e54bf8d69288fbee49044b825dc642cb6eb9a060e54bf8d69</code></dd>
            <dd>Previous build available</dd>
          </div>
        </dl>
      </div>
    `, { viewport: { width: 900, height: 320 } })
    const term = page.locator('dt')
    const firstValue = page.locator('dd').first()
    const secondValue = page.locator('dd').last()
    const wideTerm = await term.boundingBox()
    const wideValue = await firstValue.boundingBox()

    assert.ok(wideValue.x > wideTerm.x)
    assert.equal(wideValue.y, wideTerm.y)
    assert.equal((await secondValue.boundingBox()).x, wideValue.x)

    await page.locator('#metadata').evaluate((element) => { element.style.width = '200px' })
    const narrowTerm = await term.boundingBox()
    const narrowValue = await firstValue.boundingBox()

    assert.equal(narrowValue.x, narrowTerm.x)
    assert.ok(narrowValue.y > narrowTerm.y)
    assert.equal(await firstValue.evaluate((element) => element.scrollWidth <= element.clientWidth), true)
  })

  test(`${name} CSS places a native drawer at the logical edge and fits narrow screens`, async (t) => {
    const page = await openPage(t, getCss(), `
      <button class="btn" commandfor="drawer" command="show-modal">Open navigation</button>
      <dialog class="modal drawer" id="drawer" aria-label="Navigation">
        <div class="modal-box">
          <form method="dialog"><button class="btn">Close</button></form>
        </div>
      </dialog>
    `, { viewport: { width: 640, height: 320 }, reducedMotion: 'reduce' })
    const trigger = page.getByRole('button', { name: 'Open navigation' })
    const dialog = page.locator('#drawer')
    const panel = dialog.locator('.modal-box')

    await trigger.press('Enter')
    assert.equal(await dialog.evaluate((element) => element.matches(':modal')), true)
    assert.equal(await computed(panel, 'animation-name'), 'none')
    assert.deepEqual(await panel.boundingBox(), { x: 0, y: 0, width: 352, height: 320 })

    await dialog.evaluate((element) => element.classList.add('drawer-end'))
    assert.deepEqual(await panel.boundingBox(), { x: 288, y: 0, width: 352, height: 320 })

    await page.locator('html').evaluate((element) => { element.dir = 'rtl' })
    assert.deepEqual(await panel.boundingBox(), { x: 0, y: 0, width: 352, height: 320 })

    await page.setViewportSize({ width: 280, height: 320 })
    assert.deepEqual(await panel.boundingBox(), { x: 0, y: 0, width: 280, height: 320 })

    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'hidden' })
    assert.equal(await trigger.evaluate((element) => element.matches(':focus')), true)
  })

  test(`${name} CSS preserves range keyboard controls and native forced colors`, async (t) => {
    const page = await openPage(t, getCss(), `
      <fieldset class="fieldset">
        <legend>Audio</legend>
        <label>Volume <input class="range" type="range" min="0" max="100" step="5" value="60"></label>
      </fieldset>
      <fieldset class="fieldset" disabled>
        <legend>Monitor</legend>
        <label>Output <input class="range" type="range"></label>
      </fieldset>
    `, { colorScheme: 'light', forcedColors: 'none' })
    const volume = page.getByRole('slider', { name: 'Volume' })

    assert.equal(await computed(volume, 'appearance'), 'none')
    assert.equal(await page.getByRole('group', { name: 'Audio' }).count(), 1)
    assert.equal(await page.getByRole('slider', { name: 'Output' }).isDisabled(), true)

    await page.keyboard.press('Tab')
    assert.equal(await computed(volume, 'outline-style'), 'solid')
    await page.keyboard.press('ArrowRight')
    assert.equal(await volume.inputValue(), '65')

    await page.emulateMedia({ forcedColors: 'active' })
    assert.equal(await computed(volume, 'appearance'), 'auto')
    assert.equal(await computed(volume, 'outline-style'), 'solid')
  })

  test(`${name} CSS styles the native file picker and preserves file selection`, async (t) => {
    const page = await openPage(t, getCss(), `
      <label>Import a CSV
        <input class="file-input" type="file" aria-invalid="true">
      </label>
      <label>Attachments <input class="file-input" type="file" disabled></label>
    `, { colorScheme: 'light', viewport: { width: 280, height: 300 } })
    const picker = page.getByLabel('Import a CSV')

    assert.equal(await computed(picker, 'border-top-color'), 'rgb(255, 42, 0)')
    assert.equal(await computed(picker, 'border-inline-end-width', '::file-selector-button'), '3px')

    await page.keyboard.press('Tab')
    assert.equal(await picker.evaluate((input) => input.matches(':focus-visible')), true)
    assert.equal(await computed(picker, 'outline-style'), 'solid')

    await picker.setInputFiles({
      name: 'records.csv',
      mimeType: 'text/csv',
      buffer: Buffer.from('name\nTest\n'),
    })
    assert.equal(await picker.evaluate((input) => input.files[0].name), 'records.csv')
    assert.equal(await page.getByLabel('Attachments').isDisabled(), true)
  })

  test(`${name} CSS shows keyboard focus in both themes and forced colors`, async (t) => {
    const page = await openPage(t, getCss(), `
      <section data-theme="dark">
        <button class="btn btn-primary" id="dark">Dark action</button>
        <section data-theme="light">
          <label><input class="checkbox" type="checkbox" id="light">Light choice</label>
          <button class="btn btn-primary" id="primary">Light action</button>
          <button class="btn btn-secondary" id="secondary">Secondary action</button>
        </section>
      </section>
    `)

    for (const [id, color] of [
      ['dark', 'rgb(198, 255, 0)'],
      ['light', 'rgb(0, 0, 0)'],
      ['primary', 'rgb(0, 0, 0)'],
      ['secondary', 'rgb(0, 0, 0)'],
    ]) {
      await page.keyboard.press('Tab')
      const control = page.locator(`#${id}:focus-visible`)
      assert.equal(await computed(control, 'outline-style'), 'solid')
      assert.equal(await computed(control, 'outline-color'), color)
      assert.ok(parseFloat(await computed(control, 'outline-offset')) > 0)
    }

    await page.emulateMedia({ forcedColors: 'active' })
    const focused = page.locator('#secondary:focus-visible')
    assert.equal(await computed(focused, 'outline-style'), 'solid')
    assert.equal(await computed(focused, 'outline-width'), '2px')
    assert.notEqual(await computed(focused, 'outline-color'),
      await computed(page.locator('[data-theme="light"]'), 'background-color'))
  })

  test(`${name} CSS styles a select without replacing native validation`, async (t) => {
    const page = await openPage(t, getCss(), `
      <section data-theme="light">
        <form>
          <label for="frequency">Email frequency</label>
          <select class="select" id="frequency" name="frequency" required>
            <option value="">Choose a frequency</option>
            <option value="weekly">Weekly</option>
          </select>
          <label for="channel">Channel</label>
          <select class="select" id="channel" name="channel" disabled>
            <option value="email">Email</option>
          </select>
          <button class="btn" type="submit">Save settings</button>
        </form>
      </section>
    `)

    const frequency = page.getByRole('combobox', { name: 'Email frequency' })
    assert.equal(await computed(frequency, 'border-top-color'), 'rgb(0, 0, 0)')
    await page.getByRole('button', { name: 'Save settings' }).click()
    assert.equal(await frequency.evaluate((element) => element.matches(':user-invalid')), true)
    assert.equal(await computed(frequency, 'border-top-color'), 'rgb(255, 42, 0)')
    await frequency.press('ArrowDown')
    assert.equal(await frequency.inputValue(), 'weekly')
    assert.equal(await computed(frequency, 'border-top-color'), 'rgb(0, 0, 0)')
    assert.equal(await page.getByRole('combobox', { name: 'Channel' }).isDisabled(), true)
    assert.deepEqual(await page.locator('form').evaluate((element) => (
      [...new element.ownerDocument.defaultView.FormData(element)]
    )), [['frequency', 'weekly']])
  })

  test(`${name} CSS stops decorative and loading animations under reduced motion`, async (t) => {
    const page = await openPage(t, getCss(), `
      <div class="skeleton"></div>
      <div class="skeleton skeleton-pulse"></div>
      <span class="glitch" data-text="Signal">Signal</span>
      <span role="status">
        <span class="loading loading-scan" aria-hidden="true"></span>
        <span class="loading loading-dots" aria-hidden="true"></span>
        <span class="loading loading-spin" aria-hidden="true"></span>
        Loading settings
      </span>
    `, { reducedMotion: 'no-preference' })

    const shimmer = page.locator('.skeleton').first()
    const pulse = page.locator('.skeleton-pulse')
    const glitch = page.locator('.glitch')
    const scan = page.locator('.loading-scan')
    const dots = page.locator('.loading-dots')
    const spin = page.locator('.loading-spin')
    assert.equal(await computed(shimmer, 'animation-name'), 'skeleton-sweep')
    assert.equal(await computed(pulse, 'animation-name'), 'blink')
    assert.notEqual(await computed(glitch, 'animation-name', '::before'), 'none')
    assert.equal(await computed(scan, 'animation-name', '::after'), 'null-scanline')
    assert.equal(await computed(dots, 'animation-name', '::before'), 'null-dot')
    assert.equal(await computed(spin, 'animation-name'), 'null-spin')

    await page.emulateMedia({ reducedMotion: 'reduce' })
    assert.equal(await computed(shimmer, 'animation-name'), 'none')
    assert.equal(await computed(pulse, 'animation-name'), 'none')
    assert.equal(await computed(glitch, 'animation-name', '::before'), 'none')
    assert.equal(await computed(scan, 'animation-name', '::after'), 'none')
    assert.notEqual(await computed(scan, 'top', '::after'), 'auto')
    assert.equal(await computed(dots, 'animation-name', '::before'), 'none')
    assert.equal(await computed(dots, 'animation-name', '::after'), 'none')
    assert.equal(await computed(spin, 'animation-name'), 'none')
    assert.match(await page.getByRole('status').innerText(), /Loading settings/)
  })
}

test('dialog and dropdown support keyboard opening, navigation, and dismissal', async (t) => {
  const page = await openPage(t, standaloneCss, `
    <button class="btn" id="open-dialog">Open dialog</button>
    <dialog class="modal" aria-label="Confirmation">
      <div class="modal-box">
        <button class="btn" autofocus>Cancel</button>
        <button class="btn">Confirm</button>
      </div>
    </dialog>
    <button class="btn" popovertarget="dropdown" style="anchor-name: --dropdown">Open menu</button>
    <ul class="dropdown-content" id="dropdown" popover style="position-anchor: --dropdown">
      <li><a href="#profile">Profile</a></li>
      <li><a href="#settings">Settings</a></li>
    </ul>
  `)

  const dialog = page.getByRole('dialog', { includeHidden: true })
  const dialogTrigger = page.getByRole('button', { name: 'Open dialog' })
  await dialogTrigger.evaluate((button) => {
    button.addEventListener('click', () => button.parentElement.querySelector('dialog').showModal())
  })
  await dialogTrigger.press('Enter')
  assert.equal(await dialog.evaluate((element) => element.matches(':modal')), true)
  assert.equal(await page.getByRole('button', { name: 'Cancel' }).evaluate((element) => element.matches(':focus')), true)
  await page.keyboard.press('Tab')
  assert.equal(await page.getByRole('button', { name: 'Confirm' }).evaluate((element) => element.matches(':focus')), true)
  await page.keyboard.press('Escape')
  await page.locator('dialog:not([open])').waitFor({ state: 'attached' })
  assert.equal(await dialogTrigger.evaluate((element) => element.matches(':focus')), true)

  const dropdownTrigger = page.getByRole('button', { name: 'Open menu' })
  await dropdownTrigger.press('Space')
  await page.locator('#dropdown:popover-open').waitFor({ state: 'attached' })
  await page.keyboard.press('Tab')
  assert.equal(await page.getByRole('link', { name: 'Profile' }).evaluate((element) => element.matches(':focus')), true)
  await page.keyboard.press('Escape')
  await page.locator('#dropdown:not(:popover-open)').waitFor({ state: 'attached' })
  assert.equal(await dropdownTrigger.evaluate((element) => element.matches(':focus')), true)

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await dialogTrigger.press('Enter')
  assert.equal(await computed(page.locator('.modal-box'), 'animation-name'), 'none')
  await page.keyboard.press('Escape')
  await dropdownTrigger.press('Space')
  const dropdown = page.locator('#dropdown:popover-open')
  assert.equal(await computed(dropdown, 'transition-property'), 'none')
  assert.equal(await computed(dropdown, 'opacity'), '1')
})

test('modal backdrop closes on an outside click and stays under the box', async (t) => {
  const page = await openPage(t, standaloneCss, `
    <dialog class="modal" aria-label="Confirmation">
      <form method="dialog" class="modal-backdrop"><button aria-label="Close">close</button></form>
      <div class="modal-box"><button class="btn">Confirm</button></div>
    </dialog>
  `)

  const dialog = page.locator('dialog')
  await dialog.evaluate((element) => element.showModal())
  // Once the open animation ends the box has no transform, so only its own
  // positioning keeps it above the backdrop, so a click on its padding stays inside.
  const box = page.locator('.modal-box')
  await box.evaluate((element) => Promise.all(element.getAnimations().map((animation) => animation.finished)))
  assert.equal(await box.evaluate((element) => {
    const { x, y } = element.getBoundingClientRect()
    return element.ownerDocument.elementFromPoint(x + 6, y + 6) === element
  }), true)
  // The backdrop button is invisible and covers the whole dialog.
  const close = page.getByRole('button', { name: 'Close' })
  assert.equal(await computed(close, 'color'), 'rgba(0, 0, 0, 0)')
  await page.mouse.click(5, 5)
  await page.locator('dialog:not([open])').waitFor({ state: 'attached' })
})

test('accordion summary marker reflects the open state', async (t) => {
  const page = await openPage(t, standaloneCss, `
    <details class="accordion" id="closed"><summary>A</summary></details>
    <details class="accordion" id="open" open><summary>B</summary></details>
    <details class="accordion accordion-plus" id="plus"><summary>C</summary></details>
    <details class="accordion accordion-plus" id="minus" open><summary>D</summary></details>
  `)

  const marker = (id, property) => computed(page.locator(`${id} > summary`), property, '::after')
  assert.equal(await marker('#closed', 'transform'), 'none')
  assert.notEqual(await marker('#open', 'transform'), 'none')
  assert.equal(await marker('#plus', 'content'), '"+"')
  assert.equal(await marker('#minus', 'content'), '"−"')
})

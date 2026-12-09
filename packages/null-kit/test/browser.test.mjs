import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { after, before, test } from 'node:test'
import { URL } from 'node:url'

import { chromium } from 'playwright'
import { compile } from 'tailwindcss'

import nullKit from '../index.js'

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
  test(`${name} CSS stops decorative animations under reduced motion`, async (t) => {
    const page = await openPage(t, getCss(), `
      <div class="skeleton"></div>
      <div class="skeleton skeleton-pulse"></div>
      <span class="glitch" data-text="Signal">Signal</span>
    `, { reducedMotion: 'no-preference' })

    const shimmer = page.locator('.skeleton').first()
    const pulse = page.locator('.skeleton-pulse')
    const glitch = page.locator('.glitch')
    assert.equal(await computed(shimmer, 'animation-name'), 'skeleton-sweep')
    assert.equal(await computed(pulse, 'animation-name'), 'blink')
    assert.notEqual(await computed(glitch, 'animation-name', '::before'), 'none')

    await page.emulateMedia({ reducedMotion: 'reduce' })
    assert.equal(await computed(shimmer, 'animation-name'), 'none')
    assert.equal(await computed(pulse, 'animation-name'), 'none')
    assert.equal(await computed(glitch, 'animation-name', '::before'), 'none')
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

# Null Kit docs refresh

Give developers a first page that explains what Null Kit is, shows how its components feel, and gives them a clear path to install it. Carry the same visual identity into the guides and component reference so readers can move through the docs without a break in style.

## In scope

- **Homepage.** Introduce the library and give people a useful starting point.
- **Interactive preview.** Show real Null Kit components in a small settings panel with a theme switch, a native select, and a dialog.
- **Shared docs refresh.** Update the shared navigation and styles across guides and component pages. Review typography, sidebars, code blocks, and tables in both themes and on mobile as part of that work.

## Agreed approach

**Keep VitePress.** Use the existing docs workspace and continue writing guides and reference pages in Markdown. Shared CSS will carry the design through the site.

**Use the full Null Kit style throughout.** Carry strong borders, slab shadows, the concrete palette, acid accents, and texture into the shared navigation and content panels. Keep texture subtle behind text and code so the reference pages remain readable.

## Homepage design

Pair a short introduction and the **Get started** and **Browse components** links with the live demo. The demo sits alongside the intro on desktop and below it on mobile. Show setup snippets for Tailwind v4 and standalone CSS below the opening section. Provide a clear path to Design Tokens.

A small Vue component can place the demo in the VitePress homepage layout if needed. The demo uses native HTML and a little JavaScript inside its own preview document. A labeled theme control changes the demo while the docs keep their own theme setting. The Null Kit package remains CSS-only.

## What the repository supports

- The docs commands point VitePress at `src`, while the checked-in config and theme live at the package root. The proposed first step is to fix that wiring and check the sidebar links. [Docs commands](../packages/docs/package.json) · [VitePress config](../packages/docs/.vitepress/config.ts)
- The full Null Kit stylesheet includes document-wide styles. Load it in a separate preview document so the demo can switch themes and open its dialog within its own area. [Theme entry](../packages/docs/.vitepress/theme/index.ts) · [Null Kit reset](../packages/null-kit/lib/base/reset.css)

## Implementation plan

1. **Fix the docs build and links.** Run VitePress from the docs package and point it at `src` for Markdown. Check the existing sidebar links, include Select and Tabs, and remove links that have no page. Verify the docs build from a clean checkout after the library builds.
2. **Apply the shared theme.** Set VitePress theme variables and scoped styles for typography, navigation, sidebars, code blocks, tables, and content panels. Check a guide and a component page in light and dark modes at desktop and mobile widths.
3. **Build the homepage and demo.** Add the introduction, calls to action, install snippets, and live settings panel. Load the compiled Null Kit CSS inside the preview document. Verify that changing the demo theme leaves the surrounding docs unchanged, and that native dialog focus returns to its trigger on close.
4. **Verify the experience.** Follow the links from the homepage to the setup guide, component reference, and tokens. Test the native select and dialog with a keyboard, check reduced motion, and verify that the layout works at mobile widths without horizontal scrolling.


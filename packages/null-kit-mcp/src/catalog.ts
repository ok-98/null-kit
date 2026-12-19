export type ComponentCSSVars = Record<string, string>;

export type Component = {
  name: string;
  baseClass: string;
  cssVars: ComponentCSSVars;
  variants: string[];
  modifiers: string[];
  description: string;
  usageExample: string;
};

export type Token = {
  name: string;
  value: string;
  description: string;
  /** Tailwind theme name: colors pair with bg-/text-/border-/ring-… (bg-primary), shadows with shadow- (shadow-slab). Absent = not for markup. */
  tailwind?: string;
};

export type TokenGroup = {
  group: 'accents' | 'concrete' | 'semantic' | 'shadows' | 'fonts';
  tokens: Token[];
};

export const COMPONENTS: Component[] = [
  {
    name: 'accordion',
    baseClass: '.accordion',
    cssVars: {
      '--accordion-bg': 'var(--color-base-100)',
      '--accordion-title-bg': 'var(--color-base-200)',
      '--accordion-border': 'var(--rule-color, var(--color-base-content))',
      '--accordion-fg': 'var(--color-base-content)',
    },
    variants: [
      '.accordion-primary',
      '.accordion-secondary',
      '.accordion-info',
      '.accordion-success',
      '.accordion-warning',
      '.accordion-error',
      '.accordion-plus',
    ],
    modifiers: [],
    description: 'Native details/summary accordion. No JS required.',
    usageExample:
      '<details class="accordion"><summary>Title</summary><div class="accordion-content">Content</div></details>',
  },
  {
    name: 'alert',
    baseClass: '.alert',
    cssVars: {
      '--alert-icon-bg': 'var(--concrete-100)',
      '--alert-icon-fg': 'var(--concrete-900)',
      '--alert-border': 'var(--rule-color, var(--concrete-900))',
    },
    variants: [
      '.alert-success',
      '.alert-warning',
      '.alert-error',
      '.alert-info',
      '.alert-secondary',
    ],
    modifiers: [],
    description:
      'Alert/notification banner. Three-column grid: .alert-icon (48px cell), .alert-body (holds .alert-title + .alert-desc), .alert-close (48px button). Each part is optional.',
    usageExample:
      '<div class="alert alert-success" role="status"><span class="alert-icon" aria-hidden="true">✦</span><div class="alert-body"><span class="alert-title">Saved</span><span class="alert-desc">Operation completed.</span></div><button class="alert-close" aria-label="Dismiss">✕</button></div>',
  },
  {
    name: 'app-shell',
    baseClass: '.app-shell',
    cssVars: {
      '--app-shell-sidebar-width': '15rem',
      '--app-shell-padding': 'clamp(0.75rem, 3cqi, 2rem)',
      '--app-shell-min-height': '100svh',
      '--app-shell-rule': 'var(--rule-color, var(--color-base-content))',
      '--app-shell-sticky-top': '0px',
    },
    variants: [],
    modifiers: [],
    description:
      'Responsive layout for .app-shell-header, .app-shell-sidebar, and .app-shell-main. The sidebar sticks to the viewport while the page scrolls; set --app-shell-sticky-top to clear your own sticky header. Below 56rem of shell width, use .app-shell-menu-toggle to open a Drawer for navigation.',
    usageExample:
      '<div class="app-shell"><a class="skip-link" href="#main-content">Skip to main content</a><header class="navbar app-shell-header"><button class="btn app-shell-menu-toggle" type="button" commandfor="workspace-drawer" command="show-modal">Menu</button>Workspace</header><aside class="app-shell-sidebar"><nav aria-label="Workspace"><a href="/deployments">Deployments</a></nav></aside><main class="app-shell-main" id="main-content" tabindex="-1">Deployments</main><dialog class="modal drawer" id="workspace-drawer" aria-label="Workspace"><div class="modal-box"><form method="dialog"><button class="btn">Close</button></form><nav aria-label="Workspace"><a href="/deployments">Deployments</a></nav></div></dialog></div>',
  },
  {
    name: 'avatar',
    baseClass: '.avatar',
    cssVars: {
      '--avatar-size': '3rem',
      '--avatar-ring-color': 'var(--color-primary)',
      '--avatar-ring-width': '2px',
      '--avatar-ring-offset': '2px',
      '--avatar-status-size': '0.75rem',
    },
    variants: ['.avatar-ring', '.avatar-online', '.avatar-offline'],
    modifiers: ['.avatar-xs', '.avatar-sm', '.avatar-md', '.avatar-lg', '.avatar-xl'],
    description:
      'Avatar image container with optional ring and online/offline status. Wrap several in .avatar-group for an overlapping stack.',
    usageExample:
      '<div class="avatar avatar-md avatar-online"><img src="photo.jpg" alt="User" /></div>',
  },
  {
    name: 'badge',
    baseClass: '.badge',
    cssVars: {
      '--badge-bg': 'var(--color-base-100)',
      '--badge-fg': 'var(--color-base-content)',
      '--badge-border': 'var(--rule-color, var(--color-base-content))',
    },
    variants: [
      '.badge-dot',
      '.badge-live',
      '.badge-warning',
      '.badge-error',
      '.badge-off',
      '.badge-idle',
      '.badge-sync',
      '.badge-success',
      '.badge-info',
      '.badge-secondary',
    ],
    modifiers: [],
    description: 'Small status indicator badge. Supports pulse animation via .badge-live.',
    usageExample: '<span class="badge badge-live">LIVE</span>',
  },
  {
    name: 'breadcrumb',
    baseClass: '.breadcrumb',
    cssVars: {},
    variants: [],
    modifiers: [],
    description: 'Navigation breadcrumb trail using ol/li.',
    usageExample:
      '<ol class="breadcrumb"><li><a href="/">Home</a></li><li>Page</li></ol>',
  },
  {
    name: 'button',
    baseClass: '.btn',
    cssVars: {
      '--btn-bg': 'var(--color-base-100)',
      '--btn-fg': 'var(--color-base-content)',
      '--btn-border': 'var(--rule-color, var(--color-base-content))',
      '--btn-shadow': 'var(--shadow-slab-sm)',
      '--btn-px': '18px',
      '--btn-py': '10px',
      '--btn-fontsize': '13px',
    },
    variants: [
      '.btn-primary',
      '.btn-secondary',
      '.btn-success',
      '.btn-error',
      '.btn-warning',
      '.btn-info',
      '.btn-ghost',
      '.btn-inv',
      '.btn-link',
    ],
    modifiers: ['.btn-sm', '.btn-lg', '.btn-wide', '.btn-block', '.btn-square', '.btn-active', '.btn-disabled'],
    description:
      'Button. Hover translates -2px/-2px and adds slab shadow. Never use rounded corners.',
    usageExample: '<button class="btn btn-primary">Submit</button>',
  },
  {
    name: 'card',
    baseClass: '.panel',
    cssVars: {
      '--panel-bg': 'var(--color-base-100)',
      '--panel-border': 'var(--rule-color, var(--color-base-content))',
      '--labelbar-bg': 'var(--color-base-content)',
      '--labelbar-fg': 'var(--color-base-100)',
    },
    variants: [
      '.panel-inv',
      '.panel-slab',
      '.panel-slab-sm',
      '.panel-slab-lg',
      '.labelbar-primary',
      '.labelbar-success',
      '.labelbar-warning',
      '.labelbar-error',
      '.labelbar-info',
      '.labelbar-secondary',
    ],
    modifiers: [],
    description:
      'Container panel (.panel) with optional title bar (.labelbar). Use .labelbar inside .panel for a header strip.',
    usageExample:
      '<div class="panel"><div class="labelbar">Title</div><div class="p-4">Content</div></div>',
  },
  {
    name: 'checkbox',
    baseClass: '.checkbox',
    cssVars: {
      '--checkbox-size': '1.25rem',
      '--checkbox-bg': 'transparent',
      '--checkbox-border': 'var(--rule-color, var(--color-base-content))',
      '--checkbox-check': 'var(--color-primary-content)',
    },
    variants: ['.checkbox-error', '.checkbox-success'],
    modifiers: [],
    description: 'Custom-styled checkbox input. aria-invalid="true" or :user-invalid gives it an error border; .checkbox-error only colors the checked fill.',
    usageExample: '<input type="checkbox" class="checkbox" />',
  },
  {
    name: 'code-block',
    baseClass: '.code-block',
    cssVars: {
      '--code-block-bg': 'var(--concrete-800)',
      '--code-block-fg': 'var(--concrete-0)',
      '--code-block-comment': 'var(--concrete-200)',
      '--code-block-punctuation': 'var(--concrete-100)',
      '--code-block-keyword': 'var(--magenta)',
      '--code-block-string': 'var(--green)',
      '--code-block-function': 'var(--cyan)',
      '--code-block-constant': 'var(--amber)',
      '--code-block-focus': 'var(--acid)',
      '--code-block-padding': '1rem',
    },
    variants: [],
    modifiers: ['.code-block-copy'],
    description:
      'Dark monospace code surface (in every theme) with horizontal scrolling and syntax colors. Compose with .panel and an optional .labelbar caption. Give a focusable pre a name for keyboard scrolling. .code-block-copy styles a copy button in the caption bar (keep the caption text in its own span that names the pre) or, as a direct child, in the code\'s top corner; copying needs app script: navigator.clipboard.writeText(pre.textContent), with aria-live="polite" on the button for the "Copied" label. Syntax colors apply to any Shiki (createCssVariablesTheme(), or theme: "css-variables" in Astro) or highlight.js (.hljs, no highlight.js theme CSS) block on the page, with or without the .code-block wrapper; the --code-block-* variables live on :root and can be overridden on any ancestor. Other highlighters need their token classes mapped to those variables.',
    usageExample:
      '<figure class="panel code-block"><figcaption class="labelbar" id="terminal-caption">Terminal</figcaption><pre role="region" aria-labelledby="terminal-caption" tabindex="0"><code>pnpm --filter null-kit test</code></pre></figure>',
  },
  {
    name: 'description-list',
    baseClass: '.description-list',
    cssVars: {
      '--description-list-rule': 'var(--rule-color, var(--color-base-content))',
      '--description-list-padding': '0.75rem',
    },
    variants: [],
    modifiers: [],
    description:
      'Responsive metadata list. Use a native dl with each group of dt and dd elements wrapped in a div. Groups use two columns when the list is at least 24rem wide inside its border.',
    usageExample:
      '<dl class="description-list"><div><dt>Environment</dt><dd>Production</dd></div><div><dt>Region</dt><dd>Europe West</dd></div></dl>',
  },
  {
    name: 'divider',
    baseClass: '.divider',
    cssVars: {
      '--divider-color': 'var(--rule-color, var(--color-base-content))',
      '--divider-thickness': '3px',
    },
    variants: [
      '.divider-primary',
      '.divider-secondary',
      '.divider-success',
      '.divider-error',
      '.divider-info',
      '.divider-warning',
    ],
    modifiers: ['.divider-vertical', '.divider-start', '.divider-end'],
    description:
      'Horizontal or vertical divider line, optionally with centered text content.',
    usageExample: '<div class="divider">OR</div>',
  },
  {
    name: 'drawer',
    baseClass: '.drawer',
    cssVars: {
      '--drawer-width': '22rem',
    },
    variants: [],
    modifiers: ['.drawer-end'],
    description:
      'Side-aligned modal dialog. Pair .drawer with .modal on a dialog and place a .modal-box inside. Open it with a show-modal command or dialog.showModal().',
    usageExample:
      '<button class="btn" type="button" commandfor="settings-drawer" command="show-modal">Open settings</button><dialog class="modal drawer drawer-end" id="settings-drawer" aria-label="Settings"><div class="modal-box"><form method="dialog"><button class="btn">Close</button></form></div></dialog>',
  },
  {
    name: 'dropdown',
    baseClass: '.dropdown-content',
    cssVars: {},
    variants: ['.dropdown-item-active'],
    modifiers: ['.dropdown-end', '.dropdown-top', '.dropdown-divider'],
    description:
      'Popover dropdown menu. Uses CSS Anchor Positioning (Chrome 125+, Firefox 130+, Safari 18.4+). Requires popover API.',
    usageExample:
      '<button popovertarget="menu">Open</button><ul id="menu" class="dropdown-content" popover><li><a class="dropdown-item-active" href="#">Item</a></li></ul>',
  },
  {
    name: 'empty-state',
    baseClass: '.empty-state',
    cssVars: {
      '--empty-state-padding': '2rem 1rem',
      '--empty-state-gap': '0.75rem',
    },
    variants: [],
    modifiers: [],
    description:
      'Centered empty view with an optional .empty-state-icon (aria-hidden, combine with .hatched for a pattern), an .empty-state-title, optional .empty-state-desc, and optional action. Combine with .panel for a border.',
    usageExample:
      '<section class="panel empty-state"><span class="empty-state-icon" aria-hidden="true">∅</span><h2 class="empty-state-title">No matching records</h2><p class="empty-state-desc">Try a different search term or remove a filter.</p></section>',
  },
  {
    name: 'fab',
    baseClass: '.fab',
    cssVars: {
      '--fab-size': '56px',
      '--fab-bg': 'var(--color-primary)',
      '--fab-fg': 'var(--color-primary-content)',
      '--fab-border': 'var(--rule-color, var(--concrete-900))',
      '--fab-shadow': 'var(--shadow-slab-sm)',
    },
    variants: ['.fab-secondary', '.fab-success', '.fab-error', '.fab-inv'],
    modifiers: [
      '.fab-sm',
      '.fab-lg',
      '.fab-bottom-left',
      '.fab-top-right',
      '.fab-top-left',
    ],
    description:
      'Floating action button. Group with .fab-group + .fab-actions + .fab-item for expandable FAB menus.',
    usageExample: '<button class="fab fab-bottom-left">+</button>',
  },
  {
    name: 'fieldset',
    baseClass: '.fieldset',
    cssVars: {
      '--fieldset-border': 'var(--rule-color, var(--color-base-content))',
      '--fieldset-bg': 'var(--color-base-100)',
      '--fieldset-gap': '0.75rem',
    },
    variants: [],
    modifiers: [],
    description:
      'Bordered native fieldset. Put a legend first to name the group. The disabled attribute disables its controls as a group.',
    usageExample:
      '<fieldset class="fieldset"><legend>Notifications</legend><label><input class="checkbox" type="checkbox" name="weekly"> Weekly summary</label></fieldset>',
  },
  {
    name: 'file-input',
    baseClass: '.file-input',
    cssVars: {
      '--file-input-border': 'var(--rule-color, var(--color-base-content))',
      '--file-input-button-bg': 'var(--color-base-200)',
      '--file-input-button-fg': 'var(--color-base-content)',
    },
    variants: [],
    modifiers: [],
    description:
      'Styled native file picker. Pair it with a label. Set aria-invalid="true" and associate an error message when validation fails.',
    usageExample:
      '<label>Import a CSV <input class="file-input" type="file" name="import" accept=".csv,text/csv"></label>',
  },
  {
    name: 'filter-chip',
    baseClass: '.filter-chip',
    cssVars: {
      '--filter-chip-border': 'var(--rule-color, var(--color-base-content))',
      '--filter-chip-bg': 'var(--color-base-100)',
      '--filter-chip-checked-bg': 'var(--color-primary)',
      '--filter-chip-checked-fg': 'var(--color-primary-content)',
      '--filter-chip-shadow': 'var(--rule-color, var(--color-base-content))',
    },
    variants: [],
    modifiers: [],
    description:
      'Selectable filter label. Wrap a native checkbox or radio and a text span. The visible chip follows the input’s checked, focused and disabled states and lifts on hover. Put an optional .filter-chip-count inside the span for a result count.',
    usageExample:
      '<label class="filter-chip"><input type="checkbox" name="status" value="failed" checked><span>Failed <span class="filter-chip-count">3</span></span></label>',
  },
  {
    name: 'form-field',
    baseClass: '.form-field',
    cssVars: {
      '--form-field-gap': '0.375rem',
      '--form-field-hint': 'color-mix(in srgb, var(--color-base-content) 75%, var(--color-base-100))',
      '--form-field-error': 'var(--color-error)',
    },
    variants: [],
    modifiers: [],
    description:
      'Stacks a .form-label, a native form control, and optional .form-hint and .form-error messages. Associate the label with for and id, and connect messages with aria-describedby. Set aria-invalid="true" on any null-kit control to show its error border.',
    usageExample:
      '<div class="form-field"><label class="form-label" for="slug">Workspace slug</label><input class="input" type="text" id="slug" aria-describedby="slug-hint"><p class="form-hint" id="slug-hint">Use only lowercase letters, numbers, and hyphens.</p></div>',
  },
  {
    name: 'input',
    baseClass: '.input',
    cssVars: {
      '--input-bg': 'var(--color-base-100)',
      '--input-fg': 'var(--color-base-content)',
      '--input-border': 'var(--rule-color, var(--color-base-content))',
      '--input-focus-shadow': 'inset 0 0 0 3px var(--focus-ring, var(--color-base-content))',
      '--input-placeholder': 'var(--concrete-300)',
    },
    variants: ['.input-success', '.input-error'],
    modifiers: [],
    description: 'Text input field with a theme-aware keyboard focus outline. aria-invalid="true" applies the same style as .input-error.',
    usageExample: '<input type="text" class="input" placeholder="Enter value" />',
  },
  {
    name: 'kbd',
    baseClass: '.kbd',
    cssVars: {
      '--kbd-border': 'var(--rule-color, var(--color-base-content))',
      '--kbd-bg': 'var(--color-base-200)',
      '--kbd-size': '0.8125em',
    },
    variants: [],
    modifiers: [],
    description: 'Monospace keycap. Use one kbd element per key in a shortcut.',
    usageExample: '<kbd class="kbd">Ctrl</kbd> + <kbd class="kbd">K</kbd>',
  },
  {
    name: 'loading',
    baseClass: '.loading',
    cssVars: {
      '--loading-size': '1.5rem',
    },
    variants: [
      '.loading-spin',
      '.loading-ring',
      '.loading-pulse',
      '.loading-dots',
      '.loading-bars',
      '.loading-scan',
    ],
    modifiers: ['.loading-xs', '.loading-sm', '.loading-lg', '.loading-xl'],
    description: 'Loading indicators. Shapes remain visible with reduced motion. Pair an indicator with status text.',
    usageExample: '<span role="status"><span class="loading loading-spin loading-sm" aria-hidden="true"></span> Loading…</span>',
  },
  {
    name: 'menu',
    baseClass: '.menu',
    cssVars: {
      '--menu-border': 'var(--rule-color, var(--color-base-content))',
      '--menu-bg': 'var(--color-base-100)',
      '--menu-hover-bg': 'var(--color-base-200)',
      '--menu-current-bg': 'var(--color-primary)',
      '--menu-current-fg': 'var(--color-primary-content)',
    },
    variants: [],
    modifiers: [],
    description:
      'Vertical navigation in a labeled nav. Use lists of links, optional .menu-title headings and aria-current="page" on the current link.',
    usageExample:
      '<nav class="menu" aria-label="Workspace"><h2 class="menu-title">Workspace</h2><ul role="list"><li><a href="/overview" aria-current="page">Overview</a></li><li><a href="/activity">Activity</a></li></ul></nav>',
  },
  {
    name: 'meter',
    baseClass: '.meter',
    cssVars: {
      '--meter-track': 'var(--color-base-200)',
      '--meter-border': 'var(--rule-color, var(--color-base-content))',
      '--meter-optimum': 'var(--color-success)',
      '--meter-warning': 'var(--color-warning)',
      '--meter-error': 'var(--color-error)',
    },
    variants: [],
    modifiers: [],
    description:
      'Native meter for a bounded reading. The hatched fill follows the browser threshold state from low, high and optimum. Include a label and a visible value.',
    usageExample:
      '<label>Storage used · 40 GB of 100 GB <meter class="meter" min="0" max="100" low="65" high="90" optimum="0" value="40">40%</meter></label>',
  },
  {
    name: 'modal',
    baseClass: '.modal',
    cssVars: {
      '--modal-bg': 'var(--color-base-100)',
      '--modal-border': 'var(--rule-color, var(--color-base-content))',
      '--modal-backdrop':
        'color-mix(in srgb, var(--concrete-900) 50%, transparent)',
      '--modal-max-width': '32rem',
      '--modal-p': '24px',
      '--modal-shadow': 'var(--shadow-slab-lg)',
    },
    variants: ['.modal-error'],
    modifiers: ['.modal-sm', '.modal-md', '.modal-lg', '.modal-xl', '.modal-full'],
    description:
      'Native dialog. Structure: .modal-box > .modal-title + .modal-desc + .modal-actions. To dismiss on outside click, place a form with method="dialog" and class="modal-backdrop" before the .modal-box.',
    usageExample:
      `<button class="btn" type="button" commandfor="settings-dialog" command="show-modal">Open settings</button>
<dialog class="modal modal-md" id="settings-dialog" aria-labelledby="settings-title">
  <form method="dialog" class="modal-backdrop"><button tabindex="-1" aria-label="Close settings"></button></form>
  <div class="modal-box">
    <h2 class="modal-title" id="settings-title">Settings</h2>
    <p class="modal-desc">Changes apply to every node.</p>
    <form method="dialog" class="modal-actions"><button class="btn" autofocus>Close</button></form>
  </div>
</dialog>`,
  },
  {
    name: 'page-header',
    baseClass: '.page-header',
    cssVars: {
      '--page-header-gap': '1rem',
      '--page-header-rule': 'var(--rule-color, var(--color-base-content))',
    },
    variants: [],
    modifiers: [],
    description:
      'Wrapping title and actions layout. Use .page-header-content for a .page-header-title and optional breadcrumbs, and .page-header-actions for buttons or links.',
    usageExample:
      '<header class="page-header"><div class="page-header-content"><h1 class="page-header-title">Deployments</h1></div><div class="page-header-actions"><a class="btn" href="/deployments/history">Deployment history</a></div></header>',
  },
  {
    name: 'progress',
    baseClass: '.progress',
    cssVars: {
      '--progress-bg': 'var(--color-base-100)',
      '--progress-border': 'var(--rule-color, var(--color-base-content))',
      '--progress-fill-a': 'var(--color-primary-content)',
      '--progress-fill-b': 'var(--color-primary)',
    },
    variants: [
      '.progress-secondary',
      '.progress-success',
      '.progress-error',
      '.progress-warning',
      '.progress-info',
    ],
    modifiers: [],
    description: 'Progress bar using native <progress> element.',
    usageExample: '<progress class="progress" value="60" max="100"></progress>',
  },
  {
    name: 'radio',
    baseClass: '.radio',
    cssVars: {
      '--radio-size': '1.25rem',
      '--radio-border': 'var(--rule-color, var(--color-base-content))',
      '--radio-fill': 'var(--color-primary)',
    },
    variants: ['.radio-error', '.radio-success'],
    modifiers: [],
    description: 'Custom radio button input. aria-invalid="true" or :user-invalid gives it an error border; .radio-error only colors the checked fill.',
    usageExample: '<input type="radio" class="radio" name="choice" />',
  },
  {
    name: 'range',
    baseClass: '.range',
    cssVars: {
      '--range-border': 'var(--rule-color, var(--color-base-content))',
      '--range-track-bg': 'var(--color-base-200)',
      '--range-track-size': '0.625rem',
      '--range-thumb-bg': 'var(--color-primary)',
      '--range-thumb-size': '1.25rem',
    },
    variants: [],
    modifiers: [],
    description:
      'Full-width native range slider with a square thumb. Pair with a visible label and use min, max and step to control its values.',
    usageExample:
      '<label>Volume <input class="range" type="range" name="volume" min="0" max="100" step="5" value="60"></label>',
  },
  {
    name: 'rating',
    baseClass: '.rating',
    cssVars: {
      '--rating-size': '24px',
      '--rating-color': 'var(--rule-color, var(--color-base-content))',
      '--rating-fill': 'var(--color-primary)',
    },
    variants: [
      '.rating-primary',
      '.rating-secondary',
      '.rating-success',
      '.rating-error',
      '.rating-info',
      '.rating-warning',
    ],
    modifiers: ['.rating-xs', '.rating-sm', '.rating-lg', '.rating-xl'],
    description:
      'Square rating control. Use native radios with the same name, one accessible label per value, and the highest value first for the reversed visual layout.',
    usageExample:
      `<div class="rating rating-sm" role="radiogroup" aria-label="Quality">
  <input class="rating-item" type="radio" name="quality" value="3" aria-label="3 of 3">
  <input class="rating-item" type="radio" name="quality" value="2" aria-label="2 of 3">
  <input class="rating-item" type="radio" name="quality" value="1" aria-label="1 of 3">
</div>`,
  },
  {
    name: 'select',
    baseClass: '.select',
    cssVars: {
      '--select-bg': 'var(--color-base-100)',
      '--select-fg': 'var(--color-base-content)',
      '--select-border': 'var(--rule-color, var(--color-base-content))',
    },
    variants: ['.select-error'],
    modifiers: [],
    description: 'Styled native select with native keyboard behavior, disabled state, and an error border for aria-invalid or user-invalid fields.',
    usageExample: '<label for="frequency">Email frequency</label><select class="select" id="frequency" name="frequency" required><option value="">Choose a frequency</option><option value="weekly">Weekly</option></select>',
  },
  {
    name: 'skip-link',
    baseClass: '.skip-link',
    cssVars: {},
    variants: [],
    modifiers: [],
    description:
      'Keyboard-visible skip navigation link. Place it before site navigation and point it at the matching id on a main element with tabindex="-1".',
    usageExample:
      '<a class="skip-link" href="#main-content">Skip to main content</a><main id="main-content" tabindex="-1">Deployments</main>',
  },
  {
    name: 'skeleton',
    baseClass: '.skeleton',
    cssVars: {
      '--skeleton-base':
        'color-mix(in srgb, var(--color-base-content) 12%, var(--color-base-100))',
      '--skeleton-shine':
        'color-mix(in srgb, var(--color-base-content) 3%, var(--color-base-100))',
    },
    variants: [],
    modifiers: ['.skeleton-pulse'],
    description:
      'Skeleton loading placeholder. Shimmer animation. Use .skeleton-pulse for pulse variant.',
    usageExample: '<div class="skeleton h-4 w-48"></div>',
  },
  {
    name: 'stat',
    baseClass: '.stats',
    cssVars: {
      '--stats-border': 'var(--rule-color, var(--color-base-content))',
      '--stats-bg': 'var(--color-base-100)',
    },
    variants: ['.stats-vertical', '.stats-slab', '.stats-inv'],
    modifiers: [],
    description:
      'Statistics display. Structure: .stats > .stat > .stat-title + .stat-value + .stat-desc + .stat-figure. Value color variants: .stat-value-primary/secondary/success/error/info/warning.',
    usageExample:
      '<div class="stats"><div class="stat"><div class="stat-title">Revenue</div><div class="stat-value stat-value-primary">$12.4K</div></div></div>',
  },
  {
    name: 'steps',
    baseClass: '.steps',
    cssVars: {
      '--steps-marker-size': '2rem',
      '--steps-gap': '1rem',
      '--steps-rule': 'var(--rule-color, var(--color-base-content))',
    },
    variants: [],
    modifiers: ['.steps-vertical', '.step-complete'],
    description:
      'Progress through a named sequence. Use an ordered list with role="list", .step list items and .step-marker spans. Set aria-current="step" on the current item.',
    usageExample:
      '<ol class="steps" role="list" aria-label="Setup"><li class="step step-complete"><span class="step-marker" role="img" aria-label="Complete">&#10003;</span><span>Account</span></li><li class="step" aria-current="step"><span class="step-marker" aria-hidden="true">2</span><span>Review</span></li></ol>',
  },
  {
    name: 'table',
    baseClass: '.tbl',
    cssVars: {
      '--tbl-head-bg': 'unset (falls back to var(--concrete-900))',
      '--tbl-head-fg': 'unset (falls back to var(--color-primary))',
    },
    variants: [],
    modifiers: [],
    description: 'Styled table. Apply .tbl to <table> element. --tbl-head-bg and --tbl-head-fg are optional theme tokens for light headers: set them in a theme whose primary is too dark to read on black. Dark themes ignore them.',
    usageExample:
      '<table class="tbl"><thead><tr><th>Name</th><th>Value</th></tr></thead><tbody><tr><td>Item</td><td>42</td></tr></tbody></table>',
  },
  {
    name: 'table-toolbar',
    baseClass: '.table-toolbar',
    cssVars: {
      '--table-toolbar-gap': '0.75rem',
      '--table-toolbar-padding': '0.75rem 1rem 1rem',
      '--table-toolbar-rule': 'var(--rule-color, var(--color-base-content))',
    },
    variants: [],
    modifiers: [],
    description:
      'Wrapping layout for search and filters in .table-toolbar-controls and buttons in .table-toolbar-actions. The application handles filtering.',
    usageExample:
      '<form class="table-toolbar" role="search" aria-label="Deployment filters"><div class="table-toolbar-controls"><label class="form-field"><span class="form-label">Search projects</span><input class="input" type="search" name="query"></label></div><div class="table-toolbar-actions"><button class="btn" type="reset">Reset filters</button></div></form>',
  },
  {
    name: 'table-sort',
    baseClass: '.table-sort',
    cssVars: {},
    variants: [],
    modifiers: [],
    description:
      'Button for a sortable table header. Wrap the label in a span. After sorting, set aria-sort to ascending or descending on the current th and remove it from any previous sort column.',
    usageExample:
      '<th scope="col" aria-sort="ascending"><button class="table-sort" type="button"><span>Project</span></button></th>',
  },
  {
    name: 'tabs',
    baseClass: '.tabs',
    cssVars: {
      '--tab-bg': 'transparent',
      '--tab-fg': 'var(--color-base-content)',
      '--tab-border': 'transparent',
    },
    variants: ['.tabs-boxed'],
    modifiers: ['.tab-active'],
    description:
      'Use .tab on navigation links and aria-current="page" on the current link; .tab-active marks the current tab when aria-current or aria-selected is not available. Interactive tab panels require keyboard and selection behavior in the application.',
    usageExample:
      '<nav class="tabs" aria-label="System pages"><a class="tab" href="/system" aria-current="page">Overview</a><a class="tab" href="/system/network">Network</a></nav>',
  },
  {
    name: 'tag',
    baseClass: '.tag',
    cssVars: {
      '--tag-bg': 'var(--color-base-100)',
      '--tag-fg': 'var(--color-base-content)',
      '--tag-border': 'var(--rule-color, var(--color-base-content))',
    },
    variants: [
      '.tag-inv',
      '.tag-primary',
      '.tag-success',
      '.tag-warning',
      '.tag-error',
      '.tag-info',
      '.tag-secondary',
    ],
    modifiers: [],
    description: 'Inline tag/chip. .cap is a smaller monospace label variant.',
    usageExample: '<span class="tag tag-primary">v1.0.0</span>',
  },
  {
    name: 'timeline',
    baseClass: '.timeline',
    cssVars: {
      '--timeline-rule': 'var(--rule-color, var(--color-base-content))',
      '--timeline-marker': 'var(--color-primary)',
      '--timeline-marker-size': '1rem',
      '--timeline-gap': '1rem',
    },
    variants: [],
    modifiers: [],
    description:
      'Vertical list of events with square markers. Use an ordered list with role="list", optional .timeline-time timestamps and .timeline-title headings.',
    usageExample:
      '<ol class="timeline" role="list" aria-label="Deployment history"><li><time class="timeline-time" datetime="2026-03-10T09:00:00Z">09:00 UTC</time><strong class="timeline-title">Build started</strong></li><li><strong class="timeline-title">Checks passed</strong></li></ol>',
  },
  {
    name: 'toggle',
    baseClass: '.toggle',
    cssVars: {
      '--toggle-w': '2.75rem',
      '--toggle-h': '1.5rem',
      '--toggle-bg': 'transparent',
      '--toggle-border': 'var(--rule-color, var(--color-base-content))',
      '--toggle-thumb': 'var(--rule-color, var(--color-base-content))',
      '--toggle-active-bg': 'var(--color-primary)',
      '--toggle-active-thumb': 'var(--color-primary-content)',
    },
    variants: ['.toggle-error', '.toggle-success'],
    modifiers: [],
    description: 'Toggle switch using checkbox input. aria-invalid="true" or :user-invalid gives it an error border; .toggle-error only colors the on state.',
    usageExample: '<input type="checkbox" class="toggle" />',
  },
  {
    name: 'tooltip',
    baseClass: '.tooltip',
    cssVars: {
      '--tooltip-bg': 'var(--color-base-content)',
      '--tooltip-fg': 'var(--color-base-100)',
      '--tooltip-offset': '8px',
    },
    variants: [
      '.tooltip-primary',
      '.tooltip-secondary',
      '.tooltip-accent',
      '.tooltip-info',
      '.tooltip-success',
      '.tooltip-warning',
      '.tooltip-error',
    ],
    modifiers: ['.tooltip-top', '.tooltip-bottom', '.tooltip-left', '.tooltip-right', '.tooltip-open'],
    description:
      'CSS-only tooltip. Wrapper shows its data-tip text on hover and on keyboard focus inside. Plain text only; screen readers do not read it, so icon-only triggers need their own aria-label, and extra tip text belongs in a hidden element referenced by aria-describedby.',
    usageExample:
      '<span class="tooltip" data-tip="COPY"><button class="btn btn-square" aria-label="Copy">⧉</button></span>',
  },
  {
    name: 'toast',
    baseClass: '.toast',
    cssVars: {
      '--toast-gap': '0.75rem',
      '--toast-edge': '1rem',
      '--toast-min-width': '18rem',
    },
    variants: [],
    modifiers: ['.toast-start', '.toast-center', '.toast-end', '.toast-top', '.toast-middle', '.toast-bottom'],
    description:
      'Fixed corner stack of messages (usually .alert children), bottom end by default; new children fade in. CSS only positions and animates: the app adds a child to show a toast and removes it to dismiss. Put role="status" (or role="alert") on the container.',
    usageExample:
      '<div class="toast toast-top toast-end" role="status"><div class="alert alert-success">SAVED</div></div>',
  },
  {
    name: 'navbar',
    baseClass: '.navbar',
    cssVars: {
      '--navbar-bg': 'var(--color-base-100)',
      '--navbar-fg': 'var(--color-base-content)',
      '--navbar-border': 'var(--rule-color, var(--color-base-content))',
    },
    variants: ['.navbar-inv', '.navbar-primary'],
    modifiers: ['.navbar-start', '.navbar-center', '.navbar-end'],
    description: 'Top bar with start, center and end slots and a 3px bottom rule.',
    usageExample:
      '<nav class="navbar"><div class="navbar-start">NULL//CORE</div><div class="navbar-center">…</div><div class="navbar-end"><button class="btn btn-primary btn-sm">DEPLOY</button></div></nav>',
  },
  {
    name: 'pagination',
    baseClass: '.join',
    cssVars: {},
    variants: [],
    modifiers: ['.btn-active', '.btn-disabled'],
    description:
      'No class of its own (daisyUI pattern): a .join of .btn links. Mark the current page with .btn-active and aria-current="page"; use .btn-disabled with aria-disabled on links that cannot be followed.',
    usageExample:
      '<nav class="join" aria-label="Pagination"><a class="btn" href="?p=1">1</a><a class="btn btn-active" aria-current="page">2</a><a class="btn" href="?p=3">3</a></nav>',
  },
];

export const UTILITIES: Component[] = [
  {
    name: 'colors',
    baseClass: '.bg-{color}',
    cssVars: {},
    variants: ['.bg-{color}', '.text-{color}', '.border-{color}', '.ring-{color}', '.fill-{color}', '.stroke-{color}'],
    modifiers: [],
    description:
      'Plain-CSS color helpers for the prebuilt dist/null-kit.css (no hover:/md: variants). {color} is a semantic name: primary, secondary, accent, neutral, info, success, warning, error, their -content pairs, base-100/200/300, base-content, rule (borders). Raw palette classes (bg-acid, bg-concrete-*) also exist but ignore the theme: use semantic names in markup. With the Tailwind plugin, prefer the registered Tailwind utilities (bg-primary, hover:bg-primary, bg-primary/50).',
    usageExample: '<div class="bg-primary text-primary-content border-rule">ONLINE</div>',
  },
  {
    name: 'glitch',
    baseClass: '.glitch',
    cssVars: {},
    variants: ['.stroke-text', '.crt'],
    modifiers: ['.animate-blink', '.animate-marquee', '.animate-glitch1', '.animate-glitch2', '.animate-crt'],
    description:
      'Glitch text: .glitch needs a data-text attribute equal to the element text. .stroke-text draws hollow outline letters (acid in dark). .crt adds a sweeping scan line and scanline grid (parent needs position: relative). Animations stop under prefers-reduced-motion.',
    usageExample: '<h1 class="glitch" data-text="NULL//CORE">NULL//CORE</h1>',
  },
  {
    name: 'scanlines',
    baseClass: '.scanlines',
    cssVars: {},
    variants: ['.noise'],
    modifiers: [],
    description:
      '.scanlines adds a horizontal scanline overlay (::after); .noise adds a noise texture (::before). Both need position: relative on the element.',
    usageExample: '<section class="panel scanlines relative">…</section>',
  },
  {
    name: 'hatched',
    baseClass: '.hatched',
    cssVars: {},
    variants: [],
    modifiers: [],
    description: '45° diagonal line fill. Black lines in light theme, acid in dark.',
    usageExample: '<div class="hatched h-24"></div>',
  },
  {
    name: 'join',
    baseClass: '.join',
    cssVars: {},
    variants: ['.join-vertical'],
    modifiers: [],
    description: 'Groups adjacent buttons or inputs into one connected unit with shared borders.',
    usageExample:
      '<div class="join"><button class="btn">A</button><button class="btn">B</button><button class="btn">C</button></div>',
  },
  {
    name: 'glass',
    baseClass: '.glass',
    cssVars: {},
    variants: [],
    modifiers: [],
    description: 'Frosted backdrop-filter panel, mostly for overlays.',
    usageExample: '<div class="glass p-6">…</div>',
  },
  {
    name: 'radius',
    baseClass: '.rounded-box',
    cssVars: {},
    variants: ['.rounded-field', '.rounded-selector', '.rounded-none'],
    modifiers: [],
    description:
      'Semantic radius helpers, all 0 (null-kit has no rounded corners). Exist so daisyUI-style markup keeps working.',
    usageExample: '<div class="panel rounded-box">…</div>',
  },
];

export const TOKEN_GROUPS: TokenGroup[] = [
  {
    group: 'accents',
    tokens: [
      {
        name: '--acid',
        value: '#c6ff00',
        description: 'Primary CTA, focus rings, active states. Theme-invariant.',
      },
      {
        name: '--green',
        value: '#00ff88',
        description: 'Success states. Theme-invariant.',
      },
      {
        name: '--magenta',
        value: '#ff00a8',
        description:
          'Danger, destructive actions, secondary brand color. Theme-invariant.',
      },
      {
        name: '--cyan',
        value: '#00f0ff',
        description: 'Info, links, terminal glow effects. Theme-invariant.',
      },
      {
        name: '--amber',
        value: '#ffb800',
        description: 'Warning, caution states. Theme-invariant.',
      },
      {
        name: '--blood',
        value: '#ff2a00',
        description: 'Critical errors. Theme-invariant.',
      },
    ],
  },
  {
    group: 'concrete',
    tokens: [
      {
        name: '--concrete-0',
        value: '#f2f2ee',
        description: 'Lightest neutral. Off-white with slight warm tint.',
      },
      { name: '--concrete-50', value: '#e4e4de', description: 'Light neutral.' },
      {
        name: '--concrete-100',
        value: '#c9c9c1',
        description: 'Light-mid neutral.',
      },
      { name: '--concrete-200', value: '#a8a89f', description: 'Mid neutral.' },
      {
        name: '--concrete-300',
        value: '#76766c',
        description: 'Mid-dark neutral. Used for placeholder text.',
      },
      { name: '--concrete-400', value: '#4a4a42', description: 'Dark neutral.' },
      { name: '--concrete-500', value: '#2a2a26', description: 'Darker neutral.' },
      {
        name: '--concrete-600',
        value: '#1a1a18',
        description: 'Very dark neutral.',
      },
      { name: '--concrete-700', value: '#0e0e0d', description: 'Near black.' },
      {
        name: '--concrete-800',
        value: '#060605',
        description: 'Almost black. Dark theme base background.',
      },
      {
        name: '--concrete-900',
        value: '#000000',
        description: 'Pure black. Light theme text and borders.',
      },
    ],
  },
  {
    group: 'semantic',
    tokens: [
      {
        name: '--color-primary',
        value: 'var(--acid)',
        description:
          'Primary brand color: CTAs, active and hover highlights. Acid in light and dark; opt-in themes remap it.',
      },
      {
        name: '--color-primary-content',
        value: 'var(--concrete-900)',
        description: 'Text on primary color. Black.',
      },
      {
        name: '--color-secondary',
        value: 'var(--magenta)',
        description:
          'Second brand color: destructive actions. Magenta in light and dark; opt-in themes remap it.',
      },
      {
        name: '--color-secondary-content',
        value: 'var(--concrete-900)',
        description: 'Text on secondary color. Black in both themes.',
      },
      {
        name: '--color-accent',
        value: 'var(--cyan)',
        description:
          'Third accent color: links, info highlights. Cyan in light and dark; opt-in themes remap it.',
      },
      {
        name: '--color-accent-content',
        value: 'var(--concrete-900)',
        description: 'Text on accent color. Black.',
      },
      {
        name: '--color-neutral',
        value: 'var(--concrete-900) light / var(--concrete-0) dark',
        description: 'Inverted, high-contrast block background.',
      },
      {
        name: '--color-neutral-content',
        value: 'var(--concrete-0) light / var(--concrete-900) dark',
        description: 'Text on neutral color.',
      },
      {
        name: '--color-base-100',
        value: 'var(--concrete-0) light / var(--concrete-800) dark',
        description: 'Page/component background.',
      },
      {
        name: '--color-base-200',
        value: 'var(--concrete-50) light / var(--concrete-600) dark',
        description: 'Slightly elevated surface.',
      },
      {
        name: '--color-base-300',
        value: 'var(--concrete-100) light / var(--concrete-500) dark',
        description: 'Further elevated surface.',
      },
      {
        name: '--color-base-content',
        value: 'var(--concrete-900) light / var(--concrete-0) dark',
        description: 'Main text/content color. Inverts between themes.',
      },
      {
        name: '--color-info',
        value: 'var(--cyan)',
        description: 'Info state color. Muted in the ash theme.',
      },
      {
        name: '--color-success',
        value: 'var(--green)',
        description: 'Success state color. Muted in the ash theme.',
      },
      {
        name: '--color-warning',
        value: 'var(--amber)',
        description: 'Warning state color. Muted in the ash theme.',
      },
      {
        name: '--color-error',
        value: 'var(--blood)',
        description: 'Error state color. Muted in the ash theme.',
      },
      ...(['info', 'success', 'warning'] as const).map((s) => ({
        name: `--color-${s}-content`,
        value: 'var(--concrete-900)',
        description: `Text on ${s} color. Black.`,
      })),
      {
        name: '--color-error-content',
        value: 'var(--concrete-900)',
        description: 'Text on error color. Black.',
      },
      {
        name: '--rule-color',
        value: 'var(--concrete-900) light / var(--acid) dark',
        description:
          'Border/rule color. Black in light theme, acid (#c6ff00) in dark theme. Key theme differentiator.',
      },
      {
        name: '--focus-ring',
        value: 'var(--concrete-900) light / var(--acid) dark',
        description: 'Keyboard focus outline around interactive components.',
      },
    ],
  },
  {
    group: 'shadows',
    tokens: [
      {
        name: '--shadow-slab-sm',
        value: '4px 4px 0 0 (theme-color)',
        description:
          'Small slab shadow, also the resting shadow of .btn and .fab. Theme-aware: black in light, acid in dark; opt-in themes change the color, and ash also the size (2px, 4px, 8px).',
      },
      {
        name: '--shadow-slab',
        value: '8px 8px 0 0 (theme-color)',
        description: 'Standard slab shadow, also the hover shadow of .btn and .fab. Theme-aware.',
      },
      {
        name: '--shadow-slab-lg',
        value: '14px 14px 0 0 (theme-color)',
        description: 'Large slab shadow. Theme-aware.',
      },
      {
        name: '--shadow-slab-acid',
        value: '8px 8px 0 0 #c6ff00',
        description:
          'Acid-colored slab shadow. Always acid, theme-invariant.',
      },
      {
        name: '--shadow-slab-mag',
        value: '8px 8px 0 0 #ff00a8',
        description: 'Magenta slab shadow. Always magenta, theme-invariant.',
      },
      {
        name: '--shadow-slab-cyan',
        value: '8px 8px 0 0 #00f0ff',
        description: 'Cyan slab shadow. Always cyan, theme-invariant.',
      },
    ],
  },
  {
    group: 'fonts',
    tokens: [
      {
        name: '--font-display',
        value: 'Space Grotesk',
        description: 'Display/heading font family.',
      },
      {
        name: '--font-sans',
        value: 'Space Grotesk',
        description: 'Body sans-serif font family.',
      },
      {
        name: '--font-mono',
        value: 'JetBrains Mono',
        description:
          'Monospace font family. Used for code, caps, terminal elements.',
      },
    ],
  },
];

// Markup uses semantic Tailwind names only (daisyUI-style). Raw palette tokens (accents, concrete)
// get no `tailwind` name: they are for themes and component CSS, not for class attributes.
for (const group of TOKEN_GROUPS) {
  for (const token of group.tokens) {
    if (group.group === 'semantic') {
      token.tailwind = token.name === '--rule-color' ? 'rule' : token.name.replace('--color-', '');
    } else if (group.group === 'shadows' && /^--shadow-slab(-sm|-lg)?$/.test(token.name)) {
      token.tailwind = token.name.replace('--shadow-', '');
    }
  }
}

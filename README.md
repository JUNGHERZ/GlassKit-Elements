<h1 align="center">🧊 GlassKit Elements</h1>

<p align="center">
  <a href="https://www.npmjs.com/package/@jungherz-de/glasskit-elements"><img src="https://img.shields.io/npm/v/@jungherz-de/glasskit-elements?style=flat-square&color=f5a623&label=version" alt="Version"></a>
  <a href="#"><img src="https://img.shields.io/badge/vanilla_JS-no_dependencies-44cc11?style=flat-square" alt="Vanilla JS"></a>
  <a href="#"><img src="https://img.shields.io/badge/components-58-7ec8e3?style=flat-square" alt="58 Components"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square" alt="MIT License"></a>
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/changelog-v1.52.1-lightgrey?style=flat-square" alt="Changelog"></a>
  <a href="https://www.npmjs.com/package/@jungherz-de/glasskit-elements"><img src="https://img.shields.io/badge/npm-%40jungherz--de%2Fglasskit--elements-cb3837?style=flat-square&logo=npm" alt="npm"></a>
</p>

<p align="center">
  <strong>Drop-in Web Components for <a href="https://github.com/JUNGHERZ/GlassKit">GlassKit CSS</a></strong><br>
  58 vanilla JavaScript custom elements wrapping GlassKit's glassmorphism components.<br>
  Shadow DOM &middot; Native form participation &middot; Zero dependencies.
</p>

<p align="center">
  <a href="https://glasskit-elements.jungherz.com/">🌐 Live Demo</a> &nbsp;&middot;&nbsp;
  <a href="https://glasskit-elements.jungherz.com/docs.html">📖 Documentation</a> &nbsp;&middot;&nbsp;
  <a href="https://glasskit.jungherz.com/">🧊 GlassKit CSS</a> &nbsp;&middot;&nbsp;
  <a href="https://glasskit-web.jungherz.com/">🚀 GlassKit Web</a>
</p>

<p align="center">
  <a href="https://glasskit-elements.jungherz.com/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/JUNGHERZ/GlassKit-Elements/main/site/readme-dark.jpg">
      <img src="https://raw.githubusercontent.com/JUNGHERZ/GlassKit-Elements/main/site/readme-light.jpg" alt="Two example apps made of GlassKit Elements, a home on a tablet and a mailbox on a phone" width="860">
    </picture>
  </a>
</p>

---

## ✨ What is GlassKit Elements?

GlassKit Elements is a companion library to [GlassKit CSS](https://github.com/JUNGHERZ/GlassKit). It provides **58 Web Components** (incl. the iOS 26-style floating Tab-Bar + Accessory) that encapsulate the verbose HTML markup required by GlassKit into simple, declarative custom elements.

It is the **app layer** of the GlassKit family — three layers, one design language: [GlassKit](https://glasskit.jungherz.com) is the pure-CSS foundation, GlassKit Elements wraps it into web components for application UIs, and [GlassKit Web](https://glasskit-web.jungherz.com) is the official Astro template for complete websites on top of the same foundation.

```html
<!-- Before: 5 elements, 6 classes -->
<label class="glass-toggle">
  <input class="glass-toggle__input" type="checkbox">
  <span class="glass-toggle__track">
    <span class="glass-toggle__thumb"></span>
  </span>
  <span class="glass-toggle__label">Dark Mode</span>
</label>

<!-- After: 1 element, 0 classes -->
<glk-toggle label="Dark Mode" checked></glk-toggle>
```

---

## 🎯 Why GlassKit Elements?

| Feature | Details |
|---|---|
| 🔌 **Shadow DOM** | Style encapsulation via `adoptedStyleSheets` — no CSS leaking |
| 🧩 **58 Components** | Buttons, cards, toggles, modals, accordions, lists, popovers, tab bars (incl. floating + accessory), tooltips, menus, trees, breadcrumbs, tables, and more |
| 🪶 **Lightweight** | 703 KB minified / 143 KB gzipped (IIFE bundle, GlassKit's component rules included), no external dependencies |
| 📦 **Three bundle formats** | IIFE for `<script>`, minified IIFE for production, ESM for bundlers & tree-shaking |
| 🎛️ **Form Participation** | Input, toggle, checkbox, radio, select — all work natively with `<form>` via `ElementInternals`: value, reset and, since 1.20.0, validity; `<glk-button type="submit">` submits, and so does Enter in a field (since 1.45.0) |
| 🌗 **Theme Sync** | Automatic dark/light mode sync via `data-theme` on `<html>`, compact controls via `data-density`, opaque surfaces via `data-surface`, and by themselves for a reader who asked the system for less transparency (since 1.45.0) |
| 🌍 **Your language** | Dates and figures from `Intl` by the page's `lang`; the elements' own words once per language with `setWords()` (since 1.45.0) |
| 🎬 **Views that move** | `transition()` changes a view with motion in one line: a tapped row grows into what it opens and folds back into its place, a sidebar folds, an area rises, a theme blends (since 1.52.0) |
| 💧 **Fluid selection** | `droplet` on `<glk-tab-bar>` and `<glk-segmented>`: the chosen item rides a drop of glass that glides to the next one and can be dragged (since 1.27.0) |
| 🧭 **Navigation at every edge** | One `<glk-tab-bar>` as bottom bar, top bar, sidebar or icon rail, or docked at a side where the thumb rests on a phone held open (since 1.32.0); a rail that names its items, with a mark, the accessory and the account (since 1.33.0) |
| ↕️ **Drag and drop** | `sortable` lists and trees, by mouse, touch and keyboard, with breadcrumbs as drop targets (since 1.32.0) |
| 👆 **Swipe and long press** | A list row uncovers what a swipe does, archive or delete, as in mail apps (since 1.51.0); a finger that rests on it feels the row give way, and its menu grows out of it (since 1.52.0) |
| 📱 **Mobile-first** | Inherits GlassKit's mobile-optimized design with `safe-area-inset` support |

---

## 📥 Installation

### CDN (quickest)

```html
<!-- 1. GlassKit CSS -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@jungherz-de/glasskit@1.52/glasskit.min.css">

<!-- 2. GlassKit Elements -->
<script src="https://cdn.jsdelivr.net/npm/@jungherz-de/glasskit-elements/dist/glasskit-elements.min.js"></script>
```

### npm

```bash
npm install @jungherz-de/glasskit-elements @jungherz-de/glasskit
```

```js
import '@jungherz-de/glasskit/glasskit.css';
import '@jungherz-de/glasskit-elements';
```

### Selective Import

```js
// Only import what you need
import '@jungherz-de/glasskit-elements/components/glk-button.js';
import '@jungherz-de/glasskit-elements/components/glk-toggle.js';

// The base classes, for elements of your own (same module the components use)
import { GlkElement, GlkFormElement } from '@jungherz-de/glasskit-elements/base.js';

// The elements' own words in another language (since 1.45.0)
import { setWords } from '@jungherz-de/glasskit-elements/words.js';

// Views that move, and what a finger feels (since 1.52.0): no element comes with them
import { transition } from '@jungherz-de/glasskit-elements/transition.js';
import { setHaptics } from '@jungherz-de/glasskit-elements/haptics.js';
```

The per-component files leave `@jungherz-de/glasskit/glasskit-styles.js` as an external import, so the GlassKit stylesheet exists once — a bundler resolves it from `node_modules`; a build-free project adds it to its import map next to the elements entries. Do not mix the `<script>` bundle with `base.js`: the bundle carries its own copy of the classes, so `instanceof` would fail across the two. With the bundle, take the class from it — `GlassKitElements.GlkElement`, or `import { GlkElement } from '@jungherz-de/glasskit-elements'` for the ESM bundle.

---

## 🚀 Quick Start

```html
<!DOCTYPE html>
<html data-theme="dark">
<head>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@jungherz-de/glasskit@1.52/glasskit.min.css">
  <script src="https://cdn.jsdelivr.net/npm/@jungherz-de/glasskit-elements/dist/glasskit-elements.min.js"></script>
</head>
<body>
  <glk-button variant="primary">Click me</glk-button>
  <glk-toggle label="Notifications" checked></glk-toggle>
  <glk-card glow>Hello GlassKit!</glk-card>
</body>
</html>
```

### On the home screen

An application that people put on the home screen of a phone or a tablet takes these lines in its head:

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link rel="manifest" href="app.webmanifest">   <!-- with "display": "standalone" -->
```

The page then reaches from edge to edge. An app shell of `height: 100dvh` or `100%` fills the screen (GlassKit 1.52.1), and the bars, sheets, dialogs, toasts and menus keep clear of the status bar and the home indicator by themselves. The header is yours: `padding-top: calc(env(safe-area-inset-top) + 12px)` keeps it below the status bar and out of the blur that iOS 27 lays under it.

---

## 🧩 Components

### Navigation & Layout

| Component | Description | Key Attributes |
|---|---|---|
| `<glk-nav>` | Horizontal navigation bar | — |
| `<glk-pill>` | Circular icon button (46×46px, 40px in the compact density; `--gl-pill-size` since 1.42.0); part `button` (since 1.42.0) | `label`, `disabled` |
| `<glk-tab-bar>` | Tab bar navigation: at the bottom, at the top, as a sidebar or an icon rail — with its labels under the icons since 1.33.0 —, docked at a side; slots `leading` and `trailing` for a mark, the accessory and the account | `static`, `floating`, `droplet`, `orientation`, `rail` (or `rail="labels"`), `dock`, `placement`, `label` |
| `<glk-tab-item>` | Tab bar item; any icon in `slot="icon"`, a cancelable `glk-tab-select`, a link with `href`, `aria-current` on the open view; a dot without a count (since 1.38.0) | `label`, `active`, `badge`, `badge-label`, `badge-dot`, `href` |
| `<glk-tab-dock>` | Wrapper for floating tab bar + optional accessory, upright at a side with `orientation="vertical"`; as wide as the window, the bar centred and close to the edge over a safe area (since 1.44.2), on top of one that holds buttons (since 1.46.1) | `accessory-left`, `orientation`, `dock`, `static` |
| `<glk-tab-accessory>` | Standalone glass capsule (search, compose…), its label under it with `show-label` | `label`, `variant` (accent, success, error), `disabled`, `show-label` |
| `<glk-steps>` | Progress through a short flow; a state per step since 1.35.0 | `steps` (labels, or JSON with `state`), `current`, `label`, `done-label` |
| `<glk-date-strip>` | Scrolling row of day chips with tone dots; arrow keys, chosen chip centred | `start`, `days`, `value`, `today`, `marks`, `locale`, `label` |
| `<glk-breadcrumbs>` | The path through nested levels; folds the middle into a "…" menu, crumbs as drop targets — for a sorter of the page's own too, `dropTargetAt()` / `markDrop()` since 1.34.0 —, a cancelable `glk-navigate` | `label`, `collapse`, `drop-target`, `group`, `more-label` |
| `<glk-pager>` | The foot of a long list or table: "1–50 of 1,238" as a polite status, previous, page numbers with an ellipsis that keep their count while paging, next, a jump to a page and a menu of page sizes; cancelable `glk-page-change`; narrow, the range and the arrows only (since 1.44.0) | `page`, `page-size`, `total`, `total-approx`, `page-sizes`, `jump`, `numbers`, `label`, `locale`, `size`, `narrow-below`, `range-label`, `approx-label`, `jump-label`, `size-label`, `prev-label`, `next-label`, `page-label` |
| `<glk-breadcrumb>` | One level of the path | `href`, `value`, `current` |

### Content

| Component | Description | Key Attributes |
|---|---|---|
| `<glk-card>` | Glass-effect content card; since 1.42.0 the controls on it take the values of a dialog, and a card on glass deeper ones | `glow`, `fill`, `nested` (since 1.42.0: glass of another kind around it) |
| `<glk-badge>` | Inline status badge, or a filter chip with `interactive`; a 36px chip to choose with in a form with `size="md"`; `aria-label`, `aria-labelledby`, `aria-describedby` and `title` name and describe its button (since 1.44.5) | `variant` (primary, success, warning, error), `interactive`, `selected`, `action` (since 1.44.5: a plain button, no toggle), `size` (sm, md), `tone` (since 1.42.0: a colour of the page's own, or `--gl-badge-tone` from around it) |
| `<glk-avatar>` | Circular avatar; in a list row's leading box it takes the box's size, 40px with `leading-lg` (since 1.37.0) | `size` (sm, lg), `src` |
| `<glk-title>` | Styled heading | — |
| `<glk-divider>` | Horizontal divider | — |
| `<glk-status>` | Status notice; the message as content with markup since 1.35.0, without the paragraph margins since 1.36.0; tones, a small one-line size and slot `action` (since 1.43.0) | `message`, `tone`, `size` (since 1.43.0) |
| `<glk-empty>` | Empty state: icon, title, text, one action | `title`, `text` |
| `<glk-code>` | A code block: text to read and copy in the fixed-width font, with a caption and a copy button; scrolls sideways or wraps, scrolls down above a height and is a tab stop then; one value on a row; the page's own highlighted `<pre>` (since 1.44.0) | `caption`, `copy`, `copy-label`, `copied-label`, `wrap`, `max-height`, `inline`, `language` |
| `<glk-distribution>` | A bar split into parts in proportion to their counts, named from its data; the first three in GlassKit's categorical palette by their place, never their rank; `variant="list"` for the detail rows; parts and rows as buttons with `interactive` (since 1.44.0) | `parts`, `label`, `colored`, `max-parts`, `other-label`, `variant`, `interactive`, `part-label`, `size`, `locale` |
| `<glk-meter>` | One share against its whole, `role="meter"`: a fill in a track tinted in its tone (since 1.44.0) | `value`, `min`, `max`, `label`, `value-text`, `tone`, `size`, `locale` |
| `<glk-columns>` | A small column per period, the current one in colour, named from its data; a scale with `axis`; columns as buttons with `interactive` (since 1.44.0) | `values`, `current`, `period-labels`, `max`, `axis`, `interactive`, `label`, `current-label`, `column-label`, `locale` |

### Buttons

| Component | Description | Key Attributes |
|---|---|---|
| `<glk-theme-toggle>` | Round button for light, dark and auto: the moon, the sun and the sun with an A; auto follows the system, the choice is kept and every toggle of the page shows it (since 1.41.0) | `mode`, `label`, `light-label`, `dark-label`, `auto-label`, `storage-key`, `disabled` |
| `<glk-button>` | Glass-styled button; `type="submit"` / `"reset"` act on its form, `focus()` reaches it (since 1.33.2); `aria-label`, `aria-labelledby` and `aria-describedby` name and describe its native button (since 1.36.0); `busy` turns a ring while its request runs, keeps the focus and takes no second press (since 1.47.0) | `variant` (primary, secondary, tertiary; danger, for what deletes, since 1.50.0), `size` (sm, md, lg, auto; `sm auto` since 1.31.0; `icon` and `sm icon`, square, since 1.42.0), `disabled`, `busy` (since 1.47.0), `type` (button, submit, reset) |

### Form Elements

All form components support `name`, `value`, `disabled` and participate in native `<form>` submission via `ElementInternals` — except `<glk-image-picker>` and `<glk-file-picker>` (since 1.43.0), which hand their result to `glk-change` instead: a data URL or a file is no form value. Since 1.20.0 they also report their validity to the form (`required`, `pattern`, `min`, `type="email"` … stop a submit with the browser's own message), their `label` names the field for screen readers, and a click on it, `element.focus()` or a `<label for>` lands in the field. Since 1.22.3 a `<fieldset disabled>` around them disables them, as it does native controls. Since 1.36.0 the browser's `input` reaches `<glk-input>`, `<glk-textarea>`, `<glk-search>` and `<glk-range>` once per key or step; before, each sent one of its own on top, and a listener got every key twice.

Since 1.45.0 Enter in `<glk-input>`, `<glk-search>`, `<glk-checkbox>`, `<glk-radio>` and `<glk-toggle>` sends the form, as it does from a native field: it clicks the first submit button, a `<glk-button type="submit">` or a native one, and without a button a form with a single line of text is sent. `preventDefault()` on the `keydown` keeps a field that uses Enter for something else from sending; a `keydown` listener that called `requestSubmit()` can go.

Since 1.49.0 `<glk-toggle>`, `<glk-checkbox>`, `<glk-radio>`, `<glk-select>`, `<glk-range>` and `<glk-segmented>` take `busy` while the page saves what they were set to, as `<glk-button>` does: a small ring turns in the part that shows the value, a press or a key changes nothing, there is no `glk-change`, and the control keeps the focus, which the browser takes from a `disabled` one for good.

| Component | Description | Key Attributes |
|---|---|---|
| `<glk-input>` | Text input with label & hint; slots `prefix` / `suffix` for an icon, unit or button in the field, `label-end` for a link such as "Forgot password?" in the label row; `reveal`, `copy`, `mask="last4"` and `locked` for a secret (since 1.43.0) | `label`, `type`, `placeholder`, `hint`, `error`, `required`, `readonly`, `min`, `max`, `step`, `maxlength`, `pattern`, `autocomplete`, `inputmode`, `label-hidden` (since 1.36.0; `aria-label` / `aria-labelledby` name the field), `counter` (since 1.37.0), `reveal`, `copy`, `mask`, `locked` (since 1.43.0) |
| `<glk-textarea>` | Multi-line text input; slot `label-end`; `glk-change` once a value is done (since 1.35.0); a character counter (since 1.37.0); slot `actions` inside the field, a send button, also a menu or a tooltip around one (since 1.45.0), and a `hint` below it (since 1.42.0); slot `reference` above the text, the message being replied to (since 1.43.0) | `label`, `rows`, `placeholder`, `required`, `readonly`, `label-hidden` (since 1.36.0), `minlength`, `maxlength`, `autocomplete`, `inputmode`, `counter` (since 1.37.0) |
| `<glk-select>` | Dropdown select; slot `label-end`; a placeholder while nothing is chosen (since 1.37.0) | `label`, `required`, `label-hidden` (since 1.36.0), `placeholder` (since 1.37.0), `busy` (since 1.49.0) (children: `<option>`) |
| `<glk-search>` | Search input with icon | `placeholder`, `label` (accessible name) |
| `<glk-toggle>` | Switch toggle (`role="switch"` on its native checkbox) | `label`, `checked`, `disabled`, `required`, `label-hidden`, `label-position` (since 1.33.1; `aria-label` / `aria-labelledby` name the switch), `full` (since 1.39.0: with `label-position="start"` the switch at the row's end, as on iOS), `busy` (since 1.49.0) |
| `<glk-checkbox>` | Checkbox; mixed, inherited, denied and on a picture (since 1.43.0) | `label`, `checked`, `disabled`, `required`, `label-hidden`, `label-position` (since 1.33.1), `full` (since 1.39.0), `indeterminate`, `inherited`, `state`, `on-media` (since 1.43.0), `busy` (since 1.49.0) |
| `<glk-radio>` | Radio button; on a picture (since 1.43.0) | `label`, `name`, `value`, `checked`, `required` (per group), `label-hidden`, `label-position` (since 1.33.1), `full` (since 1.39.0), `on-media` (since 1.43.0), `busy` (rests its group; since 1.49.0) |
| `<glk-range>` | Range slider; `glk-change` once a value is set (since 1.36.0); its value with a unit of its own, or as the property `format` writes it, said by screen readers too (since 1.45.0) | `label`, `min`, `max`, `value`, `step`, `unit` (since 1.45.0; `%` unless set), `busy` (since 1.49.0) |
| `<glk-segmented>` | Small exclusive choice as one control, icons per option in `slot="icon-<value>"`, a count per option (`badge`, its own colour with `badgeTone`); form-associated; `icon-style="color"` keeps coloured logos (since 1.35.0); `overflow="menu"` folds what does not fit into a last option, a row that scrolls fades where more wait, `inherited` (since 1.43.0) | `options` (JSON), `value`, `full`, `overflow` (scroll, wrap), `droplet`, `icon-only`, `label`, `name`, `tooltip-placement` (since 1.39.0: tooltips per option, a `hint` as their second line), `size` (sm, about 32px, since 1.42.0), `more-label`, `more-badge`, `inherited` (since 1.43.0), `busy` (since 1.49.0) |
| `<glk-calendar>` | One month with a day to pick; keyboard navigation, `Intl` names; form-associated; a span of days with preset chips (since 1.43.0) | `month`, `value`, `today`, `min`, `max`, `marks`, `locale`, `week-start`, `label`, `name`, `range`, `presets`, `preset-labels` (since 1.43.0) |
| `<glk-image-picker>` | One image with preview, resized on the client, EXIF rotation applied; not form-associated; takes a dropped file and checks its kind (since 1.43.0) | `src`, `label`, `hint`, `round`, `max`, `type`, `quality`, `accept` |
| `<glk-file-picker>` | A place to drop a file or to choose one, checked against `accept`; states for a wrong file, one being read and one taken; not form-associated (since 1.43.0); the size in the page's language (since 1.44.2); several files with `multiple`, and a word for those it does not take (since 1.47.0) | `label`, `hint`, `accept`, `multiple`, `state`, `message`, `progress`, `choose-label`, `retry-label`, `files-label`, `skipped-label` (since 1.47.0), `disabled`, `locale` |
| `<glk-chip-field>` | Chosen values as chips in a field, with suggestions while typing, an ARIA 1.2 combobox: links to records, toned pills of a choice, tags; "+n" for what does not fit; form-associated, one entry per value (since 1.44.0) | `label`, `name`, `value`, `options`, `kind` (link, choice, tag), `multiple`, `free`, `fold`, `max-rows`, `filter`, `loading`, `placeholder`, `hint`, `error`, `required`, `readonly` |

### Feedback & Notifications

| Component | Description | Key Attributes |
|---|---|---|
| `<glk-progress>` | Progress bar (`role="progressbar"` since 1.33.2); warning and neutral tones, a tinted track (since 1.43.0) | `value`, `max`, `value-text` (since 1.33.2), `label`, `variant` (success, error), `size` (sm, lg), `tinted` (since 1.43.0) |
| `<glk-modal>` | Modal dialog — a native `<dialog>`: page behind inert and still, focus in and back; `glk-closed` once it has faded out; `variant="media"`, the whole window for a picture, with slots `meta` and `head-actions` (since 1.43.0) | `open`, `title`, `variant`, `close-label` (since 1.43.0) |
| `<glk-toast>` | Notification that hides itself, or an offer with one action and an ×; in the top layer, above an open sheet or modal (since 1.39.0), and since 1.50.0 in the dialog that is on top, where its action works and a screen reader hears it; at the bottom with `placement`, `glk-closed` once it has faded out (since 1.52.0) | `message`, `variant` (success, error, warning), `placement` (bottom), `duration`, `action-label`, `action-value`, `dismissible` |
| `<glk-popover>` | Anchored dropdown / menu, in the top layer since 1.32.0: flipped and shifted at the viewport's edges; Escape marked handled, so a sheet around stays open (since 1.35.0); the trigger never wider than its place, part `anchor` (since 1.42.0); `glk-closed` once it has faded out (since 1.52.0) | `open`, `placement` (top, bottom, start, end) |
| `<glk-tooltip>` | A short name or hint on hover, focus and a long press; the pointer may rest on it | `for`, `placement`, `show-delay`, `as-label` |
| `<glk-menu>` | A menu button: menu roles, arrows, typeahead, Escape back to the button — and wherever the focus is (since 1.36.0); `glk-select`; columns, the arrow keys following them (since 1.42.0); a context menu at a point with `showAt()`, `source` and `glk-closed` (since 1.52.0) | `open`, `placement`, `columns` |
| `<glk-menu-item>` | An action in a menu, checkable, destructive or disabled; `<glk-menu-separator>` and `<glk-menu-group>` part them | `value`, `type` (checkbox, radio), `checked`, `disabled`, `variant` (danger), `tile` (since 1.42.0: the icon on a tinted tile) |
| `<glk-sheet>` | Bottom sheet, the mobile sibling of the modal — a native `<dialog>` in the top layer since 1.30.0; `glk-closed` once it has slid out; since 1.35.0 a side panel (`placement`), modeless, a head with eyebrow, leading, trailing and a close button; since 1.36.0 a `subtitle` below the title, and a popover or menu in a modeless sheet closes first on Escape | `open`, `inline`, `title`, `label`, `dismissible`, `placement`, `modeless`, `initial-focus` (since 1.39.0), `contained` (since 1.42.0: inside a pane) |

### Containers

| Component | Description | Key Attributes |
|---|---|---|
| `<glk-accordion>` | Accordion container | — |
| `<glk-accordion-item>` | Collapsible section; `slot="summary"` beside the title (since 1.39.0) | `title`, `open` |
| `<glk-list>` | iOS-style grouped list, or glass tiles side by side (`grid`, since 1.34.0); `sortable` by mouse, touch and keyboard, in a shadow root too; a header that folds and counts, and empty or folded lists that take items (since 1.42.0); `cards`, `stack-below`, `drop="list"` (since 1.43.0) | `flush`, `bare`, `pill` (since 1.50.0: one shape for the lists of a grouped navigation), `grid`, `sortable`, `group`, `handle`, `collapsible`, `collapsed`, `count`, `cards`, `stack-below`, `drop`, `drop-label` (since 1.43.0), `mouse`, `actions` (since 1.51.0: for all its rows that can be swiped) |
| `<glk-list-item>` | List row (icon + title + subtitle + trailing); an `interactive` row is a button for the keyboard; `menu` names the `<glk-menu>` it opens on a right click and under a resting finger (since 1.52.0); `selected` for the entry beside its detail; slots `title-trailing` and `extra` (since 1.35.0); parts `leading` and `trailing` (since 1.36.0); slots `start` and `end` for what a swipe uncovers (since 1.51.0) | `title`, `subtitle`, `interactive`, `selected`, `center`, `container`, `no-drag`, `handle`, `mouse`, `actions` (since 1.51.0) |
| `<glk-swipe>` | A row that uncovers an action when it is swiped, as in mail and task lists; around any row, while a `<glk-list-item>` takes the actions itself (since 1.51.0) | `mouse`, `actions`, `menu` (since 1.52.0), `disabled` |
| `<glk-swipe-action>` | What a swipe uncovers at one edge of a row: an icon, a word and a tone; `stays` lets the row spring back | `slot`, `value`, `label`, `tone`, `stays`, `disabled` |
| `<glk-tree>` | Levels that open and close, the WAI-ARIA tree view; children that load on opening, with an error state and a retry; `sortable` | `label`, `selection`, `sortable`, `group` |
| `<glk-tree-item>` | One level of a tree, with its children nested | `label`, `value`, `expanded`, `selected`, `disabled`, `has-children` |
| `<glk-table>` | Around a native `<table>`: sortable headers, a sticky header, row actions, an empty state, cards below a width; a fixed first column and rows to choose (since 1.42.0); several sort keys, an action beside a header, `sticky-footer` (since 1.43.0); the row whose detail is open (`current`, since 1.47.0) | `sort`, `direction`, `sticky-header`, `list-below`, `sticky-first`, `selectable`, `select-label`, `select-all-label`, `sticky-footer`, `rank-label` (since 1.43.0), `current` (since 1.47.0) |
| `<glk-month>` | A month of records by day: a few items per day, "+2" opening the rest, today marked, the neighbouring months dimmed; a week, a list below a width of its own; the keyboard of a grid (since 1.44.0) | `month`, `view`, `today`, `items`, `max-items`, `locale`, `week-start`, `labels`, `list-below`, `switch-hidden` |
| `<glk-split>` | A surface for wide tools: a rail, the work area and the details on three panes of glass, which give way by the element's own width — the rail into a button with a popover, the details into a modeless sheet at the end or from below; the content moves, not a copy (since 1.44.0) | `rail-below`, `aside-below`, `aside-bottom-below`, `aside-narrow-below`, `cap`, `rail-label`, `aside-label`, `close-label`, `aside-open` |

---

## 🎬 Views that move

A view that is swapped hard leaves one searching. `transition()` changes it with motion, in one line and whatever draws the page (since 1.52.0). **In an application, let every change of view go through it.**

```js
import { transition } from '@jungherz-de/glasskit-elements/transition.js';   // with the <script> bundle: GlassKitElements.transition

// Another area: its content rises a little, the bar stands still.
transition('rise', () => showArea(name), { area });

// A tapped row grows into what it opens, and folds back into its place.
transition('open', () => showMail(id), { area, card: row, then: () => area });
transition('close', () => showList(), { area, card: area, then: () => rowOf(id) });

// The sidebar folds to its icons, a pane comes or goes: the rest moves up.
transition('resize', () => { bar.rail = 'labels'; }, { parts: [bar, main, aside] });

// Another light, for the page as a whole. <glk-theme-toggle> does it by itself.
transition('fade', () => { document.documentElement.dataset.theme = 'dark'; });
```

`forward` and `back` go sideways, `area` takes several at once, and what carries the same `data-glk-part` in both views, an avatar or a title, travels along. It stands on the browser's View Transitions and takes care of what goes wrong with the plain call: the rest of the page takes clicks meanwhile, whoever is faster than the motion gets the next view at once, and the glass stays glass, for what moves takes the ground of the page along. Without View Transitions, and with less motion asked for, the page changes at once; so nothing on it may wait for a motion.

**[Try every motion in the docs →](https://glasskit-elements.jungherz.com/docs.html#motion)**

### With Hybrids

The elements run beside any framework and without one. For an application of its own we recommend [Hybrids](https://hybrids.js.org): small, drawn from state, no build step, with hooks for View Transitions that these motions fit. With its router the way in and the way back come for one class, `glass-view` on the box that changes. For rows that grow and sidebars that fold, `prepare()` is the first half of `transition()` for a framework that starts the transition itself; the [docs](https://glasskit-elements.jungherz.com/docs.html#hybrids) and [`SKILL.md`](SKILL.md) have the twenty lines that connect the two, and a whole application to start from.

---

## 🌍 Your language

Dates and figures follow the page's language by themselves, by the `lang` around an element. The words the elements write — "Close", "1–50 of 1,238", "Previous month", "Show password" — are English until you set them, once per language and for every element (since 1.45.0):

```js
import { setWords } from '@jungherz-de/glasskit-elements';   // with the <script> bundle: GlassKitElements.setWords

setWords('de', {
  close: 'Schließen',
  pager: { range: '{from}–{to} von {total}', prev: 'Vorige Seite', next: 'Nächste Seite' },
});
```

The attribute on an element (`close-label`, `range-label` …) still wins, and a word nobody set stays English. Words for `de` serve `de-AT` too. Elements that are on the page follow at once, also when `<html lang>` changes; each call adds to the words set before. To have them in the first rendering, take `setWords` from `@jungherz-de/glasskit-elements/words.js`, which defines no element, and call it before the elements are imported. All words with their English texts are in the [docs](https://glasskit-elements.jungherz.com/docs.html#words), a complete German list in the [German docs](https://glasskit-elements.jungherz.com/de/docs.html#words).

---

## 🌗 Theming

Set `data-theme` on the `<html>` element — all components sync automatically:

```html
<html data-theme="dark">  <!-- or "light" -->
```

```js
// Toggle theme
const html = document.documentElement;
const current = html.getAttribute('data-theme');
html.setAttribute('data-theme', current === 'dark' ? 'light' : 'dark');
```

**Light, dark and auto (since 1.41.0).** `<glk-theme-toggle>` does the switching: a round button, GlassKit's `.glass-theme-toggle`, with the moon, the sun and, for auto, the sun with an A. Auto follows the system's colour scheme, also while the page is open. The choice goes on `<html>` as `data-theme-mode`, next to `data-theme`, so every toggle of the page shows the same state, and it is kept in `localStorage` under `storage-key` (`glk-theme`). Each press moves on from auto to the theme the system does not show, then to the other one, and back to auto.

```html
<glk-theme-toggle></glk-theme-toggle>
```

The element loads after the page has started to draw, so a script in `<head>` sets the stored choice before that, and the page does not show the other theme first:

```html
<head>
  <script>
    // The stored choice, set before the page is drawn
    try {
      const mode = localStorage.getItem('glk-theme');
      if (['light', 'dark', 'auto'].includes(mode)) {
        document.documentElement.dataset.themeMode = mode;
        document.documentElement.dataset.theme = mode === 'auto' ? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark') : mode;
      }
    } catch {}
  </script>
  …
</head>
```

### Density

Admin screens, desktop layouts and narrow forms want denser controls. Set `data-density="compact"` on `<html>`, next to `data-theme`:

```html
<html data-theme="dark" data-density="compact">
```

Fields and buttons become 40px high instead of 52 and 56, toggles, checkboxes and radios smaller, list rows and modal actions denser; since GlassKit 1.42.0 also `<glk-pill>` and `<glk-theme-toggle>`, 40px instead of 46, and `<glk-segmented>`, a row of about 32px as with `size="sm"`. `removeAttribute('data-density')` switches back at runtime. Without the attribute nothing changes.

> **Requires GlassKit CSS >= 1.21.0.** The sizes are GlassKit's density tokens, so they reach every shadow root by inheritance, like the brand colors below — and so do your own: `[data-density='compact'] { --gl-btn-height: 36px; }`. With `data-glk-defaults="off"` the preset comes from `glasskit.css` on the page, like every other token. The global observer mirrors `data-density` onto each element's theme wrapper as well, so a rule keyed on the attribute matches inside the shadow root too.

### Droplet: a fluid selection

Since 1.27.0 one attribute makes the selection of a tab bar or a segmented control fluid, as in iOS 26:

```html
<glk-tab-dock>
  <glk-tab-bar floating droplet>
    <glk-tab-item label="Home" active>…</glk-tab-item>
    <glk-tab-item label="Search">…</glk-tab-item>
  </glk-tab-bar>
</glk-tab-dock>

<glk-segmented droplet overflow="scroll" value="general" options='[…]'></glk-segmented>
```

The chosen item sits on a drop of glass that floats a little above the row. A tap sends it to the new item like water on a pane: the leading edge goes first, the trailing one follows, it runs flatter on the way and settles with a small wobble, and what it passes grows or lights up as under a lens. A finger can drag it along the row; let go, and the item below it is chosen exactly as by a tap — `glk-tab-change` and `glk-change` fire, the form value follows, disabled options are skipped. With `overflow="scroll"` a swipe still scrolls the row: only the drop itself is dragged, and the row scrolls along at its edges. `droplet` is also a property and may be switched at runtime.

**Already using the elements?** Add `droplet` to your tab bars and segmented controls — it is the upgrade of this release and needs nothing else. It is GlassKit's `--droplet` and its module `glasskit-droplet.js`, which the bundles and the per-component files carry, so an import map needs no new entry.

> **Requires GlassKit CSS >= 1.27.0.** The tokens for a capsule behind the active tab (`--gl-tab-bar-active-bg`, `--gl-tab-bar-active-shadow`, `--gl-tab-bar-spotlight-opacity`, `--gl-tab-bar-active-glow`) reach `<glk-tab-item>` by inheritance; the drop takes the same surface. Since 1.27.0 the items of `<glk-tab-bar floating>` also take the floating look — spotlight and pill instead of the fixed bar's dot.

### Icons of any kind, and a tab that keeps the current one

Since 1.28.0 a tab item and each segmented option take icons that are not inline SVG — Material Icons, an `<img>`, an element of your own — and they follow every state, the drop's lens and the drag:

```html
<glk-tab-item label="Home" active>
  <span slot="icon" class="material-icons" aria-hidden="true">home</span>
</glk-tab-item>

<glk-segmented droplet icon-only label="Theme" value="dark"
  options='[{"value":"light","label":"Light"},{"value":"dark","label":"Dark"},{"value":"auto","label":"Auto"}]'>
  <svg slot="icon-light" viewBox="0 0 24 24">…</svg>
  <span slot="icon-dark" class="material-icons">dark_mode</span>
  <svg slot="icon-auto" viewBox="0 0 24 24">…</svg>
</glk-segmented>
```

`glk-tab-select` is cancelable and comes before `active` changes: `event.preventDefault()` keeps the current tab — for an item that opens a drawer or a link — and the bar, its drop and `glk-tab-change` stay put. `droplet` and `floating` are properties of `<glk-tab-bar>` as well. The action buttons of `<glk-modal>` follow attribute changes of their originals, so a confirm button that starts `disabled` unlocks when the page or a framework enables it.

Since 1.29.0 a segmented option also takes a count, `badge`, shown as a pill after its label or at the icon's corner, with `badgeLabel` for the words a screen reader says — `"Tickets, 1 open"`. Since 1.31.0 `badgeTone` (`primary`, `success`, `warning`, `error`) colours the count alone, without the dot a `tone` adds. New options fill the buttons in place, so a live count keeps the focus and the drop, since 1.47.0 also with an option more or less:

```html
<glk-segmented droplet overflow="scroll" label="Customer" value="invoices"
  options='[{"value":"invoices","label":"Invoices","badge":2},{"value":"tickets","label":"Tickets","tone":"warning","badge":1,"badgeLabel":"1 open"}]'></glk-segmented>
```

> **Requires GlassKit CSS >= 1.28.0** (1.29.0 for the counts, 1.31.0 for `badgeTone`). The icon colours come from GlassKit's icon boxes; its new tokens reach the elements by inheritance: `--gl-tab-bar-color`, `--gl-tab-bar-hover-color`, `--gl-tab-bar-label-size`, `--gl-tab-bar-z-index` for the tab bar, `--gl-segmented-active-bg`, `-shadow` and `-color` for the chosen option and its drop. `--gl-tab-bar-ground` puts a ground of your own under the bar's glass; unset there is none (GlassKit 1.46.0).

### One navigation, every edge

Since 1.32.0 one `<glk-tab-bar>` serves every layout: the same items as a bottom bar on phones, a top bar on the desktop, a sidebar that collapses to an icon rail, or a column docked at a side — where the thumb rests when a phone is held open, or a foldable has moved its own controls to a side. The page switches by setting attributes, without rendering the items again:

```html
<glk-tab-bar orientation="vertical" droplet label="Main">            <!-- a sidebar in the page's grid -->
  <glk-tab-item label="Dashboard" href="/dashboard" active>…</glk-tab-item>
  <glk-tab-item label="Customers" href="/customers" badge="3" badge-label="3 new">…</glk-tab-item>
</glk-tab-bar>

<glk-tab-bar orientation="vertical" dock="end" rail droplet label="Main">…</glk-tab-bar>   <!-- fixed to the end edge, icons alone -->
<glk-tab-bar placement="top" droplet label="Main">…</glk-tab-bar>                         <!-- for a sticky header -->

<glk-tab-dock orientation="vertical" dock="start">                    <!-- the floating bar upright -->
  <glk-tab-bar floating droplet orientation="vertical" label="Main">…</glk-tab-bar>
  <glk-tab-accessory variant="accent" label="Compose">…</glk-tab-accessory>
</glk-tab-dock>
```

In a rail the labels are hidden from view, stay the items' names, and show as tooltips beside the rail on hover, focus and a long press. The drop runs along y in a column, and its timing is GlassKit's `--gl-droplet-*` tokens — for a product whose motion stays within 240ms ease-out, GlassKit's README has the recipe, `--gl-droplet-lift-duration: 0ms` included, without which the lift's shadow fades until about 600ms. The open view carries `aria-current="page"`, `label` names each navigation, `badge-label` words a count ("Customers, 3 new"), and `href` makes an item a link.

**A rail that names its items (since 1.33.0).** `rail="labels"` keeps each label under its icon, `slot="leading"` takes a mark and the accessory above the items, `slot="trailing"` the account at the foot, and with `floating` and `dock` the rail is a full-height pane of its own glass, 16px from the edges:

```html
<glk-tab-bar floating orientation="vertical" rail="labels" dock="start" droplet label="Main"
             style="--gl-tab-bar-rail-width: 96px; --gl-tab-bar-label-size: 12px">
  <img slot="leading" src="/mark.svg" alt="" width="40" height="40">
  <glk-tab-accessory slot="leading" variant="accent" label="Assistant" show-label>…</glk-tab-accessory>
  <glk-tab-item label="App" active>…</glk-tab-item>
  <glk-tab-item label="Report">…</glk-tab-item>
  <glk-button slot="trailing" variant="tertiary" size="sm auto" aria-label="Account">MK</glk-button>
</glk-tab-bar>
```

`<glk-tab-accessory show-label>` names itself under the capsule. GlassKit 1.33.0's `--gl-tab-bar-icon-size`, `--gl-tab-bar-item-radius` and `--gl-tab-bar-active-weight` size the icons, round the items and the drop, and set the active label's weight, and a bar that switches its layout no longer glides into it.

> **Requires GlassKit CSS >= 1.32.0** — the sidebar, rail, top and side-dock layouts, the drop's y axis and its timing tokens; **1.33.0** for a rail with labels, its leading and trailing places, the floating rail at an edge and the items' tokens.

### Tooltips, menus, trees, breadcrumbs, tables

Since 1.32.0, ten elements for the screens behind an app — a back office, an editor, a settings area:

```html
<glk-breadcrumbs>
  <glk-breadcrumb href="/app">My app</glk-breadcrumb>
  <glk-breadcrumb href="/app/menu">Main menu</glk-breadcrumb>
  <glk-breadcrumb current>Services</glk-breadcrumb>
</glk-breadcrumbs>

<glk-tree label="App structure" sortable>
  <glk-tree-item label="Main menu" expanded>
    <glk-tree-item label="Services" selected></glk-tree-item>
    <glk-tree-item label="Pricing" has-children></glk-tree-item>
  </glk-tree-item>
</glk-tree>

<glk-table sort="date" direction="descending" sticky-header list-below="640px">
  <table>…<td class="glass-table__actions">
    <glk-menu placement="end">
      <glk-button slot="trigger" variant="tertiary" size="sm auto">Actions</glk-button>
      <glk-menu-item value="send">Send again</glk-menu-item>
      <glk-menu-item value="cancel" variant="danger">Cancel invoice</glk-menu-item>
    </glk-menu>
  </td>…</table>
</glk-table>

<glk-tooltip as-label>
  <glk-pill slot="trigger"><svg viewBox="0 0 24 24">…</svg></glk-pill>
  Archive
</glk-tooltip>
```

- `<glk-tooltip>` names or describes a control, on hover, keyboard focus and a long press; `<glk-menu>` is a menu button with menu roles, arrows, typeahead and Escape back to the button, since 1.42.0 also in columns (`columns`), with icons on tinted tiles (`tile`).
- `<glk-tree>` is the WAI-ARIA tree view, with children that load once when their item opens — `load-error` shows a failure and opening again retries; `<glk-breadcrumbs>` folds the middle levels into a "…" menu where the path does not fit.
- `<glk-table>` wraps a native table in the page — sortable headers, a sticky header, row actions, an empty state, cards below a width, and since 1.42.0 a fixed first column (`sticky-first`) and rows to choose (`selectable`, the keys in `selected`, `glk-table-select`), since 1.47.0 the row whose detail stands beside it (`current`); load `glasskit.css` for it.
- `sortable` on `<glk-list>` and `<glk-tree>` reorders by mouse, touch (a long press) and keyboard (Space, arrows, Space), into submenus and onto breadcrumbs of the same `group`, with announcements a page can translate; since 1.42.0 into empty and folded lists of the group, and on from list to list by keyboard, since 1.46.1 with the right and left arrow into the next column of a board. While an item is dragged, the column under the pointer scrolls at its edges and the board sideways (since 1.47.0). Lists and trees change single items in place — DOM methods instead of a new render, the focus kept — and `highlight()` flashes an item that changed elsewhere.
- Panels open in the top layer — `<glk-popover>` too since 1.32.0 — so no `overflow: hidden` cuts them off; `<glk-modal>` and `<glk-sheet>` emit `glk-closed` once they are gone, for pages that render them from state.
- Since 1.35.0 the state events `glk-open`, `glk-close` and `glk-closed` of popover, menu, modal, sheet and toast stay at the element and do not bubble, as the native `close` and `toggle` do not: a sheet's listener no longer takes the `glk-close` of a popover inside it. Listen on the element itself; every other `glk-*` event still bubbles.

> **Requires GlassKit CSS >= 1.32.0** for the classes behind them: `.glass-tooltip`, `.glass-menu`, `.glass-tree`, `.glass-breadcrumbs`, the table's additions and the sorting states; >= 1.42.0 for the menu's columns, the table's fixed first column and checkboxes, and empty or folded lists as drop targets.

### Solid and tint surfaces

Not every screen wants glass. Set `data-surface="solid"` on `<html>`, next to `data-theme` (since 1.24.0):

```html
<html data-theme="dark" data-surface="solid">
```

Every surface becomes opaque, in the colour the glass shows over the theme's middle background, and blur and gloss are off; `removeAttribute('data-surface')` switches back at runtime. Without the attribute nothing changes.

> **Requires GlassKit CSS >= 1.24.0.** The preset is tokens only, so it reaches every shadow root by inheritance, and so do your own values: `[data-surface='solid'] { --gl-surface-2: #17313d; }`. With `data-glk-defaults="off"` it comes from `glasskit.css` on the page. The observer mirrors `data-surface` onto each element's theme wrapper, like `data-theme` and `data-density`.

On a page with a background of its own — a brand colour, a photo — use `data-surface="tint"` (GlassKit 1.25.0): the surfaces in the flow become see-through tints of the text colour, while modal, sheet, popover, menu, toast, the tab bars and the secondary button keep the solid values, inside the shadow roots too.

**Reduced transparency (GlassKit 1.45.0).** A reader who asked the system for less transparency gets the solid surfaces by itself, under `prefers-reduced-transparency: reduce`, in both themes, and a tinted page turns solid too. `data-surface="glass"` on `<html>` keeps the glass, for a page that answers the setting itself; a page with a background of its own sets `--gl-color-bg-mid` to it, which the opaque surfaces are mixed over. Chrome and Edge know the setting, Firefox behind a preference, Safari not.

### Printing

Print dialogs leave out background graphics by default. With GlassKit 1.21.1 the parts that carry a state keep their colours on paper — checkbox, radio, toggle, progress, the current step, the chosen day, the slider thumb, the tone dots — inside the elements as well. A dark page prints light text and surfaces on white paper; a page meant for printing switches to the light theme for it, and the elements follow:

```js
let printTheme = null;
addEventListener('beforeprint', () => {
  printTheme = document.documentElement.getAttribute('data-theme');
  document.documentElement.setAttribute('data-theme', 'light');
});
addEventListener('afterprint', () => {
  if (printTheme) document.documentElement.setAttribute('data-theme', printTheme);
  else document.documentElement.removeAttribute('data-theme');
});
```

### Icons

Pass an icon as a **direct child**, not wrapped:

```html
<glk-button><svg viewBox="0 0 24 24">…</svg>Save</glk-button>
<glk-list-item title="Download"><svg slot="leading" viewBox="0 0 24 24">…</svg></glk-list-item>
```

> **Requires GlassKit CSS >= 1.10.0.** The icon rules are descendant selectors, and a
> slotted icon stays in the light DOM — before 1.10.0 they never matched it, so button
> icons filled their container and list icons collapsed to 0×0. Wrapping the icon in a
> `<span slot="…">` still does not work: `::slotted()` cannot reach inside an assigned
> node. Size it yourself if you must wrap it.

In `<glk-button variant="primary">` an icon is drawn in lines like everywhere else since GlassKit 1.45.0; before, it was filled, and a plus was not there. A solid icon takes `class="glass-icon--fill"` on the `<svg>`.

### Branding

Override GlassKit's `--gl-*` tokens anywhere in the document. Every `<glk-*>` element
inherits them — no JavaScript, no per-element setup:

```css
/* brand.css, loaded after glasskit.css */
:root, [data-theme='dark'] { --gl-color-primary: #2e9e8f; }
[data-theme='light']       { --gl-color-primary: #21786d; }
```

> **Requires 1.9.0.** Before that, every element re-declared the tokens inside its own
> shadow root, so document-level overrides were silently ignored in components while
> still applying to plain `.glass-*` markup — projects came out half-branded. If you are
> upgrading from ≤1.8.0 and already ship a brand stylesheet, expect your components to
> change to the colors you intended all along.

**Primary as text (GlassKit 1.26.0).** The active `<glk-tab-item>`, `<glk-list-item variant="accent">`, the value of `<glk-range>`, the primary action of `<glk-modal>` and `<glk-accordion-item>` draw text and line icons in `--gl-color-primary-text`, which is the primary unless you set it. In the dark theme the text among them, the active tab's apart, takes `--gl-color-primary-on-glass`, the same with 55 % white, so that it reads on the page and on glass (GlassKit 1.48.0). A brand that darkens its primary for white button text lightens the text in its dark theme, and the buttons keep their colour — the light rule after the dark one, because `:root` matches a page in the light theme too:

```css
:root, [data-theme='dark'] { --gl-color-primary-text: color-mix(in srgb, var(--gl-color-primary) 18%, #ffffff); }
[data-theme='light']       { --gl-color-primary-text: var(--gl-color-primary); }
```

`--gl-tab-bar-active-color` colours the icon and label of the active tab alone; unset, they take `--gl-color-primary-text`.

**Accent fills with white text (GlassKit 1.32.0).** `--gl-btn-primary-bg` (the background of `<glk-button variant="primary">`) and `--gl-color-primary-fill` (the chosen day of `<glk-date-strip>` and `<glk-calendar>`, the current step of `<glk-steps>`) darken the fills alone, so white text reaches AA without a darker brand colour; the dot of `<glk-radio>` follows `--gl-color-on-primary` like the checkbox tick. The recipe with the measured ratios is in GlassKit's README.

**Focus marks (GlassKit 1.40.0).** Every element shows where the keyboard is, in one solid colour, `--gl-focus-ring`; GlassKit's orange reads 3:1 or more on the page and on glass. `<glk-button>`, `<glk-pill>` and the actions of `<glk-modal>` draw it as an outline: they had no mark at all, and a rule of the page could not reach them in their shadow roots. The other elements take the ring, 2px wide and no longer a tint. The colour follows the brand; one of your own goes into the token, solid. A darker brand can fall short on the brightest glass, a glow card in the middle of the page in dark mode, so measure it there. A project that set `--gl-border-focus` or `--gl-shadow-focus` itself keeps its own ring until it drops them. In forced colors, where the browser drops `box-shadow`, every element shows an outline in the text colour.

**Controls on glass (GlassKit 1.42.0).** Each pane of glass adds white over what lies below it, and in dark mode the controls on a card on a card fell to 2.0 to 2.7:1. A `<glk-card>` now gives the controls on it the values a modal and a sheet give theirs: the segmented track, the tertiary button and the neutral badge lie in a well, the tinted badges on a scrim. Glass on glass takes deeper ones. A card finds the glass around it itself, through slots and shadow roots, and `nested` marks a pane of another kind. The labels of segmented options that are not chosen and of tertiary buttons take `--gl-color-control-text`. Light mode keeps its controls; only the scrims under the tinted badges change. Since GlassKit 1.42.1 the other glass does the same: the controls in a `<glk-list>` and on its tiles, in a `<glk-accordion-item>`, a `<glk-popover>`, a `<glk-menu>`, in the rows of a `<glk-table>` as cards and among the actions of a `<glk-textarea>` take a card's values, and the deeper ones on other glass, through slots and shadow roots, without an attribute.

**Glass over any content (GlassKit 1.46.0).** A tab bar, a menu and a toast always have the page's content under them, a white document or a dark photo. GlassKit is glass, so that content shines through `<glk-tab-bar>` and `<glk-tab-accessory>`, `<glk-menu>`, `<glk-popover>`, `<glk-toast>`, `<glk-tooltip>`, a `modeless` `<glk-sheet>` and the row a drag carries, blurred and in its own colours, and what stands on them reads because the glass dims what lies under it, never because something covers it up. `--gl-float-dim` is that dimming, three filters behind the blur, as in Apple's Liquid Glass: over a white document, a black page and strong colours, text reads 4.5:1 or more and icons 3:1 or more in both themes, and in the dark theme 62 % of the page's colour come through. Text and icons in your accent, the active tab first of all, keep that colour; GlassKit's own orange reads 1.8 to 2.6:1 in the light theme. `--gl-float-ground` puts a ground of your own under the glass, on the page or on one element, `--gl-tab-bar-ground` under the bar alone. The glass has to see the page: an opacity below 1, a filter, a mask or a `backdrop-filter` on something around a tab bar or a modeless sheet cuts it off. Menus, popovers, toasts and tooltips open in the top layer and see it from anywhere.

**The glass at rest (GlassKit 1.48.0).** A card is white over a blurred page. Clear glass made that brighter than the page everywhere, and where the background is brightest, muted text read 3.1:1 on a `<glk-card>` in the dark theme, white 3.5:1 on one with `glow`. The glass of what rests on the page dims what lies under it now, as the glass of what floats does: `<glk-card>`, `<glk-list>`, `<glk-accordion-item>`, the rows of a `<glk-table>` as cards, `<glk-status>`, the fields, the panes of a `<glk-split>`, a sidebar and a rail of the `<glk-tab-bar>` that do not float, a `<glk-sheet inline>`. Three things hold at once over the whole of `.glass-bg`: text reads 4.5:1 or more, the page's colours come through at full strength, and the pane stands out from the page. Where the page is brightest, the text leaves a pane no room to be lighter than the page, and there its edge shows it: `--gl-pane-edge`, the light that the glass catches along its edge and a shade around it (GlassKit 1.48.1). A pane on other glass, a list in a card, is a tray in it, a little darker, a field on glass lies in a well, and a placeholder is the muted text, in the light theme too, where nothing else changes. `--gl-pane-dim` is the dimming, `--gl-pane-dim-deep` the one under more white: a `glow` card, an open accordion item, a field with the focus, a sidebar. Accent and red as text take `--gl-color-primary-on-glass` and `--gl-color-error-on-glass`, also in a component of your own. A page that may be bright anywhere, a photo, gives its cards the glass of what floats:

```css
[data-theme="dark"] { --gl-pane-dim: var(--gl-float-dim-deep); --gl-pane-dim-deep: var(--gl-float-dim-deep); }
```

**What is chosen (GlassKit 1.45.0).** In the dark theme the selected `<glk-list-item>` and `<glk-tree-item>`, the active row of a sidebar and the drop of a tab bar lie on smoked glass, where raised glass was the brightest spot of the page: the accent label on the drop reads 4.5:1 or more instead of 1.9:1, a chosen row's second line above 7:1. `--gl-selected-bg` and `--gl-selected-shadow` set the look, `--gl-color-text-muted-on-glass` the muted text of rows on glass. The light theme is unchanged.

Token defaults are placed on the document once, inside `@layer glasskit-defaults`, so
pages that never load `glasskit.css` still work and your brand file always wins.

Since 1.20.0 that layer carries the `--gl-*` tokens only — GlassKit's `color-scheme` stays off the page. Each element sets it on its own theme wrapper, so a select's list or a date picker inside matches the element while the page keeps its scheme. (Before, importing the elements turned the whole page to `color-scheme: dark`: unstyled text white, links light blue, native controls dark.) The token names are still global, so a component of yours that reads `var(--gl-…, fallback)` gets GlassKit's value. A page that declares the tokens itself, or wants them on part of the page only, switches the defaults off:

```html
<html data-glk-defaults="off">   <!-- watched: may be set or removed later -->
```

---

## 🛠️ Architecture

- **Shadow DOM** with `adoptedStyleSheets` — GlassKit's `componentsSheet` is shared across all component instances; token declarations stay on the document so branding can be inherited
- **Theme wrapper** with `display: contents` — layout-transparent `<div>` for `data-theme` and `data-density` CSS selectors
- **Global `MutationObserver`** — single observer watches `data-theme`, `data-density`, `data-surface` and, since 1.45.0, `lang` on `<html>` and syncs all instances
- **`GlkElement`** base class — handles Shadow DOM setup, theme sync, attribute reflection
- **`GlkFormElement`** extends `GlkElement` — adds `ElementInternals` for native form participation, delegates focus to its field and reports the field's validity
- **Native semantics** — labels tied to their fields, the toggle's `role="switch"` on its native checkbox, `<glk-modal>` a native `<dialog>`, `aria-expanded` on accordion and popover triggers, `aria-current` on the open tab; menu and tree roles on the elements themselves through `ElementInternals` (since 1.32.0)
- **Rendering that keeps what stays** — the same data set again, as on every render of a page, or with an entry more or less, leaves the nodes of the entries that stay in place: a press, the focus and an open list outlive it (since 1.47.0)
- **Top layer** — popover, tooltip, menu and the breadcrumbs' "…" open with the popover API and are placed by script, flipped and shifted at the viewport's edges (since 1.32.0)

### Build your own element

Since 1.14.0 both base classes are exported, so a project element inherits the whole setup — open shadow root with GlassKit's stylesheet adopted (`.glass-*` classes work inside), theme wrapper following `data-theme` and `data-density`, listeners re-armed when the element moves, `emit()` for bubbling, composed events:

```js
import { GlkElement } from '@jungherz-de/glasskit-elements';   // or '…/base.js', or GlassKitElements.GlkElement from the CDN bundle

class DemoCounter extends GlkElement {
  static get observedAttributes() { return ['count']; }
  render() {
    this._btn = this.createElement('button', ['glass-btn', 'glass-btn--secondary', 'glass-btn--sm', 'glass-btn--auto']);
    this._wrapper.appendChild(this._btn);
  }
  setupEvents() {
    this._onClick = () => { this.count += 1; this.emit('demo-count', { count: this.count }); };
    this._btn.addEventListener('click', this._onClick);
  }
  teardownEvents() { this._btn?.removeEventListener('click', this._onClick); }
  onAttributeChanged() { this._btn.textContent = `Clicked ${this.count}×`; }
  get count() { return Number(this.getAttribute('count')) || 0; }
  set count(v) { this.setAttribute('count', v); }
}
customElements.define('demo-counter', DemoCounter);
```

Hooks: `render()` builds into `this._wrapper`, `setupEvents()` / `teardownEvents()` run on every connect / disconnect, `onAttributeChanged(name, old, value)` after the first render. `static get displayInline()` → `true` for inline elements; `static get observesLightDom()` → `true` re-runs `projectLightDom()` whenever light-DOM children change. `GlkFormElement` adds `setFormValue()`, `setValidity()`, `resetValue()` / `restoreValue()`; since 1.20.0 it delegates focus (`static get delegatesFocus()`, on since 1.33.2 for `<glk-button>`, `<glk-pill>`, `<glk-tab-item>` and `<glk-tab-accessory>` as well) and, when `get _validityField()` returns your native field, reports that field's validity on the host after every `setFormValue()` and attribute change.

---

## 📁 Project Structure

```
glasskit-elements/
  src/
    index.js              # Registers all components
    base.js               # GlkElement + GlkFormElement
    words.js              # The elements' own words, setWords(), the language of an element
    overlay.js            # Panels in the top layer: placement, the tooltip's behaviour
    top-dialog.js         # The modal dialog on top, for a toast above it
    sortable.js           # Drag and drop for lists, trees and breadcrumbs
    swipe.js              # The gesture of a swiped row, for glk-swipe and glk-list-item
    transition.js         # Views that move: transition(), prepare()
    haptics.js            # What a finger feels: setHaptics()
    ignore-click.js       # The click of the finger that has just opened a menu
    components/
      navigation/         # glk-nav, glk-pill, glk-tab-bar, glk-tab-item, glk-tab-dock, glk-tab-accessory, glk-breadcrumbs, ...
      content/            # glk-card, glk-badge, glk-avatar, glk-title, ...
      buttons/            # glk-button
      forms/              # glk-input, glk-toggle, glk-checkbox, ...
      feedback/           # glk-progress, glk-modal, glk-toast, glk-popover, glk-tooltip, glk-menu, ...
      containers/         # glk-accordion, glk-list, glk-tree, glk-table, ...
  dist/
    glasskit-elements.js      # IIFE bundle (1177 KB raw / 271 KB gzipped)
    glasskit-elements.min.js  # IIFE minified (703 KB raw / 143 KB gzipped)
    glasskit-elements.esm.js  # ES module bundle (1141 KB raw / 269 KB gzipped)
    components/               # one ESM file per element + base.js (GlkElement, GlkFormElement) + words.js (setWords), transition.js, haptics.js; shared/ holds the modules several of them import
  index.html                  # Landing page
  elements.html               # Every element, to try
  docs.html                   # Documentation
  showcase.html               # All of them on one page
  de/                         # German translations
  site/                       # Styles, scripts, photos and example apps of the website, not in the package
  test/                       # Tests in the browser, for swiped rows, views and menus: npm test
```

---

## 🌐 Browser Compatibility

| Browser | Support | Popover, tooltip, menu, the breadcrumbs' "…" (since 1.32.0) |
|---|---|---|
| Chrome | 111+ | 114+ |
| Edge | 111+ | 114+ |
| Safari | 16.4+ | 17+ |
| Firefox | 113+ | 125+ |

The floor is GlassKit's: its tokens are derived with `color-mix()`. The elements also need constructable stylesheets, `ElementInternals`, `delegatesFocus`, `<dialog>` and `inert` — all inside that floor. A few refinements come later and fall back quietly: first-line alignment of toggle, checkbox and radio (`lh`, Firefox 120), the divider of list rows without icon (`:has()`, Firefox 121), right-to-left mirroring of select chevron, toggle thumb and progress fill (`:dir()`, Chrome 120).

Since 1.32.0 the panels that open over the page — `<glk-popover>`, `<glk-tooltip>`, `<glk-menu>`, the "…" of `<glk-breadcrumbs>`, the labels of a rail and the dragged copy of a sortable item — open with the popover API, so these need Chrome and Edge 114, Safari 17 and Firefox 125. A side bar and the upright `<glk-tab-dock>` find their edge everywhere; only the padding for the safe area of the physical side waits for `:dir()` (Chrome 120). Since 1.39.0 `<glk-toast>` goes into the top layer the same way, above an open sheet or modal; without the popover API it stays in the page, as before, and since 1.50.0 in the dialog while one is open. A `<dialog>` of the page's own says that it opens and closes by `toggle` and `beforetoggle` (Chrome 132, Firefox 133, Safari 26); in an older browser a toast notices it with its next `show()`. Since 1.51.0 they keep clear of the safe areas, and a panel that fits on neither side of its button stays in the window.

Views that move (since 1.52.0) need View Transitions: Chrome and Edge 111, Safari 18, Firefox 144. Before that the views change at once.

One refinement does not fall back quietly: GlassKit's `--gl-label-hidden` (since 1.38.0) needs style queries on custom properties (Chrome 111, Safari 18, Firefox 151). Without them the labels of `<glk-input>`, `<glk-select>` and `<glk-textarea>` stay above their fields. For older browsers set `label-hidden` from a script, or put the rules of a visually hidden label on `::part(label)` in the same container query.

---

## 🤖 AI / LLM Reference

[`SKILL.md`](SKILL.md) is a tag-based, machine-readable reference for LLMs and AI copilots. It contains copy-paste-ready HTML for all 58 elements, a whole application with Hybrids and views that move to start from, attribute / slot / event tables, composition patterns, and a common-mistakes section. It is the companion to the class-based `SKILL.md` in [GlassKit CSS](https://github.com/JUNGHERZ/GlassKit) — use both together for complete coverage of the glass stack.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

**The glass has to show.** What lies under a surface that floats, or under a card, a list and a field, shines through it, blurred and in its own colours, and the text on it reads because the glass dims what is there, never because something covers it up. So an element puts no opaque background under or into a menu, a popover, a toast, a tooltip, a tab bar or a modeless sheet, and fades the panel itself instead of a wrapper around it. A card, a list and a field also stand out from the page they rest on. `npm run check:glass` measures all three on the bundle, the contrast, the share of the page's colour and how far a pane stands out, and fails when one slips.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/new-component`)
3. Commit your changes (`git commit -m 'Add new component'`)
4. Push to the branch (`git push origin feature/new-component`)
5. Open a Pull Request

---

## 📄 License

[MIT](LICENSE) — Copyright (c) 2026 Jungherz GmbH

---

## 📋 Changelog

See [CHANGELOG.md](CHANGELOG.md) for a detailed list of changes.

---

<p align="center">
  <sub>Built on <a href="https://github.com/JUNGHERZ/GlassKit">🧊 GlassKit CSS</a> by <a href="https://www.jungherz.com">Jungherz GmbH</a> with lots of ❤️ for detail.</sub>
</p>

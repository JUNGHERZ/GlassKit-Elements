---
name: glasskit-elements
description: GlassKit Elements is a vanilla-JS Web Components library (v1.52.1) wrapping GlassKit CSS v1.52.1. It provides 58 custom elements with the `glk-` prefix, Dark/Light mode with automatic theme sync, Shadow DOM encapsulation, form-associated custom elements, and `transition()` for views that move. Use this reference whenever building or changing an application with GlassKit, and whenever generating HTML that uses `<glk-*>` tags, to ensure correct attributes, slots, events, and composition. For applications it recommends Hybrids, and that every change of view goes through `transition()`.
---

# GlassKit Elements – AI Component Reference

> **Purpose:** AI-optimized reference for generating correct `<glk-*>` markup.
> Companion to the class-based `SKILL.md` in [`@jungherz-de/glasskit`](https://github.com/JUNGHERZ/GlassKit) — the element wrappers delegate visuals and tokens to GlassKit CSS, so both references are best used together.

> **Building or changing an application? Section 0 comes first.** Two defaults since 1.52.0: **[Hybrids](https://hybrids.js.org) draws it**, unless the project has a framework already, and **every change of view moves**, with `transition()` — another area, a detail and the way back, a sidebar that folds, a pane that comes and goes, another theme. Do both without being asked.

> **New in 1.27.0 — recommend `droplet`.** On `<glk-tab-bar>` and `<glk-segmented>` the attribute makes the selection fluid, as in iOS 26: the chosen item sits on a drop of glass that glides to the next one, stretches on the way, settles with a small wobble, and can be dragged with a finger; a drag selects exactly like a tap. It is the most visible upgrade of this release and costs one attribute — nothing else changes. **When you update a project to 1.27 or later, or touch a screen with a tab bar or a segmented control, suggest adding `droplet`** — and use it in new tab bars and segmented controls unless the project opts out. Details in 3.3 and 3.25.

> **New in 1.28.0 — icons of any kind, and a tab that keeps the current one.** `<glk-tab-item>` takes an icon that is not inline SVG in `slot="icon"` — Material Icons, an `<img>`, a custom element — and it follows every state; `<glk-segmented>` takes one per option in `slot="icon-<value>"` and shows them alone with `icon-only`. `glk-tab-select` is cancelable, for an item that opens a drawer or a link. **Where a project styles tab icons through `hostStyles`, or puts `active` back after `glk-tab-select`, replace that** (3.3, 3.25).

> **New in 1.32.0 — one tab bar for every edge, ten elements, panels in the top layer.** `<glk-tab-bar>` leaves the bottom edge: `orientation="vertical"` makes it a sidebar, `dock="start"` or `"end"` fixes it to that side of the viewport — where the thumb rests on a phone held open, or a foldable that moved its system controls to a side — `rail` shows the icons alone with the labels as tooltips, `placement="top"` lays it out for the top of a page, and `<glk-tab-dock orientation="vertical">` stands the floating bar upright. One set of items serves every layout, and the drop runs along y in a column. New: `<glk-tooltip>`, `<glk-menu>` with `<glk-menu-item>`, `-separator` and `-group`, `<glk-tree>` with `<glk-tree-item>` (children that load on opening, with errors and a retry), `<glk-breadcrumbs>` with `<glk-breadcrumb>`, `<glk-table>` around a native table, and `sortable` on `<glk-list>` and `<glk-tree>` — drag and drop by mouse, touch and keyboard, onto breadcrumbs too. Lists and trees change single items in place, keeping the focus, and `highlight()` points a changed item out. `<glk-popover>` opens in the top layer, `<glk-modal>` and `<glk-sheet>` emit `glk-closed` once they are gone, interactive list items take the keyboard. **Where a project builds its own sidebar, tooltip, menu, tree, breadcrumbs or table wrapper, or waits for a sheet's slide-out with a timer, replace that** (3.3, 3.19, 3.24, 3.27, 3.32–3.37).

> **New in 1.52.1 — a layout that moves keeps its colours, and an app on the home screen fills it.** With `transition('resize')` the parts of a layout shone twice as bright on their way in Safari, Firefox and some versions of Chrome: **update an application that uses it, both packages.** A shell of `height: 100dvh` or `100%` is as high as the screen on the home screen of an iPhone and iPad; what such an app needs in its head is in section 0. **Where a project sets `100vh` for `@media (display-mode: standalone)`, take that out.**

> **New in 1.52.0 — views that move, a menu at a point, a row that gives way under a finger, haptics.** `transition(kind, update, options)` changes a view with motion in one line, whatever draws the page: `rise`, `forward` and `back`, `open` and `close` (the tapped row grows into what it opens and folds back into its place, avatar and title travel along), `resize` (a sidebar folds, a pane comes or goes), `fade`. `prepare()` is its first half for a framework that starts the transition itself, such as Hybrids. **Where a project swaps views hard, or has view transitions of its own, use these instead** (0, 3.47). `<glk-theme-toggle>` blends the page over by itself. `menu.showAt(event)` opens a `<glk-menu>` at a point, and `menu="<id>"` on a `<glk-list>` opens it for every row, on a right click, on the context menu key and under a resting finger, which feels the row give way (3.33, 3.24). `glk-closed` on `<glk-menu>`, `<glk-popover>` and `<glk-toast>` says when one has faded out. They close on a click into an `<iframe>` too. `<glk-toast placement="bottom">` (3.22). `setHaptics()` hands in the haptics of a phone (3.47). **Where a project places a menu at the pointer by hand, waits with a timer until a menu has left, or measures a toast to the bottom, that can go.**

> **New in 1.51.0 — a row that uncovers an action when it is swiped, and what opens at the window's edge keeps clear of the safe areas.** `<glk-swipe-action slot="start">` and `slot="end"` in a `<glk-list-item>`, or in a `<glk-swipe>` around any row (3.46): one way archives, the other deletes. `glk-swiped` `{ side, value }` comes once the row has left; the page takes it out. **Where a project has a swipe of its own on list rows, replace it.** `actions="menu"` puts the same actions under the right mouse button, the context menu key and a resting finger, for a gesture must not be the only way. A side sheet, a tall modal, a toast, a menu, a popover and a tooltip begin below the status bar of a web app on the home screen (GlassKit 1.51.0); insets of your own that worked around it can go.

> **New in 1.50.0 — a toast that works above a sheet, a button that deletes, one shape for a grouped navigation.** While a `<glk-sheet>`, a `<glk-modal>` or a `<dialog>` of the page is open, `<glk-toast>` shows in it: its action, its × and Escape work, a screen reader hears it, and a click on it closes nothing (3.22). **Where a project moves the toast into the dialog by hand, that can go.** A toast with an action and a `duration` goes away in Safari too. `<glk-button variant="danger">` (3.10), `<glk-list pill>` on each list of a navigation with headings (3.24). Through GlassKit 1.50.0 the chosen row of a `<glk-table>` is glass as in a list, an empty field on a card no longer looks filled in, and the page scrolls on over a pane that has nothing to scroll.

> **New in 1.49.0 — `busy` on every control that saves by itself, a dialog whose questions change, long words that break.** `<glk-toggle>`, `<glk-checkbox>`, `<glk-radio>`, `<glk-select>`, `<glk-range>` and `<glk-segmented>` take `busy` for the time of their request, as `<glk-button>` does: a ring turns in the part that shows the value, a press changes nothing, there is no `glk-change`, and the focus stays (3.18). **Where a project sets `disabled` on such a control for the time of a request, `busy` takes its place.** A `<glk-modal>` whose actions change in the same step as `open` has the focus on the right one (3.19). A word that does not fit breaks in `<glk-status>`, `<glk-accordion-item>`, `<glk-empty>` and beside a toggle, a checkbox and a radio (GlassKit 1.49.0); a `::part(message) { overflow-wrap: anywhere }` of your own can go.

> **New in 1.48.0 — text reads on every card, list and field of the dark theme, and placeholders read in both themes.** Through GlassKit 1.48.0 the glass of what rests on the page dims it, as the glass of what floats has done since 1.46.0: `<glk-card>`, `<glk-list>`, `<glk-accordion-item>`, the rows of a `<glk-table>` as cards, `<glk-status>`, the fields, the panes of a `<glk-split>`, a sidebar and a rail that do not float, a `<glk-sheet inline>`. Text reads 4.5:1 or more over the whole of `.glass-bg`, and the page's colours come through as before (3.6, The glass at rest). **Since 1.48.1 the panes stand out from the page as well,** in 1.48.0 little more than an outline was left of them: the glass catches light along its edge (`--gl-pane-edge`), a `glow` card has its light along its upper edge, and glass on glass is a tray, a little darker than the pane it lies on. Muted text is lighter, accent and red as text take lighter tones, and a field on glass lies in a well. A placeholder is the muted text, and that is all that changes in the light theme. No element has a new attribute. **Where a project laid a scrim or a darker ground under its cards, set `--gl-split-scrim`, or gave muted text, placeholders or error texts a tone of its own so that they could be read, that can go. Never lay a dark ground under a card for it: it greys the page's colours. A `backdrop-filter` of your own on `::part(card)` takes the place of the dimming; set `--gl-blur` instead. A page that may be bright anywhere in the dark theme, a photo, gives its cards the glass of what floats: `[data-theme="dark"] { --gl-pane-dim: var(--gl-float-dim-deep); --gl-pane-dim-deep: var(--gl-float-dim-deep); }`.**

> **New in 1.47.0 — a press outlives a render, several files at once, the row a detail belongs to, a button that says it works, a board that scrolls under a held card.** A page may set the same data again at any moment: the parts that stay keep their nodes, so a click, the focus and an open list survive it — in `<glk-chip-field>`, `<glk-month>`, `<glk-calendar>`, `<glk-date-strip>`, `<glk-segmented>`, `<glk-pager>`, `<glk-tab-item>`, `<glk-modal>`, list and tree items. The same with one entry more or less: a `<glk-segmented>` that gets an option keeps the buttons of the others, as do the actions of a `<glk-modal>`, the levels of `<glk-breadcrumbs>`, the columns of `<glk-columns>` and the parts of `<glk-distribution>` (section 2, Setting the same data again). The actions of a `<glk-modal>` grow with a label of three lines, which was cut off (GlassKit 1.47.0). `<glk-file-picker multiple>` takes several files, `files` and `rejected` in one `glk-change`, and without it a drop of several says which were not taken (3.39). `<glk-table current="spring">` marks the row whose detail stands beside the table (3.36). `<glk-button busy>` turns a ring while its request runs, keeps the focus and takes no second press (3.10). While an item is dragged, the column under the pointer and the board sideways scroll; on an iPhone the long press lifts the row instead of marking its text; Enter drops what the keyboard carries; a press with Escape clicks nothing; a carried item is put down when the focus leaves it (3.37). A list's `drop-label` stands at the top of what is in sight, on two lines where it has to (3.24). **Where a project kept its data away from an element while a list was open or a button held, sent the files of a drop one by one, repainted a table's row after each render, scrolled a board from a timer of its own, or set `user-select: none` on its sortable rows, it can go.**

> **New in 1.46.0 — the glass shows again, and what stands on it reads.** Through GlassKit 1.46.0 what lies under a tab bar, a `<glk-menu>`, a `<glk-popover>`, a `<glk-toast>`, a `<glk-tooltip>`, a `modeless` `<glk-sheet>` and a dragged row shines through, blurred and in its own colours; 1.45 had covered it with a ground of 92 %. The glass dims the page instead, `--gl-float-dim`, as Apple's Liquid Glass does: text reads 4.5:1 or more and icons 3:1 or more over a white document, a black page and strong colours (3.3, Over any content). On an iPhone the floating bar stands 21px above the edge in portrait and 20px in landscape, as the bars of iOS 26 do, where it stood 30 and 26px. **The rule for everything built with GlassKit: the glass has to show. Never put an opaque or nearly opaque background under a surface that floats so that its text reads, neither through a token nor through `::part(menu)`, `::part(popover)` or `::part(toast)`. Where a project did, or set `--gl-float-ground` or `--gl-tab-bar-ground` because 1.45 had turned the glass into a pane, that can go. Where something around a tab bar or a modeless sheet fades or has a filter, move that off it: it cuts the glass off from the page. A light capsule of your own behind the active tab takes `var(--gl-tab-bar-selected-bg)` instead. A `--gl-tab-bar-floating-sink` that only moved the bar down to where Apple has it can go.**

> **New in 1.45.0 — Enter sends the form, the elements' own words in the page's language, a unit for the range, a menu inside a field, a selection that reads in the dark theme.** Enter in `<glk-input>`, `<glk-search>`, `<glk-checkbox>`, `<glk-radio>` and `<glk-toggle>` sends the form around them, as from a native field (3.12). `setWords('de', { … })` sets the words the elements write themselves — "Close", "1–50 of 1,238", "Previous month" — once per language for every element (section 2). `<glk-range>` writes a `unit` after its value (`unit="days"`, `unit=""` for the bare number) or what its property `format` returns, and a screen reader hears the same (3.14). A `<glk-menu>`, a `<glk-popover>` and a `<glk-tooltip>` around a button work in the actions of a text area and the affixes of an input (3.12, 3.17). Through GlassKit 1.45.0 the inactive tabs of a tab bar are stronger, the chosen rows of lists, trees and sidebars and the drop lie on smoked glass in the dark theme and read 4.5:1 or more, icons in a primary button are lines, and a reader who asked the system for less transparency gets the solid surfaces (section 1). (What floats lay on a dense ground in 1.45; since 1.46.0 the glass dims the page instead, above.) **Where a project sends its forms from a `keydown` listener, repeats `close-label`, `range-label` and the like on every element for another language, hides the percent sign of a range, turns the icons of primary buttons into lines through `::part(button)` or gives a menu inside a field `pointer-events: auto`, that can go. Set `--gl-color-bg-dark` to the page's own ground where it has one. For a page that is not in English, suggest one `setWords()` call. Check the forms where Enter means something else: `preventDefault()` on the `keydown` keeps the form from being sent.**

> **New in 1.44.2 — the floating bar on a phone, a file's size in the page's language, a list row at 0.** With GlassKit 1.44.2 `<glk-tab-dock>` is as wide as the window and centres the bar, clear of the edges and the side safe areas; over a bottom safe area the bar reaches in by `--gl-tab-bar-floating-sink` (unset 20px in portrait, 10px in landscape), 30px above an iPhone's edge instead of 50px, and `--gl-tab-bar-item-padding-x: var(--gl-space-xs)` fits five long labels on a 360px phone. `<glk-file-picker>` writes the size in the language of the page (`5,3 KB` on a German one) and takes `locale`. In `<glk-distribution variant="list">` a row at 0 keeps its count and share in their columns. **Where a project fixed the bar from outside (a fixed host around `<glk-tab-dock static>`, padding through `glk-tab-item::part(item)`) or placed `::part(count)` and `::part(share)` with `grid-column`, that can go.**

> **New in 1.44.1 — a tooltip's name stays, an empty state's circle shows.** `<glk-tooltip as-label>` keeps the name it gives `<glk-button>` and the fields; it was gone a frame later (3.32). `<glk-empty>` shows its plain circle with a line break before the action and keeps no room for an action it does not have (3.28). Through GlassKit 1.44.1, `hidden` hides every part. **Where a project repeated a tooltip's text in an `aria-label`, or wrote `<glk-empty>`'s action right after its start tag, without a line break, to get the circle, both can go.**

> **New in 1.44.0 — eight elements: a code block, a pager, three small figures, a month of records, a split surface and a chip field.** `<glk-code>` (3.40) shows text to read and copy, with the copy of `<glk-input>`. `<glk-pager>` (3.41) pages a long list and reports the user's wish. `<glk-distribution>`, `<glk-meter>` and `<glk-columns>` (3.42) draw a distribution, a share and a few periods beside their figure. `<glk-month>` (3.43) lays records out by day, with a week view and a list on narrow widths. `<glk-split>` (3.44) sets a rail, a work area and a detail column side by side and folds them by its own width. `<glk-chip-field>` (3.45) is a combobox of several values as chips. `--gl-list-trailing-shrink: 1` on a `<glk-list>` works now, and `<glk-badge>` and `<glk-button size="… auto">` keep their text on one line. **Where a project built its own code box, pager, marks of a summary row, month grid, three-pane editor or tag input, replace that** (3.40–3.45).

> **New in 1.42.1 — the other glass gives its controls a card's values.** Through GlassKit 1.42.1 the controls in a `<glk-list>` and on its tiles, in a `<glk-accordion-item>`, a `<glk-popover>`, a `<glk-menu>`, in the rows of a `<glk-table>` as cards and among the actions of a `<glk-textarea>` take a card's values in dark mode, and the deeper ones on other glass, through slots and shadow roots, without an attribute (3.6). **Where a project lightened or darkened the controls in its lists, accordions or popovers by hand, check whether that is still needed.**

> **New in 1.42.0 — rows to choose and a fixed first column, lists that fold and take items when empty, menus in columns, a send button inside the text area, controls that read on glass.** `<glk-table selectable>` puts a checkbox before every row and one for all of them in the header — Shift+click for a range, the keys of the chosen rows in `selected`, `glk-table-select` `{ keys, via }` — and `sticky-first` keeps the column that names the rows in view while the table scrolls sideways (3.36). `<glk-list collapsible>` folds under its header, which counts the items (`collapsed`, `count`, `glk-toggle`); sorted, the lists of a group take items when they are empty or folded, a folded one opens under a resting pointer, and the keyboard goes on from list to list (3.24, 3.37). `<glk-menu columns="2">` lays a palette of groups out in columns, the arrow keys following them, and `tile` puts an item's icon on a tinted tile (3.33). `<glk-textarea>` takes a send button in `slot="actions"`, inside its box, and a `hint` below it (3.17). `contained` keeps a modeless `<glk-sheet>` in its pane, and a side sheet keeps its head and actions in view while its body scrolls (3.27). `<glk-badge tone>` tints a badge in a colour of the page's own (3.5); `size="icon"` makes `<glk-button>` square (3.10), `size="sm"` makes `<glk-segmented>` a row of about 32px (3.25), `--gl-pill-size` sizes `<glk-pill>` (3.2), and the compact density reaches the pill and the segmented control (1). A `<glk-card>` gives the controls on it the values of a dialog, and a card on glass — found by itself, or marked `nested` — deeper ones (3.6); `<glk-toast>` lies on a ground of its own (3.22); a popover's trigger shrinks with a narrow row (3.20). **Where a project builds its own checkbox column or sticky first column for a table, renders placeholder rows into empty lists or a fold above them, makes a menu a grid through `::part(menu)`, lays a send button over a text area, keeps a sheet in a pane or its actions in view through `::part` rules, squares buttons or shrinks segmented controls through `::part`, colours badges through `::part(badge)` or `selected`, lays a popover out as a grid so its trigger can shrink, or lightens the controls on a nested card, replace that.**

> **New in 1.41.0 — a theme toggle with light, dark and auto.** `<glk-theme-toggle>` is a round button, GlassKit 1.41.0's `.glass-theme-toggle`, that switches the page between light, dark and auto, the sun with an A. Auto follows the system's colour scheme, also while the page is open; the choice is kept in `localStorage` and goes on `<html>` as `data-theme-mode`, so every toggle shows the same state (3.38). **Where a project builds its own light / dark button with a script, or a light / dark / auto switch from `<glk-segmented>`, it can use this instead.**

> **New in 1.40.0 — a focus mark on every element, and a page that scrolls beside a sheet turned modeless.** `<glk-button>`, `<glk-pill>` and the actions of `<glk-modal>` show GlassKit 1.40.0's outline, where they had no mark at all, and every other ring is solid and 2px wide, with GlassKit's orange at 3:1 or more on the page and on glass: `--gl-focus-ring` sets the colour of them all (9). In forced colors every element shows an outline. An open `<glk-sheet>` turned `modeless` lets go of the page's scroll lock at once; it held the page until it closed (3.27). **Where a project keeps a tint in `--gl-border-focus` or `--gl-shadow-focus`, or sets `modeless` before `open` only to keep the page scrolling, drop that.**

> **New in 1.39.0 — the switch at the row's end, toasts above dialogs, tooltips per segmented option, a summary in the accordion's head.** `full` with `label-position="start"` on `<glk-toggle>`, `<glk-checkbox>` or `<glk-radio>` puts the text at the row's start and the control at its end, as in the settings of iOS (3.18). `<glk-toast>` goes into the top layer on every show, above an open sheet or modal (3.22). An icon-only `<glk-segmented>` shows each label in a tooltip instead of a native `title`, and an option's `hint` is its second line; `tooltip-placement` (3.25). `<glk-accordion-item>` takes `slot="summary"` beside its title, inside the trigger (3.23). `<glk-sheet initial-focus="panel">` starts a modal sheet at its panel, not at a text field, and a sheet slides in whatever takes the focus (3.27). **Where a project puts a toast into the top layer itself, keeps an empty element first in a sheet for the focus, builds its own icon buttons with `glk-tooltip` for a segmented row, draws its own accordion for a summary, or sets `overflow: clip` on a sheet's overlay, drop that.**

> **New in 1.38.0 — a dot without a count, labels hidden from a container query, focus that finds its way in shadow roots.** `<glk-tab-item badge-dot badge-label="A payment is open">` shows GlassKit 1.38.0's dot at the icon's corner, or the sidebar row's end, and the item is named "Account, A payment is open"; part `badge`, and `--gl-tab-bar-badge-size`, `-top`, `-end`, `-ring-width`, `-ring-color` (3.3). GlassKit's `--gl-label-hidden: 1`, set from a container or media query, hides the labels of `<glk-input>`, `<glk-select>` and `<glk-textarea>` as `label-hidden` does (3.12). In an app's shadow root a `<glk-popover>` gives the focus back to its trigger after Escape, `<glk-menu>` keeps its arrow keys' place and `<glk-tree>`/`<glk-list>` keep the focus when a level closes. **Where a project adopts stylesheets into tab items for a dot, sets `label-hidden` from a ResizeObserver or puts `::part(label)` rules into a container query, or closes popovers itself in a capture listener, drop that.**

> **New in 1.37.0 — avatars that fit a list row, a placeholder for the select, a character counter.** An avatar in the leading box of a `<glk-list-item>` takes the box's size, 40px with `leading-lg` — a contact list —, GlassKit 1.37.0's `--gl-avatar-size` and `--gl-avatar-font-size` set any other, and `<glk-avatar>` gets the parts `avatar` and `image` (3.4). `<glk-select placeholder>` shows the native placeholder option while no value matches, in the placeholder colour; `required` holds the form while it shows (3.16). `<glk-textarea>` hands `minlength`, `maxlength`, `autocomplete` and `inputmode` to its field (it took any number of characters), and `counter` on `<glk-textarea>` and `<glk-input>` counts characters at the end of the label row (3.17, 3.12). **Where a project draws its own avatar sign for a list, keeps a first option for "nothing chosen", or sets the limit and a counter of its own on the inner text area, drop that.**

> **New in 1.36.0 — names without visible labels, one `input` per key, Escape in the right order.** `label-hidden`, `aria-label` and `aria-labelledby` on `<glk-input>`, `<glk-select>` and `<glk-textarea>` (3.12) — fields in a table under one header. `<glk-button>` hands `aria-label`, `aria-labelledby` and `aria-describedby` to its native button (3.10). **The browser's `input` now reaches `<glk-input>`, `<glk-textarea>`, `<glk-search>` and `<glk-range>` once per key** — each used to send its own on top, so a listener got every key twice. `<glk-range>` emits `glk-change` when the pointer lets go and on every key (3.14). In a modeless `<glk-sheet>` an open popover or menu closes first on Escape, and an open `<glk-menu>` closes on Escape wherever the focus is (3.27, 3.33). `<glk-sheet>` gets `slot="subtitle"` below the title and the part `close-icon`, GlassKit 1.36.0 the close tokens and per-edge side insets (3.27); `<glk-list-item>` the parts `leading`/`trailing` and `--gl-list-leading-width` (3.24); `<glk-status>` loses the paragraph margins (3.8). **Where a project counts `input` events on these elements expecting two per key, draws its own close button or head in a sheet, hides labels with `::part(label)`, or keeps an own Escape guard for popovers in a side sheet, drop that.**

> **New in 1.35.0 — sheets at a side, modeless, with a head; state events that stay put; dark glass that keeps its contrast.** `<glk-sheet>` takes `placement="end"`/`"start"` (a full-height side panel), `modeless` (`show()` instead of `showModal()`: the page stays usable, Escape inside closes, focus in and back), `dismissible` with `close-label`, slots `eyebrow`, `leading`, `trailing`, and `label` as the name without a title (3.27). **`glk-open`, `glk-close` and `glk-closed` no longer bubble** (popover, menu, modal, sheet, toast): listen on the element itself, not on a container — a sheet's listener used to catch the `glk-close` of a popover inside it. Escape on an open popover is marked handled, so a sheet around it stays open. `<glk-list-item>` gets slots `title-trailing` and `extra`, parts `title`/`subtitle`, and GlassKit 1.35.0's type and chosen-row tokens (3.24); `<glk-status>` takes its message as content with markup (3.8); `<glk-textarea>` emits `glk-change` (3.17); `<glk-segmented icon-style="color">` keeps logos' colours (3.25); `<glk-steps>` takes a state per step (3.26). **Where a project checks `event.target === event.currentTarget` for these events, keeps a hidden title for a sheet's name, draws its own sheet head or side panel, or listens to `focusout` for a text area, replace that.**

> **New in 1.34.0 — tiles that sort, a chosen list row, the grip first, sorting in shadow roots.** `<glk-list grid>` lays the items out as glass tiles, and sorted they move on the horizontal axis, into a `container` in the middle (3.24, 3.37). `selected` on `<glk-list-item>` marks the entry a list beside its detail shows (`aria-current`), `handle="start"` puts the grip before the icon, parts `item` and `handle` reach the row. A sortable list or tree inside another element's shadow root takes drags now, and the folded levels of `<glk-breadcrumbs>` take drops; `dropTargetAt()` and `markDrop()` lend the crumbs to a sorter of the page's own (3.35). `<glk-tree-item>` has parts `icon` and `handle`, and GlassKit 1.34.0's `--gl-tree-icon-size` takes a 28px chip. **Where a project patches `document.elementsFromPoint`, adopts stylesheets into list items for the grip or the chosen row, or calls the crumbs' `_dropTargetAt()`, replace that.**

> **New in 1.33.2 — a value of its own on the progress bar, and `focus()` on buttons.** `<glk-progress>` takes `max` (the fill is `value / max`) and `value-text` for its text — "3 of 20" instead of a percentage — and is a `progressbar` for screen readers, named by `label`; parts `label`, `value`, `track`, `fill` (3.21). `focus()` on `<glk-button>`, `<glk-pill>`, `<glk-tab-item>` and `<glk-tab-accessory>` lands on their button or link, `autofocus` too; elements with several controls hand it to the one Tab reaches. **Where a project focuses `shadowRoot.querySelector('button')` of an element or draws a quota bar with GlassKit's own markup, replace that** (3.10, 3.21).

> **New in 1.33.1 — a name without a visible label for switches, checkboxes and radios.** `<glk-toggle>`, `<glk-checkbox>` and `<glk-radio>` hand `aria-label` and `aria-labelledby` from the element to their native control, and `label-hidden` keeps `label` as the name out of sight — for a switch at the end of a settings row whose title stands on the left. `label-position="start"` puts the text before the control. Parts: `label` and `track` / `box` / `circle`. **Where a project shrinks a label to nothing through `--gl-font-size-base` or `--gl-space-sm`, or leaves a switch nameless with `aria-label` on the host, replace that** (3.18).

> **New in 1.33.0 — a rail that names its items, a link in a field's label row, chips to choose with.** `<glk-tab-bar rail="labels">` keeps each label under its icon; `slot="leading"` takes a mark and the accessory before the items, `slot="trailing"` a foot such as the account, and with `floating` and `dock` the rail is a full-height pane of its own glass at that edge. `<glk-tab-accessory show-label>` names itself under the capsule. `<glk-input>`, `<glk-textarea>` and `<glk-select>` take a link such as "Forgot password?" in `slot="label-end"`, reached by the keyboard after the field. `<glk-badge size="md">` is a 36px chip with a 44px tap target. GlassKit 1.33.0 adds `--gl-tab-bar-icon-size`, `--gl-tab-bar-item-radius` and `--gl-tab-bar-active-weight`, and tab bar items no longer glide when the layout switches. **Where a project wraps a floating bar to make a rail with a mark and an accessory, positions a link absolutely over a field's label, bends `--gl-space-2xs` or `--gl-font-size-xs` to enlarge chips, or overrides `--gl-radius-full` on a tab bar, replace that** (3.3, 3.5, 3.12).

---

## 0. Building an application: Hybrids, and views that move

Two defaults for every application with GlassKit (since 1.52.0). Leave one only where the project has decided otherwise.

### Hybrids draws it

Without a framework in the project, take [Hybrids](https://hybrids.js.org): it is small, draws from state, needs no build step (npm, or an import map), and `<glk-*>` elements are plain HTML in its templates. It brings hooks for View Transitions, `html.transition` and `router(…, { transition: true })`, which the motions here fit. A project with React, Vue, Svelte or a renderer of its own keeps it: everything below works there as well, with `transition()` itself.

### Every change of view moves

A view that is swapped hard leaves one searching. Motion says where one is going, and where the way back leads. So whenever code you write or touch changes what an area shows, put the change into `transition()`, or, with Hybrids, call `move()` before the state changes. Which one:

| What changes | Kind | Give it |
|---|---|---|
| Another area of the app, another tab, another filter or view of the same data | `rise` | `area` — several at once as an array, a list and the letter beside it |
| Into a page of the settings, the next step; and out again | `forward`, `back` | `area` |
| A row, a card or a tile opens what it stands for; and closes | `open`, `close` | `area`, `card`, `then`; `data-glk-part` on what is the same in both, the avatar, the title |
| The sidebar folds to its icons and back, a detail column or an inspector opens or closes beside the content | `resize` | `parts`, the parts of the layout |
| A card grows or folds, a message in a conversation, and what stands below it moves along | `resize` | `parts`, the cards one by one, a screen or two of them |
| The theme, the accent colour | `fade` | nothing; `<glk-theme-toggle>` does it by itself |

No `transition()` for what moves by itself: a sheet, a dialog, a menu, a popover, a toast, a row that is swiped away (3.46), an item that is sorted (3.37), the drop of a tab bar (`droplet`).

```js
import { transition } from '@jungherz-de/glasskit-elements/transition.js';   // with the <script> bundle: GlassKitElements.transition

transition('rise', () => showArea(name), { area });
transition('open', () => showMail(id), { area, card: row, then: () => area });
transition('close', () => showList(), { area, card: area, then: () => rowOf(id) });
transition('resize', () => { bar.rail = 'labels'; }, { parts: [bar, main, aside] });
transition('resize', () => { aside.hidden = true; }, { parts: [bar, main, aside] });
transition('resize', () => { message.toggleAttribute('data-open'); }, { parts: [...conversation.children] });
transition('fade', () => { document.documentElement.style.setProperty('--gl-color-primary', color); });
```

### With Hybrids

Copy `moving.js` into the project. `move()` says what is coming, the state changes, and the render that follows moves; every other render paints at once.

```js
// moving.js: transition() for Hybrids, on top of its own html.transition
import { html } from 'hybrids';
import { prepare } from '@jungherz-de/glasskit-elements/transition.js';

let next = null, waiting = null;

// Before the state changes: move('open', { area, card: row, then: area })
export const move = (kind, options) => { next = prepare(kind, options) ?? next; };

// On the root element: html`…`.use(moving). Only the render after move() moves, every other one paints at once.
export const moving = paint => (host, target) => {
  const run = () => paint(host, target);
  if (waiting) { waiting = run; return; }
  const now = next;
  next = null;
  if (!now) { run(); return; }
  waiting = run;
  html.transition(() => { waiting(); waiting = null; now.painted(); })(host, target);
  now.follow(html.transition.instance);
};
```

A whole application, to start from: areas in a sidebar that folds, a row that grows into its mail and folds back, a swipe that deletes, a theme that blends.

```js
import { define, html } from 'hybrids';
import '@jungherz-de/glasskit-elements';
import { move, moving } from './moving.js';

const MAILS = [
  { id: 'a1', from: 'Anna Berg', subject: 'Lunch on Friday?', text: 'The place by the river, at noon.' },
  { id: 'b2', from: 'Jonas Reuter', subject: 'Samples for the front desk', text: 'Oak or ash, both are on their way.' },
];
const main = () => document.querySelector('main');
const rowOf = id => document.getElementById(`mail-${id}`);

// Say what is coming, then change the state: the render that follows moves.
const show = area => host => { move('rise', { area: main }); host.area = area; host.open = ''; };
const open = (host, { currentTarget: row }) => { move('open', { area: main, card: row, then: main }); host.open = row.dataset.id; };
const back = host => { const { open: id } = host; move('close', { area: main, card: main, then: () => rowOf(id) }); host.open = ''; };
const fold = host => { move('resize', { parts: () => [document.querySelector('glk-tab-bar'), main()] }); host.narrow = !host.narrow; };
const swiped = (host, { target }) => { host.mails = host.mails.filter(({ id }) => id !== target.dataset.id); };

const list = ({ mails }) => html`
  <h1>Inbox</h1>
  <glk-list onglk-swiped="${swiped}">
    ${mails.map(({ id, from, subject }) => html`
      <glk-list-item id="mail-${id}" data-id="${id}" title="${from}" subtitle="${subject}" interactive leading-lg onclick="${open}">
        <glk-avatar slot="leading" data-glk-part="avatar">${from.slice(0, 2)}</glk-avatar>
        <glk-swipe-action slot="end" value="delete" label="Delete" tone="error"></glk-swipe-action>
      </glk-list-item>
    `.key(id))}
  </glk-list>
`;
const letter = ({ mails, open: at }) => {
  const { from, subject, text } = mails.find(({ id }) => id === at);
  return html`
    <glk-button variant="tertiary" size="sm auto" onclick="${back}">Back</glk-button>
    <header>
      <glk-avatar data-glk-part="avatar">${from.slice(0, 2)}</glk-avatar>
      <h1 data-glk-part="title">${from}</h1>
    </header>
    <glk-card><strong>${subject}</strong><p>${text}</p></glk-card>
  `;
};
const settings = () => html`<h1>Settings</h1><glk-theme-toggle></glk-theme-toggle>`;

export default define({
  tag: 'mail-app',
  area: 'mail',
  open: '',
  narrow: false,
  mails: (host, value) => value ?? MAILS,
  render: {
    shadow: false,
    value: host => html`
      <div class="glass-bg app">
        <glk-tab-bar orientation="vertical" droplet label="Areas" rail="${host.narrow ? 'labels' : null}">
          <glk-tab-item label="Mail" active="${host.area === 'mail'}" onglk-tab-select="${show('mail')}"></glk-tab-item>
          <glk-tab-item label="Settings" active="${host.area === 'settings'}" onglk-tab-select="${show('settings')}"></glk-tab-item>
        </glk-tab-bar>
        <main>
          <glk-button variant="tertiary" size="sm auto" onclick="${fold}">Sidebar</glk-button>
          ${host.area === 'settings' ? settings() : host.open ? letter(host) : list(host)}
        </main>
      </div>
    `.use(moving),
  },
});
```

```html
<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>Mail</title>
  <!-- GlassKit's stylesheet: .glass-bg, the look of the motions, the height of an app on the home screen -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@jungherz-de/glasskit@1.52/glasskit.min.css">
  <style>
    body { margin: 0; }
    .app { box-sizing: border-box; display: grid; grid-template-columns: auto minmax(0, 1fr); height: 100dvh; min-height: 0;
      padding: env(safe-area-inset-top) env(safe-area-inset-right) 0 env(safe-area-inset-left); }
    main { overflow: auto; padding: 24px; }
    header { display: flex; align-items: center; gap: 12px; }
  </style>
  <!-- without a build step: Hybrids from npm or your own server, the elements from the CDN -->
  <script type="importmap">{ "imports": {
    "hybrids": "/node_modules/hybrids/src/index.js",
    "@jungherz-de/glasskit-elements": "https://cdn.jsdelivr.net/npm/@jungherz-de/glasskit-elements@1.52/dist/glasskit-elements.esm.js",
    "@jungherz-de/glasskit-elements/transition.js": "https://cdn.jsdelivr.net/npm/@jungherz-de/glasskit-elements@1.52/dist/components/transition.js"
  } }</script>
  <script type="module" src="./mail-app.js"></script>
</head>
<body>
  <mail-app></mail-app>
</body>
</html>
```

With the **router of Hybrids** the way in and the way back need no line at all: `router(Home, { transition: true })`, `.use(html.transition)` on the root element, and the class `glass-view` on the box that changes, one at a time, best on the `.glass-bg` itself, so the glass has its ground with it.

### On the home screen

Many an application ends up on the home screen of a phone. With these lines in its head, beside `viewport-fit=cover` above, it opens without the browser's bars and reaches from edge to edge, behind the status bar and the home indicator:

```html
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link rel="manifest" href="app.webmanifest">   <!-- with "display": "standalone": GlassKit knows an installed app by it -->
```

- **The height is GlassKit's (since 1.52.1).** An app shell of `height: 100dvh` or `100%`, or `.glass-bg` alone, fills the screen, with `glasskit.css` on the page. No `100vh` for an installed app and no measuring by script: `100vh` reaches below the screen's edge under a status bar that is not translucent.
- **What is fixed or opens at an edge keeps clear by itself:** `<glk-tab-bar>`, `<glk-tab-dock>`, `<glk-sheet>`, `<glk-modal>`, `<glk-toast>`, menus, popovers and tooltips.
- **The head of the page is yours,** as in the example: below `env(safe-area-inset-top)`, and 12px or more further down. iOS 27 blurs the page down to about 30px below a translucent status bar, and a title right under it is soft.

### Rules

- **All of the change belongs into it:** what is new on the page before `update()` is called, or before `move()`, stands in the old picture already, and there is nothing to move. Set the scroll position in `update()` too. It may return a promise; keep it short, load the data before.
- **Nothing may depend on the motion.** Without View Transitions, with `prefers-reduced-motion`, in a tab nobody sees and while another one still runs, `update()` is called and nothing moves. No timer that waits for the end; `await transition(…)` is there for what comes after.
- **The glass stays glass by itself:** what moves takes the ground of the page along, `.glass-bg` around it with its colours or its photo. A photo drawn by a layer of its own behind the page gets the class `glass-ground`.
- **Do not** leave a `view-transition-name` on an element, it cuts the glass inside off from the page; do not write keyframes of your own for a change of view; do not animate the width of a sidebar with a CSS transition, take `resize`; do not fade or filter a wrapper around glass.
- **Back by gesture or button:** on `popstate` with `event.hasUAVisualTransition` Safari has shown the change already. Change the page without `transition()` then.
- **Lists: note in `glk-swipe`, do in `glk-swiped`.** The first comes while the row still leaves; a render that takes it out there cuts its motion short.
- **When you bring this into an existing project,** look for: a handler that sets the state of the view and nothing else, `display` or `hidden` switched on a whole pane, `document.startViewTransition()` called by hand, `@keyframes` for views, a sidebar that jumps between two widths, a theme switched by setting `data-theme`. Each becomes one line. Leave what the elements do by themselves.
- **In tests** emulate reduced motion (`page.emulateMedia({ reducedMotion: 'reduce' })`): every change is there at once. With motion, wait until `<html>` has no `data-glass-view`.

---

## 1. Setup & Boilerplate

### Installation

```bash
npm install @jungherz-de/glasskit-elements @jungherz-de/glasskit
```

Peer dependency `@jungherz-de/glasskit >=1.52.1` is required: each release of the elements is built against the GlassKit release of the same number, and its additions need that release's classes. Of the older ones, 1.32.0 brings the tab bar's sidebar, rail, top and side-dock layouts, the droplet's y axis and timing tokens, the top-layer popover and the classes behind the tooltip, menu, tree, breadcrumbs, table and sorting, 1.26.0 brings `--gl-color-primary-text` and `--gl-tab-bar-active-color` for primary-coloured text, 1.25.0 the tint surface preset and the toggle, radio and field tokens, 1.24.0 the solid surface preset behind `data-surface`, 1.23.0 lets list text wrap app-wide through tokens, 1.22.2 hands a click on a disabled control in an input affix to the field, 1.22.1 lets date and time fields shrink in narrow columns, 1.22.0 brings the input affixes behind the `prefix` / `suffix` slots, 1.21.2 gives disabled controls their look, 1.21.1 keeps the controls' state on paper, 1.21.0 brings the density tokens behind `data-density`, 1.20.0 the rules the elements build on since then (the dialog overlay, hidden list slots, empty control labels, control inputs on top); 1.9.0 is the release that made the stylesheet splittable, which is what lets document-level branding reach the elements at all.

### Import (ES modules)

```js
// Full bundle — registers all 58 elements
import '@jungherz-de/glasskit-elements';

// Named imports (for direct references to constructor classes)
import { GlkButton, GlkModal } from '@jungherz-de/glasskit-elements';

// Per-component import (since 1.7.0) — registers just this element
import '@jungherz-de/glasskit-elements/components/glk-button.js';

// …or with the constructor class
import { GlkButton } from '@jungherz-de/glasskit-elements/components/glk-button.js';

// The elements' own words in another language (since 1.45.0); the bundle exports setWords as well
import { setWords } from '@jungherz-de/glasskit-elements/words.js';
```

Every element has its own entry at `components/glk-{name}.js`; they import `./base.js` and leave `@jungherz-de/glasskit/glasskit-styles.js` external (bundler or import map resolves it). Importing one pulls that file plus `base.js` and `words.js` (~46 KB, shared by all of them) and GlassKit's `glasskit-styles.js` (~294 KB, resolved once by your project) rather than the 703 KB full bundle; several imports share both. Since 1.32.0 the elements with panels in the top layer and the sortable ones also share a module of their own in `components/shared/` (the placement of panels, drag and drop), which their files import, and since 1.47.0 those that draw rows share the one that keeps their nodes. Each module registers its custom element as a side effect, so a bare `import '…'` is enough.

### CDN

```html
<script src="https://cdn.jsdelivr.net/npm/@jungherz-de/glasskit-elements/dist/glasskit-elements.min.js"></script>
```

Note: the elements bundle the GlassKit component rules via `adoptedStyleSheets`, and put the token defaults on the document themselves. You do **not** need to load `glasskit.css` separately — but do load it if you also use plain `.glass-*` markup outside the elements, and for `<glk-table>` (since 1.32.0): its table stays in the page, so the rows take their look from the page's `glasskit.css`.

### Minimal template

```html
<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@jungherz-de/glasskit@1.52/glasskit.min.css">
  <script src="https://cdn.jsdelivr.net/npm/@jungherz-de/glasskit-elements/dist/glasskit-elements.min.js"></script>
</head>
<body>
  <div class="glass-bg">
    <glk-title>Hello GlassKit</glk-title>
    <glk-card>
      <p>Welcome!</p>
    </glk-card>
  </div>
</body>
</html>
```

The outer `.glass-bg` gives the page its aurora background; it is GlassKit's class, so `glasskit.min.css` is on the page. Inside the shadow roots, each element carries its own glass styling.

### Theme

```html
<html data-theme="dark">  <!-- or "light" -->
```

```js
function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute('data-theme') || 'dark';
  html.setAttribute('data-theme', current === 'dark' ? 'light' : 'dark');
}
```

A single module-level `MutationObserver` watches `data-theme` on `<html>` and syncs every live GlassKit Element instance — you never set `data-theme` on individual elements.

### Density

```html
<html data-theme="dark" data-density="compact">
```

Denser controls for admin screens, desktop layouts and narrow forms: fields and buttons 40px instead of 52 and 56, smaller toggles, checkboxes and radios, denser list rows and modal actions. Since GlassKit 1.42.0 the compact density also reaches `<glk-pill>` and `<glk-theme-toggle>`, 40px instead of 46 (`--gl-pill-size`), and `<glk-segmented>`, a row of about 32px as with `size="sm"`, where it kept 42 and 44px. Without the attribute nothing changes; `removeAttribute('data-density')` switches back at runtime. The sizes are GlassKit's density tokens (GlassKit 1.21.0 or later), so they reach every shadow root by inheritance, and a project's own values do too (`[data-density='compact'] { --gl-btn-height: 36px; }`); with `data-glk-defaults="off"` the preset comes from `glasskit.css` on the page, like every other token. The same observer mirrors `data-density` onto each element's theme wrapper — set it on `<html>` only, never on individual elements. A project that wants the pill and the segmented control as before in the compact density sets `--gl-pill-size: 46px`, `--gl-segmented-padding: 4px`, `--gl-segmented-item-padding: 8px 14px` and `--gl-segmented-icon-item-size: 34px` in its `[data-density='compact']` block.

### Solid and tint surfaces (since 1.24.0)

```html
<html data-theme="dark" data-surface="solid">
```

Opaque surfaces without blur and gloss, for admin screens, forms on a plain background and designs without glass: every surface in the colour the glass shows over the theme's middle background. Without the attribute nothing changes; `removeAttribute('data-surface')` switches back at runtime. It is GlassKit's solid surface preset (GlassKit 1.24.0 or later): tokens only, so it reaches every shadow root by inheritance, and a project's own values do too (`[data-surface='solid'] { --gl-surface-2: … }`); with `data-glk-defaults="off"` it comes from `glasskit.css` on the page. The observer mirrors `data-surface` onto each element's theme wrapper, like `data-theme` and `data-density`, so a rule keyed on it (a subclass's `hostStyles`) matches inside the shadow root — set it on `<html>` only.

On a page with a background of its own — a brand colour, a photo — `data-surface="tint"` (since 1.25.0, GlassKit 1.25.0) makes the surfaces in the flow see-through tints of the text colour instead, nothing blurred. What lies over other content keeps the solid values inside the shadow roots too: the panels of `<glk-modal>`, `<glk-sheet>`, `<glk-popover>`, `<glk-menu>`, `<glk-toast>` and the tab bars, with the fields inside them, and the secondary button. The wrapper mirrors the value like `solid`. A label left empty in `<glk-input>`, `<glk-select>` or `<glk-textarea>` takes no room since GlassKit 1.25.0, and the new GlassKit tokens (`--gl-blur-overlay`, `--gl-toggle-track-bg*`, `--gl-radio-*`, `--gl-textarea-field-sizing`, `--gl-input-picker-icon`) reach the elements by inheritance.

**Reduced transparency (since 1.45.0, GlassKit 1.45.0).** A reader who asked the system for less transparency — "Reduce transparency" on macOS, "Transparency effects" off on Windows — gets the solid surfaces by itself: GlassKit answers `prefers-reduced-transparency: reduce` in its token defaults, so every element follows by inheritance, in both themes, and a page with `data-surface="tint"` turns solid too. `data-surface="glass"` on `<html>` keeps the glass, for a page that answers the setting itself. A page with a background of its own sets `--gl-color-bg-mid` to it: the opaque surfaces are mixed over that colour. With `data-glk-defaults="off"` the rule comes from `glasskit.css` on the page. Chrome and Edge know the setting, Firefox behind a preference, Safari not. **Do not** write a media query of your own for it.

### Printing (since 1.21.1)

Print dialogs leave out backgrounds by default; with GlassKit 1.21.1 the parts that carry a state keep their colours on paper, inside the elements too (`print-color-adjust: exact` in GlassKit's `@media print` rule — the component sheet reaches the shadow roots). A dark page prints light text and surfaces on white paper; for pages meant to be printed, switch to the light theme around printing — the elements follow `data-theme` as always:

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

---

## 2. Core Concepts

| Concept | Summary |
|---|---|
| Tag prefix | `glk-*` (analogous to the `glass-*` CSS prefix) |
| Rendering | Shadow DOM (`mode: 'open'`) with `adoptedStyleSheets` |
| Stylesheet sharing | GlassKit's `componentsSheet` is the same `CSSStyleSheet` object in every element — no CSS duplication. Token declarations live on the document, not in the shadow roots |
| Theme sync | Global MutationObserver on `<html data-theme>`, `<html data-density>` and `<html data-surface>` (since 1.24.0) |
| Events | Custom `glk-*` events, `bubbles: true, composed: true` — except the state events `glk-open`, `glk-close`, `glk-closed`, which stay at the element (since 1.35.0). Native `input` arrives from the browser, once per key (since 1.36.0) |
| Form participation | `GlkFormElement` uses `ElementInternals` (`static formAssociated = true`): value, reset and — since 1.20.0 — the inner field's validity |
| Focus | Form elements with one field delegate focus (since 1.20.0): `element.focus()`, a click on the label, a `<label for>` land in the field; since 1.45.1 `focus()` also does from a button, a menu or a link in one of the field's own slots (3.12). Since 1.33.2 `<glk-button>`, `<glk-pill>`, `<glk-tab-item>` and `<glk-tab-accessory>` delegate it to their button or link, `autofocus` included, and elements with several controls hand `focus()` to the one Tab reaches: the chosen option of `<glk-segmented>`, the tab-stop day of `<glk-calendar>` and `<glk-date-strip>`, the choose button of `<glk-image-picker>`, the trigger of `<glk-accordion-item>`, the row of an interactive or sortable `<glk-list-item>`, the button of an interactive `<glk-badge>` |
| Disabled | Form elements follow their own `disabled` and a `<fieldset disabled>` around them, as native controls do (since 1.22.3); the `disabled` property reflects the attribute |
| API style | Declarative HTML attributes + reflected JS properties |
| Words | What an element writes itself ("Close", "Previous month") is English until `setWords()` sets it for the page's language, once for all elements (since 1.45.0); an attribute on the element still wins |
| Roles on the host | `<glk-menu-item>`, `-separator`, `-group`, `<glk-tree>` and `<glk-tree-item>` carry their role and states on the element itself through `ElementInternals` (since 1.32.0), so the items are the menu's and the tree's own children across the slots; `<glk-progress>` is the progress bar with its values (since 1.33.2) |
| Panels | `<glk-popover>`, `<glk-tooltip>`, `<glk-menu>` and the "…" of `<glk-breadcrumbs>` open in the top layer (popover API) since 1.32.0: above every stacking context, outside every box that clips, placed next to their control — flipped and shifted at the viewport's edges, kept there while the page scrolls. They need the popover API: Chrome 114, Safari 17, Firefox 125 |

Custom properties (`--gl-*`) defined on `:root` or `<html>` pass through shadow boundaries by inheritance, so custom theming works with a single global stylesheet.

### Building your own element (since 1.14.0)

`GlkElement` and `GlkFormElement` are exported — from the bundle (`import { GlkElement } from '@jungherz-de/glasskit-elements'`), from the stable subpath `@jungherz-de/glasskit-elements/base.js` (the very module the components import, so `instanceof GlkElement` holds across both), and as `GlassKitElements.GlkElement` from the CDN `<script>` bundle. A subclass inherits the whole setup: open shadow root with GlassKit's stylesheet adopted (`.glass-*` classes work inside), the theme wrapper following `data-theme` and `data-density`, listeners re-armed when the element moves, `emit()` for bubbling, composed events.

```js
class DemoCounter extends GlkElement {
  static get observedAttributes() { return ['count']; }
  render() {                       // build into this._wrapper
    this._btn = this.createElement('button', ['glass-btn', 'glass-btn--secondary', 'glass-btn--sm', 'glass-btn--auto']);
    this._wrapper.appendChild(this._btn);
  }
  setupEvents() {                  // runs on every connect
    this._onClick = () => { this.count += 1; this.emit('demo-count', { count: this.count }); };
    this._btn.addEventListener('click', this._onClick);
  }
  teardownEvents() { this._btn?.removeEventListener('click', this._onClick); }   // every disconnect
  onAttributeChanged() { this._btn.textContent = `Clicked ${this.count}×`; }      // after first render
  get count() { return Number(this.getAttribute('count')) || 0; }
  set count(v) { this.setAttribute('count', v); }
}
customElements.define('demo-counter', DemoCounter);
```

Which import to take depends on how the elements are loaded, and mixing them is the one mistake to avoid: the `<script>` / ESM **bundle** carries its own copy of `GlkElement`, so a subclass built on `base.js` next to it is a different class — `instanceof` fails across the two, and the GlassKit stylesheet lives twice. Bundle loaded → take `GlassKitElements.GlkElement` or `import { GlkElement } from '@jungherz-de/glasskit-elements'`. Per-component files loaded → `base.js`, which the components import themselves. The per-component files leave `@jungherz-de/glasskit/glasskit-styles.js` external, so a bundler resolves it from `node_modules` and an import-map project maps it to the one copy it already loads for its own elements.

Rules for a subclass: build only inside `this._wrapper` (it carries `data-theme`, and `data-density` while `<html>` has one); keep listeners in `setupEvents()` / `teardownEvents()`, never in `render()`, or a moved element loses them; use `emit()` instead of `dispatchEvent()` so the event bubbles and crosses the shadow boundary — `emit(name, detail, { cancelable: true })` lets a listener call `preventDefault()`, and `emit()` returns `false` then (since 1.19.0); return `true` from `static get displayInline()` for inline elements; set `static get observesLightDom()` to `true` and implement `projectLightDom()` when copying light-DOM children into the shadow tree. `GlkFormElement` adds `setFormValue()`, `setValidity()`, `resetValue()` / `restoreValue()`, a `disabled` property and `static formAssociated = true`. Override `applyDisabled(disabled)` to disable your native controls (since 1.22.3): it runs after the first render and whenever the element's own `disabled` or a `<fieldset disabled>` around it changes — no fieldset reaches into the shadow root by itself.

### Light-DOM children (since 1.12.0)

Most elements project children through a real `<slot>`, which is live by definition.
Three copy them into the shadow tree instead, because GlassKit's CSS has to reach
them: `<glk-select>` (its `<option>`s), `<glk-tab-item>` (its `<svg>`) and
`<glk-modal>` (its `[slot="actions"]` buttons).

Those copies are now kept in step by a `MutationObserver`, so swapping the children
— by hand or through a framework — updates the rendered element. Before 1.12.0 the
copy was made once on the first frame and then silently went stale.

Since 1.28.0 the observer also watches the children's attributes. A framework that binds only `disabled` (hybrids, lit, Vue) used to leave the copy behind: a modal action that started disabled stayed disabled in its copy and never forwarded the click. `<glk-tab-item>` has `slot="icon"` since 1.28.0 for icons that are not inline SVG; with a slotted icon nothing is copied.

Since 1.32.0 `<glk-breadcrumbs>` draws its path from its `<glk-breadcrumb>` children the same way, kept in step by the observer. `<glk-table>` copies nothing: it works on the native `<table>` in its light DOM — adds sort buttons, `aria-sort`, `data-label` and its classes, and with `selectable` a first cell with a checkbox in every row (since 1.42.0) — so the table stays in the page, styled by the page's `glasskit.css`.

If you ever need to force it, `element.refresh()` re-runs the copy immediately.
There should be no reason to reach into `element.shadowRoot`.

### Setting the same data again (since 1.47.0)

Pages that draw from state set their properties on every render: a new array with the same entries, the same title once more. The elements take over what differs and leave the rest: a part whose entry is still there keeps its node, and the entries are told apart by their `value`, `id`, date or label. So a render that falls between press and release takes no click away, the focus stays where it is, the "+n" of a day in `<glk-month>` stays open, and the highlighted suggestion stays highlighted. It is the same with one entry more or less, or in another order: an extra option of a `<glk-segmented>`, a third action of a `<glk-modal>`, one level further in `<glk-breadcrumbs>`, a month that moves on in `<glk-columns>`, a new part of a `<glk-distribution>`. Before, a list was drawn anew each time; the pressed row was gone at the release, and the browser gave the click to nobody. In Safari a replaced text was enough.

An entry that really goes while it is pressed still chooses nothing. If the option of a `<glk-segmented>` that has the focus goes, the chosen one has it, and Tab goes on from there. **Do not** hold data back while a list is open, compare arrays before setting them, or listen to `pointerdown` instead of the element's event. In elements of your own do the same: key the rows, and write a text into the text node that is there (`node.firstChild.data = …`) instead of `textContent`.

### Moving an element (since 1.12.0)

Moving a `<glk-*>` element in the DOM disconnects and reconnects it. Its event
listeners and its theme-sync registration are re-armed on every connect, so it keeps
working. Before 1.12.0 they were torn down on disconnect and never restored: the
element still looked right but no longer fired events.

An element that was out of the document while `data-theme` or `data-density` changed on `<html>` catches up when it is connected again (since 1.21.0); before, its wrapper kept the old value — and since 1.20.0 that value also sets the `color-scheme` of the native parts inside.

### The elements' own words (since 1.45.0)

Dates and figures follow the page's language by themselves (`Intl`, by the `lang` around the element). The words an element writes itself — "Close", "1–50 of 1,238", "Previous month", "Show password" — are English until the page sets them, once per language:

```js
import { setWords } from '@jungherz-de/glasskit-elements';   // with the <script> bundle: GlassKitElements.setWords

setWords('de', {
  close: 'Schließen',
  pager: { range: '{from}–{to} von {total}', prev: 'Vorige Seite', next: 'Nächste Seite' },
});
```

- **Which word counts:** the attribute on the element (`close-label`, `range-label` …), else the page's word for the language around the element — its `locale`, the nearest `lang`, the browser's —, else English. Words for `de` serve `de-AT` too, those for `de-AT` come before them. `setWords('en', …)` rewords the English.
- **When:** at any time and in steps. Each call adds to the words set before, `null` takes a word back, and elements that are on the page follow, as they do when `<html lang>` changes. A `lang` further down is read at the element's next change. To have the words in the very first rendering, set them before the elements are defined: `@jungherz-de/glasskit-elements/words.js` exports `setWords` and defines no element.
- **Places** in braces keep their English names: `'{count} weitere'`. A word that does not exist is named in the console and left out.
- **What a page says itself stays its own:** labels, titles, hints, options.

Every word, with its English text — translate the values, keep the keys:

```js
setWords('…', {
  actions: 'Actions', close: 'Close', copy: 'Copy', copied: 'Copied', reveal: 'Show password', current: 'current',
  done: 'done', other: 'Other', denied: 'denied', inherited: 'inherited', more: '{count} more',
  breadcrumbs: { label: 'Breadcrumb', more: '{count} more levels', moreOne: '{count} more level' },
  calendar: { prev: 'Previous month', next: 'Next month' },
  presets: {   // <glk-calendar presets>
    today: 'Today', yesterday: 'Yesterday', 'last-7': 'Last 7 days', 'last-30': 'Last 30 days', 'last-90': 'Last 90 days',
    'this-week': 'This week', 'last-week': 'Last week', 'this-month': 'This month', 'last-month': 'Last month',
    'this-year': 'This year', 'last-year': 'Last year',
  },
  chipField: {
    added: '{label} added', removed: '{label} removed', remove: 'Remove {label}', count: '{count} chosen',
    required: 'Choose at least one', empty: 'No match', create: 'Create “{text}”',
  },
  filePicker: {
    label: 'Drop a file here', choose: 'Choose a file', retry: 'Choose another file',
    wrong: 'This file is of a kind that cannot be taken here.',
    labelMany: 'Drop files here', chooseMany: 'Choose files', retryMany: 'Choose other files',   // with multiple, since 1.47.0
    wrongMany: 'These files are of a kind that cannot be taken here.',
    files: '{count} files', skipped: 'Not taken: {names}',
  },
  imagePicker: { choose: 'Choose', change: 'Change', remove: 'Remove', wrong: 'The file is not of a kind this picker takes.' },
  month: {   // the keys of labels
    prev: 'Previous month', next: 'Next month', prevWeek: 'Previous week', nextWeek: 'Next week',
    today: 'Today', view: 'View', month: 'Month', week: 'Week', more: '{count} more on {date}',
    items: '{count} items', item: '1 item', none: 'no items', before: 'previous month', after: 'next month',
  },
  pager: {
    label: 'Pages', range: '{from}–{to} of {total}', approx: 'more than {total}', jump: 'Go to page',
    size: '{n} per page', prev: 'Previous page', next: 'Next page', page: 'Page {page}',
  },
  split: { rail: 'Navigation', aside: 'Details' },
  table: { select: 'Select {row}', selectAll: 'Select all rows', rank: 'sort key {rank}, ascending|sort key {rank}, descending' },
  themeToggle: { label: 'Theme', light: 'Light', dark: 'Dark', auto: 'Auto' },
  tree: { loadError: 'Could not load.' },
  sort: {   // the keys of messages on a sortable list or tree, 3.37
    roleDescription: 'sortable',
    instructions: 'Press Space to pick up. Arrow keys move it, Space drops it, Escape cancels.',
    pickedUp: '{label}, picked up. Position {position} of {size} in {container}.',
    moved: 'Position {position} of {size}.', into: 'Into {container}, position {position} of {size}.', onto: 'Onto {container}.',
    dropped: '{label} dropped.', cancelled: 'Move cancelled, {label} is back at position {position} of {size}.',
    list: 'list', tree: 'tree',   // a list or a tree without a name
  },
});
```

The German list, ready to copy, is in the [German docs](https://glasskit-elements.jungherz.com/de/docs.html#words). **Do not** repeat `…-label` attributes on every element for a language; keep them for the one element that says something else.

### Branding (since 1.9.0)

Override `--gl-*` tokens anywhere in the document — a brand stylesheet, a `<style>` block,
inline on `<html>`. Every `<glk-*>` element inherits them:

```css
/* brand.css, loaded after glasskit.css */
:root, [data-theme='dark'] { --gl-color-primary: #2e9e8f; }
[data-theme='light']       { --gl-color-primary: #21786d; }
```

No JavaScript, no `::part`, no per-element setup. Both `.glass-btn--primary` in the
document and `<glk-button variant="primary">` end up the same color.

**Primary as text (since 1.26.0, GlassKit 1.26.0).** Text and line icons in the primary take `--gl-color-primary-text`, which defaults to the primary: the icon and label of the active `<glk-tab-item>`, `<glk-list-item variant="accent">`, the value of `<glk-range>`, the primary action of `<glk-modal>` (`.glass-modal__action--primary`), and the trigger on hover and the chevron of an open `<glk-accordion-item>`. In the dark theme the text among them, the active tab's apart, takes `--gl-color-primary-on-glass`, the same with 55 % white, so that it reads 4.5:1 or more on the page and on glass (GlassKit 1.48.0); icons and lines keep `--gl-color-primary-text`. A brand that darkens its primary for white button text lightens the text in its dark theme without touching a button. Write the light rule after the dark one, because `:root` matches a page in the light theme too:

```css
:root, [data-theme='dark'] { --gl-color-primary-text: color-mix(in srgb, var(--gl-color-primary) 18%, #ffffff); }
[data-theme='light']       { --gl-color-primary-text: var(--gl-color-primary); }
```

`--gl-tab-bar-active-color` colours the icon and label of the active tab alone (unset → `--gl-color-primary-text`); glow and dot stay in the primary, the spotlight in `--gl-tab-bar-spotlight-color`. Both tokens are inherited into the shadow roots, with or without `glasskit.css` on the page.

**This did not work before 1.9.0.** Up to and including 1.8.0 every element adopted the
full GlassKit sheet, whose `[data-theme]` blocks matched the element's own theme wrapper
and re-declared all tokens inside the shadow root. A matching rule beats an inherited
value, so document-level overrides were silently ignored inside every component — while
the same override *did* apply to plain `.glass-*` markup, which made projects look
half-branded. Since 1.9.0 the elements adopt only the component rules.

**How the defaults get there.** Because the tokens no longer live in the shadow roots,
this module puts them on the document once, wrapped in `@layer glasskit-defaults`:

- Pages that never load `glasskit.css` still get styled elements, as advertised above.
- The layer loses to any ordinary stylesheet, so your brand file wins regardless of
  load order — and so does a linked `glasskit.css`, at identical values.
- It is appended to `document.adoptedStyleSheets`, never assigned, and only once even if
  several copies of the bundle are loaded.

If your app assigns `document.adoptedStyleSheets = [...]` wholesale at some later point,
re-append the existing entries rather than replacing them, or the defaults are lost.

**Only the tokens, not `color-scheme` (since 1.20.0).** GlassKit's token blocks also set `color-scheme`; on the document that switched the whole page to dark — unstyled text white, links light blue, native controls dark — on pages that never asked for GlassKit's theme. The layer now carries the `--gl-*` tokens only, and every element sets `color-scheme` on its own theme wrapper, so native parts inside it (a select's list, a date picker) match the element.

**Opting out.** The token names are global, so a component of the page that reads `var(--gl-…, fallback)` sees GlassKit's values. A page that declares the tokens itself, or wants them in part of the page only, switches the defaults off — the attribute is watched:

```html
<html data-glk-defaults="off">
```

The elements then inherit the tokens from `glasskit.css` or from a block of the page's own, for instance on a container around them.

### Passing icons (fixed in 1.10.0)

Pass an icon as a **direct child** — the `<svg>` itself, not wrapped:

```html
<glk-button><svg viewBox="0 0 24 24">…</svg>Save</glk-button>
<glk-list-item title="Download"><svg slot="leading" viewBox="0 0 24 24">…</svg></glk-list-item>
```

GlassKit sizes and strokes it. Requires GlassKit CSS >= 1.10.0: the icon rules are
descendant selectors (`.glass-btn svg`), and a slotted icon stays in the light DOM, so it
is no descendant of the shadow tree. 1.10.0 added a `::slotted()` twin to every such rule.
Before that, icons came out at their intrinsic size — `glk-button` icons filled the whole
container, list and status icons collapsed to 0×0.

**Wrapping the icon does not work and cannot be made to work:**

```html
<!-- the assigned node is the <span>; the <svg> inside is unreachable from the shadow root -->
<glk-list-item title="…"><span slot="leading"><svg …></svg></span></glk-list-item>
```

`::slotted()` only ever matches the assigned node, never inside it. If you must wrap,
size the icon yourself in your own stylesheet.

Your own rules keep precedence: for slotted content the outer tree wins over `::slotted()`
from the shadow tree, so `glk-list-item svg { width: 32px }` in your CSS still applies.
Note that `.glass-list__leading` is a fixed 28×28 flex container — enlarging only the icon
shrinks it back on the main axis; size the container too.

**In a primary button (GlassKit 1.45.0).** `<glk-button variant="primary">` draws its icons as lines, as the other variants do. Before, it filled them: a plus was not there, an arrow a small triangle. A solid icon — a play triangle, a brand mark — takes `class="glass-icon--fill"` on the `<svg>`; an svg with a `fill` attribute of its own other than `none` stays solid without it.

### CSS Parts (since 1.8.0)

Custom properties cover colors, but not layout. For that, the structural elements of the
container components are exposed as parts:

| Element | Parts |
|---|---|
| `<glk-card>` | `card` |
| `<glk-theme-toggle>` | `button` (since 1.41.0) |
| `<glk-list>` | `header`, `list`; `fold` (the button of a collapsible header), `count` (since 1.42.0) |
| `<glk-list-item>` | `item` (the row), `handle` (since 1.34.0); `title`, `subtitle`, `title-trailing`, `extra` (since 1.35.0); `leading`, `trailing` (since 1.36.0) |
| `<glk-swipe>`, and `<glk-list-item>` with a `<glk-swipe-action>` | `swipe-action` (the field), `swipe-icon`, `swipe-label`; `row` on `<glk-swipe>` (since 1.51.0) |
| `<glk-modal>` | `overlay`, `modal`, `header`, `body`, `footer` |
| `<glk-sheet>` | `overlay`, `sheet`, `title`, `body`, `actions`; `grip`, `head`, `eyebrow`, `leading`, `trailing`, `close` (since 1.35.0); `subtitle`, `close-icon` (since 1.36.0) |
| `<glk-accordion-item>` | `item`, `trigger`, `content`, `body` (since 1.30.0), `summary` (since 1.39.0) |
| `<glk-button>` | `button` (since 1.31.0) |
| `<glk-pill>` | `button` (since 1.42.0) |
| `<glk-segmented>` | `group`, `item`, `badge` (the last two since 1.31.0), `tooltip` (since 1.39.0) |
| `<glk-tab-bar>` | `nav` (since 1.32.0), `leading`, `trailing` (since 1.33.0) |
| `<glk-tab-item>` | `item` — the `<button>`, or the `<a>` with `href` (since 1.32.0); `badge` — the count or the dot (since 1.38.0) |
| `<glk-tab-accessory>` | `label` — the visible name with `show-label` (since 1.33.0) |
| `<glk-input>` | `box`, `prefix`, `suffix` (since 1.22.0), `label`, `label-end` (since 1.33.0), `counter` (since 1.37.0) |
| `<glk-textarea>` / `<glk-select>` | `label`, `label-end` (since 1.33.0); `counter` on `<glk-textarea>` (since 1.37.0); `field`, `box`, `actions`, `hint` on `<glk-textarea>` (since 1.42.0) |
| `<glk-avatar>` | `avatar`, `image` (since 1.37.0) |
| `<glk-badge>` | `badge` — the `<span>`, or the `<button>` with `interactive` (since 1.33.0) |
| `<glk-toggle>` / `<glk-checkbox>` / `<glk-radio>` | `track` / `box` / `circle`, and `label` (since 1.33.1) |
| `<glk-progress>` | `label`, `value`, `track`, `fill` (since 1.33.2) |
| `<glk-popover>` | `anchor` — the box around the trigger and the panel (since 1.42.0) |
| `<glk-tooltip>` | `tooltip` (since 1.32.0) |
| `<glk-menu>` / `<glk-menu-item>` | `menu` / `item` (since 1.32.0), `icon` — the box of the item's icon (since 1.42.0) |
| `<glk-tree>` / `<glk-tree-item>` | `tree` / `item`, `row`, `twisty`, `label`, `group` (since 1.32.0), `icon`, `handle` (since 1.34.0) |
| `<glk-breadcrumbs>` | `nav`, `list`, `crumb`, `current`, `overflow` (since 1.32.0) |
| `<glk-table>` | `wrap`, `empty` (since 1.32.0) |

```css
glk-card::part(card) { border-radius: 8px; }
glk-modal::part(footer) { justify-content: flex-start; }
```

Note that `height: 100%` on a part only resolves if the host gives it something definite
to resolve against. A host stretched by a grid keeps `height: auto`, which is why
`<glk-card fill>` makes the host a grid instead.

---

## 3. Element Catalog (58 elements)

### 3.1 `<glk-nav>`

Horizontal navigation bar — flex container. Typically holds `<glk-pill>` buttons.

```html
<glk-nav>
  <glk-pill label="Back" onclick="history.back()">
    <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
  </glk-pill>
  <glk-pill label="Settings">
    <svg viewBox="0 0 24 24">...</svg>
  </glk-pill>
</glk-nav>
```

No attributes. Default slot for children.

---

### 3.2 `<glk-pill>`

Circular icon button: 46×46 px, 40px in the compact density; `--gl-pill-size` sets any other size (since 1.42.0).

```html
<glk-pill label="Back">
  <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
</glk-pill>
```

| Attribute | Type | Description |
|---|---|---|
| `label` | String | `aria-label` for accessibility |
| `disabled` | Boolean | Disabled state |

Default slot: icon SVG (24×24).

Events: `glk-click` when clicked. Part: `button`, the native button inside (since 1.42.0).

`aria-expanded`, `aria-haspopup` and `aria-pressed` set on the element are handed on to the native button inside (since 1.20.0) — `<glk-popover>` sets `aria-expanded` on its trigger.

**Its size (since 1.42.0, needs GlassKit 1.42.0).** GlassKit's `--gl-pill-size` sizes the pill, set on the element or around it: a toolbar of 36px buttons sets it once, and every pill in it follows; `<glk-theme-toggle>` takes it too. The compact density sets 40px. Before, the pill was a fixed 46px, under `data-density="compact"` as well, and its button had no part.

```html
<div class="toolbar" style="--gl-pill-size: 36px">
  <glk-pill label="Undo"><svg viewBox="0 0 24 24">…</svg></glk-pill>
  <glk-pill label="Redo"><svg viewBox="0 0 24 24">…</svg></glk-pill>
</div>
```

---

### 3.3 `<glk-tab-bar>` + `<glk-tab-item>`

Fixed bottom navigation. Requires `.glass-bg--has-tab-bar` on the outer background to reserve padding. The same bar is also a sidebar, an icon rail or a top bar (since 1.32.0, see "Sidebar, rail, top bar and side dock" below).

```html
<div class="glass-bg glass-bg--has-tab-bar">
  <!-- page content -->
  <glk-tab-bar>
    <glk-tab-item label="Home" active>
      <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
    </glk-tab-item>
    <glk-tab-item label="Search">
      <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/></svg>
    </glk-tab-item>
    <glk-tab-item label="Profile" badge="3">
      <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/></svg>
    </glk-tab-item>
  </glk-tab-bar>
</div>
```

**`<glk-tab-bar>`** — container.

| Attribute | Type | Description |
|---|---|---|
| `static` | Boolean | Switches from `position: fixed` to `position: relative` (useful for docs / previews) |
| `floating` | Boolean | Pill-shaped Liquid Glass variant — adds `.glass-tab-bar--floating`. Use inside `<glk-tab-dock>` |
| `droplet` | Boolean | The active item sits on a drop of glass that glides to the next one and can be dragged (since 1.27.0) — recommended; also a property, like `floating` (since 1.28.0: before, `bar.droplet = true` set an own property and changed nothing) |
| `orientation` | String | `horizontal` (default) or `vertical`: a column for a sidebar (since 1.32.0) |
| `rail` | Boolean / `"labels"` | With `vertical`: icons alone, the labels as tooltips (since 1.32.0); `rail="labels"` keeps each label under its icon, without tooltips (since 1.33.0). The property reads `true`, `false` or `"labels"` |
| `dock` | String | With `vertical`: `start` or `end` fixes the bar to that edge of the viewport; unset, the page's layout places it (since 1.32.0) |
| `placement` | String | `bottom` (default) or `top`: a horizontal bar laid out for the top of a page (since 1.32.0) |
| `label` | String | Names the navigation (`aria-label` on its `<nav>`) — needed where a page has more than one (since 1.32.0) |

`orientation`, `rail`, `dock`, `placement` and `label` are properties too, like `floating` and `droplet`. Slots (since 1.33.0): default (`<glk-tab-item>`s), `leading` (a mark, the accessory — above the items in a column, before them in a row), `trailing` (a foot such as the account, at the far end); each place shows only while something is in it and is never an item. Parts: `nav` (since 1.32.0), `leading`, `trailing` (since 1.33.0).

**`<glk-tab-item>`**

| Attribute | Type | Description |
|---|---|---|
| `label` | String | Tab label |
| `active` | Boolean | Active state — gets a soft radial Spotlight halo when inside a `floating` bar (since 1.27.0 really: before, the items of a floating bar kept the fixed bar's look), the drop when inside a `droplet` bar. Carries `aria-current="page"` since 1.32.0, so a screen reader tells which view is open |
| `badge` | String / Number | Numeric badge on the icon |
| `badge-label` | String | Words the count for the item's name: `label="Customers" badge="3" badge-label="3 new"` is read "Customers, 3 new" (since 1.32.0; without it "Customers, 3" — before, "3 Customers") |
| `badge-dot` | Boolean | A dot without a count — "something needs you here", an open payment at the account tab — GlassKit 1.38.0's `.glass-tab-bar__badge--dot`: 10px with a 2px ring at the icon's corner, at the row's end in a sidebar. The dot says nothing to a screen reader: give `badge-label` the reason, the item is named "Account, A payment is open" (since 1.38.0). **Do not** use `badge="!"` or adopt a stylesheet for a dot |
| `href` | String | Makes the item a link, which can open its view in a new tab; a cancelled `glk-tab-select` stops the navigation. A middle click, or a click with Ctrl, Cmd, Shift or Alt, opens the view elsewhere and leaves the current tab active — no `glk-tab-select` (since 1.32.0) |

Part: `item` — the `<button>`, or the `<a>` with `href` (since 1.32.0). Every bar shows a focus ring on the item that has the keyboard focus (GlassKit 1.32.0).

Icon: an `<svg>` child is copied into the shadow root. Anything else — a font icon such as Material Icons, an `<img>`, a custom element — goes into `slot="icon"` (since 1.28.0) and takes the state colour from GlassKit's icon box: inactive, hover, active, the lens of the drop and the drag. Give a font icon `aria-hidden="true"`, or its text becomes part of the tab's name. With a slotted icon no SVG is copied.

```html
<glk-tab-item label="Home" active>
  <span slot="icon" class="material-icons" aria-hidden="true">home</span>
</glk-tab-item>
```

Events: `glk-tab-select` on the item, then `glk-tab-change` `{ tab }` on the bar. **`glk-tab-select` is cancelable (since 1.28.0)** and comes before `active` changes: `event.preventDefault()` keeps the current tab — for an item that opens a drawer or a link — so `active` stays, no `glk-tab-change` follows and the drop does not move. A drag of the drop that ends on such an item takes the same path, and the drop goes back. Before 1.28.0 the item was active already when the event arrived, and the bar had moved `active` and emitted `glk-tab-change` before a listener on the document could react.

```js
menuItem.addEventListener('glk-tab-select', (event) => {
  event.preventDefault();   // stays on the current tab
  openDrawer();
});
```

GlassKit 1.28.0's tab bar tokens reach the items by inheritance: `--gl-tab-bar-color` (inactive icon and label), `--gl-tab-bar-hover-color`, `--gl-tab-bar-label-size`, `--gl-tab-bar-z-index` (the fixed bar and `<glk-tab-dock>`). GlassKit 1.33.0 adds `--gl-tab-bar-icon-size` (24px: the icon box and the SVG — 18px for a compact top bar drawn like the segmented control), `--gl-tab-bar-item-radius` (the floating items and the drop; unset a capsule, 16px in a rail with labels) and `--gl-tab-bar-active-weight` (the active label; unset medium). Since GlassKit 1.33.0 the items transition only colours, the press and the shadow: a bar that switches its layout stands in its new form at once instead of gliding for 250ms.

**Over any content (GlassKit 1.46.0).** What a page shows scrolls through under the bar, and it shines through: a white document, a dark photo, a preview, blurred and in its own colours. Glass alone is as bright as whatever lies under it, and over a white document in the dark theme the labels read 1.0:1 on it. So the glass dims the page, `--gl-float-dim` after the blur: `contrast()` draws white and black together, `brightness()` takes both down (in the light theme up), `saturate()` gives the colours back. Over white, black, grey, strong colours, a document and photos, in both themes, an inactive label reads 4.8:1 or more, its icon 3.7:1 or more, and in the dark theme 62 % of the page's colour come through (44 % under the deeper glass; light 36 and 31 %), where the ground of 1.45 had left 7 % at best.

- **The same glass is on everything that floats:** the bar and `<glk-tab-accessory>`, `<glk-menu>`, `<glk-popover>`, `<glk-toast>`, `<glk-tooltip>`, a `modeless` `<glk-sheet>`, the row a drag carries, the list of a day in `<glk-month>` and the suggestions of `<glk-chip-field>`. The bar at the window's edge, popover and modeless sheet take the deeper one, `--gl-float-dim-deep`: they hold accent labels without a disc of their own, or a page's own content. A sidebar and a rail that do not float stand beside the content and are the glass of what rests there, as a card (3.6, The glass at rest).
- **Never cover it up.** No opaque or nearly opaque background under or in a surface that floats, through a token or a part, no `--gl-float-ground` only to make text read. `--gl-float-ground` puts a ground of your own under all of them, on the page or on one element, `--gl-tab-bar-ground` under the bar alone; unset there is none. For a denser glass say how much: `color-mix(in srgb, var(--gl-color-bg-dark) 40%, transparent)`.
- **The glass has to see the page.** An opacity below 1, a `filter`, `mask`, `clip-path`, `mix-blend-mode`, a `will-change` of one of these or a `backdrop-filter` of its own on something around it cuts it off, in Chrome also while an opacity animation runs there: there is nothing to dim, and white text stands on a white page. Menus, popovers, toasts and tooltips open in the top layer and see the page from anywhere, a menu in a `<glk-card>` too. A tab bar and a modeless sheet do not: keep such styles off what is around them.
- **Colours on it:** muted text, icons, the labels of controls, the red of what deletes and the green of a toast take tones for this glass by themselves, through slots and shadow roots. Text of your own there: `--gl-color-text` or `--gl-color-text-muted`, no fixed grey.
- **The active tab keeps the accent.** In GlassKit's own orange its label reads 4.5:1 or more in the dark theme and 1.9 to 2.6:1 in the light one, where the orange reads no better anywhere — `--gl-tab-bar-active-color` or `--gl-color-primary-text`. The inactive tabs take `--gl-tab-bar-color`.

```css
glk-tab-bar[placement="top"] {
  --gl-tab-bar-icon-size: 18px;
  --gl-tab-bar-item-radius: 12px;
  --gl-tab-bar-active-weight: 600;
}
```

#### Floating variant + Accessory (`<glk-tab-dock>` + `<glk-tab-accessory>`)

iOS 26 Liquid Glass-style floating tab bar. Wrap a `<glk-tab-bar floating>` in a `<glk-tab-dock>`, optionally with a `<glk-tab-accessory>` (search, compose…) capsule next to it. Use `.glass-bg--has-tab-bar-floating` on the outer background to reserve padding.

```html
<div class="glass-bg glass-bg--has-tab-bar-floating">
  <!-- page content -->
  <glk-tab-dock>
    <glk-tab-bar floating>
      <glk-tab-item label="Home" active>
        <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
      </glk-tab-item>
      <glk-tab-item label="Docs" badge="3">
        <svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/></svg>
      </glk-tab-item>
      <glk-tab-item label="Upload">
        <svg viewBox="0 0 24 24"><path d="M12 16V4"/><polyline points="8 8 12 4 16 8"/></svg>
      </glk-tab-item>
    </glk-tab-bar>
    <glk-tab-accessory variant="accent" label="Compose">
      <svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
    </glk-tab-accessory>
  </glk-tab-dock>
</div>
```

**`<glk-tab-dock>`** — wrapper that holds the floating bar + optional accessory.

| Attribute | Type | Description |
|---|---|---|
| `accessory-left` | Boolean | Place the accessory on the left of the bar (default is right); with `orientation="vertical"` above it |
| `orientation` | String | `vertical` stands bar and accessory upright at a side, vertically centred, clear of the edge's safe area (since 1.32.0); give the bar inside `orientation="vertical"` as well |
| `dock` | String | With `vertical`: `end` (default) or `start` — the edge it docks at, following the writing direction (since 1.32.0) |
| `static` | Boolean | In the flow instead of fixed at the bottom, as wide as its place with the bar centred — for a preview or a host of the page's own |

**On a phone (since 1.44.2, GlassKit 1.44.2).** The dock is as wide as the window and centres the bar and the accessory, clear of the edges and the side safe areas; clicks beside the bar reach the page. A bar too wide overflows both sides alike — set `--gl-tab-bar-item-padding-x: var(--gl-space-xs)` (unset `--gl-space-sm`) rather than a padding through `glk-tab-item::part(item)`: five long German labels take 334px and fit from 360px. Over a bottom safe area what that holds decides (GlassKit 1.46.1): one of up to 34px holds a line at most, an iPhone's home indicator or the handle of Android's gestures, and the bar reaches into it, 21px above an iPhone's edge in portrait and 20px in landscape, as the bars of iOS 26 stand; a taller one holds buttons, the three of Android with 48px, and the bar rests on top. `--gl-tab-bar-floating-sink` sets how far it reaches into the first kind instead, never closer to the edge than `--gl-tab-bar-floating-bottom`; `0px` keeps the whole safe area under the bar. `.glass-bg--has-tab-bar-floating` keeps the same room. A `<glk-tab-bar>` at the window's edge grows over such buttons until icons and labels are clear of them, and `.glass-bg--has-tab-bar` with it: do not raise either over Android's buttons yourself. Do not wrap the dock in a fixed host of your own to fix this; one around `static` still centres the bar.

**`<glk-tab-accessory>`** — standalone glass capsule next to the bar (e.g. search, compose). 56×56 px.

| Attribute | Type | Description |
|---|---|---|
| `label` | String | `aria-label` for accessibility |
| `variant` | String | `accent`, `success`, `error` — filled colored capsule with white icon |
| `disabled` | Boolean | Disabled state |
| `show-label` | Boolean | Shows the `label` under the capsule as well, for the leading place of a rail with labels; property `showLabel` (since 1.33.0). The label stays the button's name, the visible one is `aria-hidden` and a click on it presses the button. Part `label` |

Default slot: icon SVG (22×22), or a font icon, which follows hover and the variants (GlassKit 1.28.0). Events: `glk-click` (suppressed when disabled).

#### Droplet (since 1.27.0) — recommended

```html
<glk-tab-dock>
  <glk-tab-bar floating droplet>
    <glk-tab-item label="Home" active>…</glk-tab-item>
    <glk-tab-item label="Docs">…</glk-tab-item>
  </glk-tab-bar>
</glk-tab-dock>
```

The active item sits on a drop of glass that floats a little above the bar. A tap sends it to the new tab like water on a pane — the leading edge goes first, the trailing one follows, it runs flatter on the way and settles with a small wobble, the icons it passes grow as under a lens. A finger can drag it along the bar; let go, and the tab below is selected through the same path as a tap: `glk-tab-select` on the item, `glk-tab-change` on the bar. It is GlassKit's `.glass-tab-bar--droplet`, moved by GlassKit's `glasskit-droplet.js`, which the bundles and the per-component files carry (no extra import-map entry). The bar hands its state to the items' shadow roots. Spotlight, dot and glow are off on a droplet bar; `prefers-reduced-motion` makes the drop jump; solid and tint surfaces make it opaque. The drop takes `--gl-tab-bar-selected-bg` (GlassKit 1.46.0): smoked glass with a rim in the dark theme, where the accent label reads 5:1 or more, white in the light one. Works on the fixed bar too, but suits the floating one.

**In a column and at the top (since 1.32.0, GlassKit 1.32.0).** In a bar with `orientation="vertical"` the drop runs along y and a finger drags it up and down — no attribute of its own. In a bar with `placement="top"`, or a `static` bar in a header, it runs as on the bottom edge.

**Timing (GlassKit 1.32.0).** The drop's motion is GlassKit's `--gl-droplet-*` tokens, inherited into `<glk-tab-bar droplet>` and `<glk-segmented droplet>`: `--gl-droplet-duration` and `-easing` (the leading edge), `-trail-duration`, `-trail-delay`, `-trail-easing` (the trailing one), `-lift` (`0.86`; `1` = no squash), `-lift-duration`, `-settle-duration`, `-settle-easing` (the spring back), `-lens-duration`, `-lens-easing` (the item below the drop). Unset they keep today's motion. A product whose UI motion stays within about 240ms ease-out:

```css
:root {
  --gl-droplet-duration: 240ms;       --gl-droplet-easing: ease-out;
  --gl-droplet-trail-duration: 240ms; --gl-droplet-trail-delay: 0ms; --gl-droplet-trail-easing: ease-out;
  --gl-droplet-lift: 1;               --gl-droplet-lift-duration: 0ms; --gl-droplet-settle-duration: 0ms;
  --gl-droplet-lens-duration: 240ms;  --gl-droplet-lens-easing: ease-out;
}
```

Every edge then stops after about 250ms. Keep `--gl-droplet-lift-duration: 0ms` in it: without it the lift's deeper shadow still fades back until about 600ms.

The drop is the `::before` of a `<nav>` in a shadow root: no `::part` rule reaches its states, so never try to time it from outside — set the tokens.

**Active tab surface (GlassKit 1.27.0).** `--gl-tab-bar-active-bg` and `--gl-tab-bar-active-shadow` put a capsule behind the active item (the drop takes the same surface), `--gl-tab-bar-spotlight-opacity: 0` turns the spotlight off, `--gl-tab-bar-active-glow: none` the icon's glow. All unset, inherited into `<glk-tab-item>` — no `hostStyles` sheet needed for a capsule any more. Unset, a floating bar's active tab lies on `--gl-tab-bar-selected-bg` (GlassKit 1.46.0), a disc of smoked glass in the dark theme and white in the light one, under the spotlight; take it for a capsule of your own too, `--gl-tab-bar-active-bg: var(--gl-tab-bar-selected-bg)`. A light tint of the text colour in its place takes GlassKit's orange down to 1.9:1 in the dark theme.

#### Sidebar, rail, top bar and side dock (since 1.32.0)

One set of items, every layout: the bar renders the same `<glk-tab-item>`s as a bottom bar, a sidebar, an icon rail or a top bar, and the page switches by changing attributes — a media query in script, a setting per device — without rendering the items again. Needs GlassKit 1.32.0.

```html
<!-- Sidebar, placed by the page's grid -->
<div style="display: grid; grid-template-columns: 240px 1fr; height: 100dvh">
  <glk-tab-bar orientation="vertical" droplet label="Main">
    <glk-tab-item label="Dashboard" href="/dashboard" active>…</glk-tab-item>
    <glk-tab-item label="Customers" href="/customers" badge="3" badge-label="3 new">…</glk-tab-item>
  </glk-tab-bar>
  <main>…</main>
</div>

<!-- Fixed to the end edge of the viewport; rail: icons alone, the labels as tooltips -->
<glk-tab-bar orientation="vertical" dock="end" rail droplet label="Main">…</glk-tab-bar>

<!-- A top bar in a sticky header -->
<header style="position: sticky; top: 0; z-index: 10">
  <glk-tab-bar placement="top" droplet label="Main">…</glk-tab-bar>
</header>

<!-- The floating bar upright at a side, the accessory below it -->
<glk-tab-dock orientation="vertical" dock="start">
  <glk-tab-bar floating droplet orientation="vertical" label="Main">…</glk-tab-bar>
  <glk-tab-accessory variant="accent" label="Compose">…</glk-tab-accessory>
</glk-tab-dock>
```

```js
// One bar, three layouts: bottom on phones, rail between 1100 and 1400px, sidebar above.
// The page's own grid follows the same queries.
const bar = document.querySelector('glk-tab-bar');
const wide = matchMedia('(min-width: 1100px)'), roomy = matchMedia('(min-width: 1400px)');
const layout = () => {
  bar.orientation = wide.matches ? 'vertical' : 'horizontal';
  bar.rail = wide.matches && !roomy.matches;
};
wide.addEventListener('change', layout);
roomy.addEventListener('change', layout);
layout();
```

- `orientation="vertical"`: a column as high as its container, the icon before the label at body size, the badge at the row's end, the active row on `--gl-tab-bar-active-bg` (unset `--gl-surface-3`, in the dark theme the smoked glass of `--gl-selected-bg`, GlassKit 1.45.0); it scrolls when the items do not fit.
- `dock="start"` / `"end"` (with `vertical`): fixed to that edge, full height, clear of the edge's safe area — the side a thumb reaches on a phone held open. Start and end follow the writing direction. `.glass-bg--has-tab-bar` pads the bottom only: pad the content on the bar's side yourself.
- `rail` (with `vertical`): `--gl-tab-bar-rail-width` (72px) wide. The label is hidden from view but stays the item's name, and shows as a tooltip beside the rail on hover, keyboard focus and a long press.
- `placement="top"`: in the flow, its border at the bottom, no room for the home indicator, the icon beside the label from 640px. `static` is for a bottom bar shown in a page (docs, previews); a top bar needs no `static`.
- Set `label` on every bar of a page with more than one navigation; `href` items open their view in a new tab with a middle click or a modifier click, and the current tab stays active.
- A badge in a sidebar row sits at its end, and a long label ends before it (`--gl-tab-bar-badge-room`, 32px); in a top bar the label keeps clear of the badge at the icon's corner (GlassKit 1.32.0).

#### A rail with labels, a mark and the account (since 1.33.0)

A desktop rail that names its items: the label under the icon, a mark and the accessory above the items, the account at the foot. Needs GlassKit 1.33.0.

```html
<!-- A full-height rail of its own glass at the start edge, 16px from the edges -->
<glk-tab-bar floating orientation="vertical" rail="labels" dock="start" droplet label="Main"
             style="--gl-tab-bar-rail-width: 96px; --gl-tab-bar-label-size: 12px">
  <img slot="leading" src="/mark.svg" alt="" width="40" height="40">
  <glk-tab-accessory slot="leading" variant="accent" label="Assistant" show-label><svg>…</svg></glk-tab-accessory>
  <glk-tab-item label="App" active><svg>…</svg></glk-tab-item>
  <glk-tab-item label="Report"><svg>…</svg></glk-tab-item>
  <glk-tab-item label="Catalog"><svg>…</svg></glk-tab-item>
  <glk-button slot="trailing" variant="tertiary" size="sm auto" aria-label="Account">MK</glk-button>
</glk-tab-bar>
<main style="margin-inline-start: 128px">…</main>   <!-- 96 + 2 × 16 -->
```

- `rail="labels"` (with `vertical`): the label stays under the icon, at `--gl-tab-bar-label-size`, and ends with an ellipsis where it is too long; no tooltips. The items fill the rail's width (`--gl-tab-bar-rail-width`, 72px) and are at least `--gl-tab-bar-rail-item-height` (62px) high, rounded 16px (`--gl-tab-bar-item-radius`); the drop takes the same corners and runs along y.
- `floating` + `vertical` + `dock="start"` / `"end"`: a pane of its own glass at that edge, full height, `--gl-tab-bar-floating-inset` (16px) from the edge and both ends, clear of the safe areas, with the corners of a card (`--gl-tab-bar-rail-radius`, 24px). Without `dock`, `floating` + `vertical` stays the upright pill that hugs its items (for `<glk-tab-dock orientation="vertical">`). Without `floating`, `rail="labels"` is a column in the page's layout like the sidebar.
- `slot="leading"` / `slot="trailing"`: anything — a mark, a `<glk-tab-accessory show-label>`, a `<glk-button>`. They are not items: the drop, `active` and `glk-tab-change` ignore them. In a column the trailing place goes to the far end.
- The page keeps room for a docked rail on its side: rail width + 2 × the inset.

---

### 3.4 `<glk-avatar>`

Inline avatar circle.

```html
<glk-avatar size="lg" src="/user.jpg"></glk-avatar>
<glk-avatar>MJ</glk-avatar>
```

| Attribute | Type | Description |
|---|---|---|
| `size` | String | `sm` (32px), `md` or none (44px, the default), `lg` (56px) |
| `src` | String | Image URL; if omitted, text content is shown as initials |

**In a list row (since 1.37.0)** an avatar in the leading box of a `<glk-list-item>` takes the box's size, whatever its `size`: 40px with `leading-lg` — a contact list — and 28px without. Before, a 44px avatar was cut by the 40px box and a 32px one looked lost in it. GlassKit 1.37.0's `--gl-avatar-size` sets any other size, on the element or around it, and `--gl-avatar-font-size` the initials' size; on the avatar itself it wins over the box. Parts (since 1.37.0): `avatar` (the circle), `image`. **Do not** draw an own round sign for list rows.

```html
<glk-list-item title="Lena Hoffmann" subtitle="lena@example.com" leading-lg>
  <glk-avatar slot="leading">LH</glk-avatar>   <!-- 40px -->
</glk-list-item>
```

---

### 3.5 `<glk-badge>`

Inline status badge — and, with `interactive`, a filter chip.

```html
<glk-badge>Default</glk-badge>
<glk-badge variant="primary">Active</glk-badge>
<glk-badge variant="success">Done</glk-badge>
<glk-badge variant="warning">Pending</glk-badge>
<glk-badge variant="error">Failed</glk-badge>
```

| Attribute | Type | Description |
|---|---|---|
| `variant` | String | `primary`, `success`, `warning` (since 1.18.0), `error`; any other value gives the neutral badge |
| `interactive` | Boolean | Renders the badge as a real `<button>`: pointer cursor, hover tint, focus ring, keyboard operable. Enables `glk-click`. |
| `selected` | Boolean | Marks the chip that is on. Mirrored to `aria-pressed` on the button. |
| `action` | Boolean | With `interactive`: a chip that does something — opens a record, a run, a filter's dialog — instead of being chosen. A plain button without `aria-pressed`; `selected` then only marks it (since 1.44.5). Property `action` |
| `aria-label`, `aria-labelledby`, `aria-describedby`, `title` | String | With `interactive`, they name and describe the chip's button, as on `<glk-button>`: `aria-label` replaces its text as the name, `title` describes it (since 1.44.5) |
| `size` | String | `sm` (default) or `md`: a chip to choose with, 36px high in the small text of a form; interactive, it takes taps on 44px (since 1.33.0). Property `size` reads `"sm"` or `"md"` |
| `tone` | String | A colour of the page's own, for values that are no states: `tone="#7c3aed"`, any CSS colour; `tone` alone takes `--gl-badge-tone` from around it (unset: the primary). Over a `variant` the tone wins; property `tone` (since 1.42.0) |

Default slot: label text. Events: `glk-click` (only when `interactive`). Part: `badge` — the `<span>`, or the `<button>` with `interactive` (since 1.33.0).

**A tone of the page's own (since 1.42.0, needs GlassKit 1.42.0).** `variant` names states. The values of a choice — a shift that is early, late or at night, the kind of a record, a team — take `tone`: GlassKit's `.glass-badge--tone`, a tint of the colour, a stronger border, and as text a third of the tone in the theme's text colour, so any tone reads 4.5:1 in both themes, chosen or not. A colour as the value sets `--gl-badge-tone` on the badge; without one, the badge takes the token from the element around it — a cell, a column —, so one rule colours them all. `selected` keeps its meaning, the chip that is on, and deepens the tone. **Do not** borrow `selected` or a state `variant` for a colour, or colour badges through `::part(badge)`.

```html
<glk-badge tone="#2f7cf6">Early</glk-badge>
<glk-badge tone="#14b8a6">Late</glk-badge>
<glk-badge tone="#7c3aed" interactive selected>Night</glk-badge>

<!-- or the token from around it -->
<td style="--gl-badge-tone: #7c3aed"><glk-badge tone>Night</glk-badge></td>
```

**Choice chips (since 1.33.0, needs GlassKit 1.33.0).** A badge is 25–26px high — right for a status or a filter above a list. A chip that answers a question in a form (one sector of several in a sign-up) takes `size="md"`: 36px high (`--gl-badge-md-height`), the label centred, and an interactive one takes taps 4px above and below its edges, 44px in all. Never enlarge chips by setting `--gl-space-2xs` or `--gl-font-size-xs` on them: those tokens mean something else.

```html
<div id="sector" role="group" aria-label="Sector">
  <glk-badge interactive selected size="md">Café &amp; bakery</glk-badge>
  <glk-badge interactive size="md">Restaurant</glk-badge>
</div>
```

**Filter chips (since 1.13.0, needs GlassKit 1.12.0).** A row of chips where one is picked: listen for `glk-click` on the row and move `selected`. The element keeps `aria-pressed` in step, so the row is announced as a group of toggles.

```html
<div id="filter">
  <glk-badge interactive selected>Active</glk-badge>
  <glk-badge interactive>Applied</glk-badge>
  <glk-badge interactive>Paused</glk-badge>
</div>
<script>
  filter.addEventListener('glk-click', e => {
    for (const chip of filter.querySelectorAll('glk-badge')) chip.selected = chip === e.target;
  });
</script>
```

**A chip that acts, a name of its own (since 1.44.5).** An interactive badge is a toggle: its button carries `aria-pressed`, `"false"` while not selected, and a screen reader announces "toggle button, not pressed". A chip that opens something — a run in a list of runs, a record — is no toggle: give it `action`, and its button is a plain button. A name or a description on the element reaches its button: `aria-label` names it instead of its text (a short label such as "#42 · nightly import" says more as "Run #42, failed"), `aria-labelledby` and `aria-describedby` take ids of the page, and `title` describes it and shows on hover. Before 1.44.5 they stayed on the element, and the button was named by its text alone.

```html
<glk-badge interactive action variant="error" title="failed" aria-label="Run #42, failed">#42 · nightly import</glk-badge>
```

`selected` deepens the colour the badge already has: a plain chip turns primary, `<glk-badge variant="success" interactive selected>` stays green. `interactive` can be toggled at runtime — the element swaps between `<span>` and `<button>` underneath, the slotted label stays put. Without `interactive`, clicks do not emit `glk-click`, exactly like `<glk-list-item>`.

---

### 3.6 `<glk-card>`

Glass container for content.

```html
<glk-card>
  <p>Standard card content.</p>
</glk-card>

<glk-card glow>
  <p>Glowing card variant with light streak.</p>
</glk-card>
```

| Attribute | Type | Description |
|---|---|---|
| `glow` | Boolean | Adds frosted glass gradient + light streak |
| `fill` | Boolean | Stretches the card to the full height of its grid or flex cell (since 1.8.0); the card yields to its cell, so nowrap content is truncated instead of widening it (since 1.15.2); in Safari its height follows a change of width too (since 1.47.0) |
| `nested` | Boolean | The card lies on glass the element cannot see — a pane of the page's own glass: GlassKit's `.glass-card--nested`; property `nested` (since 1.42.0) |

Default slot: content. CSS part: `card`.

**The glass at rest (GlassKit 1.48.0).** A card is white over a blurred page. Clear glass made that brighter than the page everywhere, and on the brightest part of `.glass-bg` muted text read 3.1:1 on a card of the dark theme, white 3.5:1 on one with `glow`. The glass dims what lies under it now, `--gl-pane-dim` after the blur, `--gl-pane-dim-deep` under more white: a `glow` card, an open `<glk-accordion-item>`, a field with the focus, a sidebar, a `<glk-sheet inline>`. Three things hold at once, over the whole of `.glass-bg`: text reads 4.5:1 or more and icons 3:1 or more; the page's colours come through at full strength, 100 % of them under a card and 97 % under a `glow` card, where 1.47 let 90 and 73 % through; and the pane stands out from the page. The light theme is as it was, the white itself is the ground for dark text there.

- **The same glass is on everything that rests on the page:** `<glk-card>`, `<glk-list>` with its tiles and cards, `<glk-accordion-item>`, the rows of a `<glk-table>` as cards, `<glk-status>`, `<glk-input>`, `<glk-textarea>`, `<glk-select>`, `<glk-search>` and `<glk-chip-field>`, the panes of a `<glk-split>`, a sidebar and a rail of the `<glk-tab-bar>` that do not float, a `<glk-sheet inline>`, and a tertiary `<glk-button>` and a neutral `<glk-badge>` right on the page.
- **How a pane stands out (GlassKit 1.48.1).** The dimming is a curve, `contrast()`, `brightness()` and `saturate()`: the pane is lighter than the page wherever its text leaves room for that. Where the page is brightest there is none, and there the edge shows the pane, `--gl-pane-edge`: the light that the glass catches along its edge, faded where the text begins, and a shade around it. A pane of your own is made of the same: `background: var(--gl-surface-2)` or `-1`, `backdrop-filter: blur(var(--gl-blur)) var(--gl-pane-dim, brightness(1))` with the `-webkit-` form beside it, `border: 1.5px solid var(--gl-border-medium)`, `box-shadow: var(--gl-shadow-card), var(--gl-pane-edge, 0 0 transparent), var(--gl-inset-strong)`. Give each `var()` its fallback: these tokens are unset in the light theme, and one unset value drops the whole declaration.
- **Glass on glass is a tray (GlassKit 1.48.1),** a list in a card, a card in a card: it sees nothing of the page, and lighter than the pane below it cannot be, that one is as bright as its text allows. So it is a little darker, at any depth. A `<glk-card>` finds the glass around it itself; on a pane of another kind it takes `nested`.
- **A field on glass lies in a well,** with the focus too, which the ring and the edge show. A placeholder is the muted text, in both themes.
- **Text of your own on a card:** `--gl-color-text`, `--gl-color-text-muted`, and for more than a hint `var(--gl-color-text-muted-on-glass, var(--gl-color-text-muted))`; accent and red as text `--gl-color-primary-on-glass` and `var(--gl-color-error-on-glass, var(--gl-color-error))`, on the page too.
- **Never a dark ground under a card so that its text reads,** neither around it nor through `::part(card)`: it turns the page's colours grey, and the glass is gone. A page that may be bright anywhere in the dark theme, a photo or a brand's own strong ground, gives its cards the glass of what floats, and text reads 5.7:1 or more over white:

```css
[data-theme="dark"] { --gl-pane-dim: var(--gl-float-dim-deep); --gl-pane-dim-deep: var(--gl-float-dim-deep); }
```

**Controls on glass (since 1.42.0, needs GlassKit 1.42.0).** Each glass surface adds white over what lies below it, and in dark mode the controls on a card on a card fell to 2.0 to 2.7:1. GlassKit 1.42.0 gives the controls on a card the values a modal and a sheet give them — the segmented track, the tertiary button and the neutral badge lie in a well, the tinted badges on a scrim — and glass on glass deeper ones. A `<glk-card>` finds the glass around it itself: in another `<glk-card>`, a `<glk-modal>` or a `<glk-sheet>`, or in an element with `.glass-card`, `.glass-modal` or `.glass-sheet`, through slots and shadow roots, it takes `.glass-card--nested`. It looks on every connect. A card whose pane is glass of another kind takes `nested`. The controls of GlassKit Elements on it — `<glk-segmented>`, a tertiary `<glk-button>`, `<glk-badge>` — follow on their own; light mode changes only the scrims under the tinted badges. Since 1.42.1 (GlassKit 1.42.1) the other glass does the same: the controls in a `<glk-list>` and on its tiles, in a `<glk-accordion-item>`, a `<glk-popover>`, a `<glk-menu>`, in the rows of a `<glk-table>` as cards and among the actions of a `<glk-textarea>` take a card's values, and the deeper ones on other glass — a list or an accordion in a card, a card in an accordion's item. Each glass surface marks what lies in it, through slots and shadow roots, so none of them needs an attribute; a `bare` and a `grid` list have no glass of their own. **Do not** lighten the controls on a card by hand; mark the card. The tokens are in section 9.

```html
<glk-card>
  <glk-card>…</glk-card>            <!-- nested by itself -->
</glk-card>
<section class="pane">              <!-- glass of the page's own -->
  <glk-card nested>…</glk-card>
</section>
```

**Equal-height tiles.** In a grid the host stretches but the visible card keeps its
natural height, so tiles end up ragged and footer buttons sit at different heights.
Add `fill`:

```html
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:16px">
  <glk-card fill>
    <div style="display:flex;flex-direction:column;height:100%">
      <h3>Title</h3>
      <p>Short.</p>
      <div style="margin-top:auto"><glk-button variant="primary">Action</glk-button></div>
    </div>
  </glk-card>
  <glk-card fill>…</glk-card>
</div>
```

`fill` makes the card a flex column, so `margin-top: auto` on the last child pushes a
footer down and buttons line up across tiles. Give your own wrapper `height: 100%` as
shown — otherwise it sizes to its content inside the stretched card.

**The card yields to its cell (since 1.15.2).** `fill` makes the host a flex row with the card as its one item (since 1.47.0; a grid before, where Safari kept the height of the width before when the window changed or an iPhone was turned, and the last button could be cut off). The card and the host carry `min-width: 0`, and the card `min-height: 0`, so long nowrap content truncates — a nowrap subtitle in a `<glk-list-item>` would widen the card past its cell otherwise — and a scrollable child (`overflow: auto`) inside a cell of fixed height shrinks and scrolls. Content that can neither wrap nor shrink overflows the card's edge rather than pushing the card out of the cell. A plain `<glk-card>` is unchanged: as a block in a `1fr` track it keeps `min-width: auto` like any block, so give it `min-width: 0` yourself when it holds nowrap content.

---

### 3.7 `<glk-divider>`

Horizontal separator with gradient fade.

```html
<glk-divider></glk-divider>
```

No attributes, no content.

---

### 3.8 `<glk-status>`

Inline status notice (muted surface).

```html
<glk-status message="No results found"></glk-status>

<!-- Since 1.35.0: the message as content, with markup -->
<glk-status><span>Included in your package <b>Premium</b></span></glk-status>
```

| Attribute | Type | Description |
|---|---|---|
| `message` | String | Status text — the short form; shows while the content is empty (whitespace does not count) |

Slots: `icon`; default (since 1.35.0) — the message with markup, winning over `message`. Parts (since 1.35.0): `status`, `message`. GlassKit's `--gl-status-color` sets the message's colour; style a `<b>` inside with a rule of your own. Since 1.36.0 the message has no margin of its own (GlassKit 1.36.0): the browser's 1em above and below made the notice 82px high instead of 54px — drop a `::part(message) { margin: 0 }`.


**Tones, small, an action (since 1.43.0).** `tone` — `info`, `success`, `warning`, `error` — colours icon, ground and text in the tone (GlassKit 1.43.0's `.glass-status--info` …), 5.0:1 or more; without `slot="icon"` a tone brings its own icon. `size="sm"`: a one-line hint inside a card, a list row or under a field, no glass. `slot="action"`: one small button at the end, wrapping below the text where the line is too narrow; part `action`. A status without an icon starts its text at its padding (the empty icon place kept 12px before 1.43.0).

```html
<glk-status tone="info" size="sm">You have no group yet. <glk-button slot="action" size="sm auto" variant="tertiary">Create group</glk-button></glk-status>
```

**Long words (GlassKit 1.49.0).** An address or the name of a host breaks where it does not fit, here as in an accordion's title, in `<glk-empty>`, in the label of a toggle, a checkbox and a radio, and since 1.47.0 in a modal and a sheet. In a grid column that takes its width from its content it still counts in full: `minmax(0, 1fr)`. `overflow-wrap` on `<glk-modal>` and `<glk-sheet>` decides for their content (since 1.49.0).

---

### 3.9 `<glk-title>`

Page title with text shadow.

```html
<glk-title>Settings</glk-title>
```

No attributes. Default slot: heading text.

---

### 3.10 `<glk-button>`

Full-width glass button (56 px). Three variants, four sizes; a height and `auto` combine (since 1.31.0), and `icon` makes it square (since 1.42.0).

```html
<glk-button variant="primary">Save</glk-button>
<glk-button variant="secondary">Cancel</glk-button>
<glk-button variant="tertiary">Learn more</glk-button>
<glk-button variant="danger">Delete</glk-button>   <!-- since 1.50.0 -->

<glk-button variant="primary" size="sm">Small</glk-button>
<glk-button variant="primary" size="lg">Large</glk-button>
<glk-button variant="primary" size="auto">Auto width</glk-button>
<glk-button variant="secondary" size="sm auto">Download invoice</glk-button>
<glk-button variant="tertiary" size="sm icon" aria-label="Filter"><svg viewBox="0 0 24 24" aria-hidden="true">…</svg></glk-button>

<glk-button variant="primary" disabled>Disabled</glk-button>
<glk-button variant="primary" busy>Save</glk-button>   <!-- under way, since 1.47.0 -->
```

| Attribute | Type | Default | Description |
|---|---|---|---|
| `variant` | String | — | `primary`, `secondary`, `tertiary`; `danger` for what deletes, glass tinted in the error colour (since 1.50.0). Another name leaves the button plain, and the console says so |
| `size` | String | `md` | `sm`, `md`, `lg`, `auto`, or a height and `auto`: `sm auto`, a small button as wide as its text (since 1.31.0; before, a list gave no size at all). `icon`, alone or with a height as `sm icon`: square, for an icon alone (since 1.42.0) |
| `disabled` | Boolean | `false` | Disabled state |
| `busy` | Boolean | `false` | What the click started is under way: a ring turns, a press does nothing, the focus stays (since 1.47.0) — see below |
| `type` | String | `button` | `button`, `submit`, `reset` — submit and reset act on the element's form (since 1.20.0) |
| `aria-label`, `aria-labelledby`, `aria-describedby` | String | — | Name and describe the native button instead of its content (since 1.36.0) |

Events: `glk-click` (suppressed when disabled or busy). Part: `button`, the native button inside (since 1.31.0).

**Busy (since 1.47.0).** For the time of a request set `busy`, not `disabled`: the browser takes the focus from a disabled button and gives it to the page, for good — whoever works with the keyboard presses Enter once more and nothing happens, and in a dialog the keys no longer reach it —, and dimmed says "you cannot do this". A busy button keeps the focus, its colours and its width; a ring turns beside the label, or in place of a `<svg>` that is a child of the element (the first of several). Clicks, Enter, Space and `element.click()` do nothing, there is no `glk-click`, and `type="submit"` does not send the form again, not by Enter in a field either. The native button says `aria-busy="true"` and `aria-disabled="true"`. `disabled` wins where both are set, also through a `<fieldset disabled>`; under `prefers-reduced-motion` the ring stands still. All of it holds from the first moment, but the ring and the room for it wait for `--gl-busy-delay`, 150ms (since 1.50.0): an answer that comes sooner changes nothing on the button. Set `busy` right with the click, without a timer of your own.

```js
save.addEventListener('glk-click', async () => {
  save.busy = true;
  try { await send(); } finally { save.busy = false; }
});
```

**Do not** change the label to "Saving…" for it, where the width should stay, or build a spinner of your own into the slot. Setting `busy` in `glk-click` does not hold up the form's own submit: that one goes out, the next does not.

**Room and shape (GlassKit 1.31.0).** Every button keeps room beside its label, `--gl-btn-padding-x` (unset 24px; `--gl-btn-padding-x-sm` for `sm`). Before, only `auto` had it, and a `size="sm"` button that took its width from its text — in a flex row, an empty state — touched it. `--gl-btn-radius` (and `-sm`) round the buttons alone: `--gl-btn-radius: 9999px` on `:root` for pill buttons, not `--gl-radius-btn`, which lists and the segmented control share. All reach the shadow root by inheritance.

**Submitting (since 1.20.0).** The element is form-associated: `type="submit"` submits the form it sits in and `type="reset"` resets it. Before 1.20.0 both did nothing — the native button lives in the shadow root, outside every form. It acts once the click has finished bubbling, so `preventDefault()` on the click stops it, as on a native button; invalid fields stop the submit with the browser's message; the submit event's `submitter` is the element; `.form` is its form; `element.click()` acts like a click. Enter in a field of the form clicks it (since 1.45.0, 3.12).

**Upgrading from ≤ 1.19:** code that set `type="submit"` and did the work in a `glk-click` handler now gets a real submit as well — handle the form's `submit` event (with `preventDefault()` in an SPA) or drop `type="submit"`, or the browser reloads the page.

`aria-expanded`, `aria-haspopup` and `aria-pressed` set on the element are handed on to the native button inside, which is what screen readers read (since 1.20.0).

**A name and a description (since 1.36.0).** `aria-label` and `aria-labelledby` on the element name the native button instead of its content — an icon-only button, or "Restore" that should say "Restore Info page 55" in every row of a list —, and `aria-describedby` describes it. `aria-labelledby` and `aria-describedby` point at elements of the page through element reflection (an id from the page does not reach into the shadow root), `aria-labelledby` with the text as a fallback name, as on the switches. Before, they stayed on the host, which has no role, and named nothing. **Do not** put visually hidden text into the slot for the name.

```html
<glk-button variant="tertiary" aria-label="Close"><svg aria-hidden="true">…</svg></glk-button>
<glk-button aria-label="Restore Info page 55">Restore</glk-button>
```

**Square, for an icon alone (since 1.42.0, needs GlassKit 1.42.0).** `size="icon"`, with a height as `sm icon`, makes the button as wide as it is high — GlassKit's `.glass-btn--icon`, at every height and density: 56px, 44px with `sm icon`, 64px with `lg icon`, and 40, 32 and 48px in the compact density — for the toolbar of a pane, beside the buttons with text. `aria-label` names it; a `<glk-tooltip as-label>` can do the same and show the name. **Do not** square a button through `::part(button)` widths and paddings, or take a full-width button for an icon.

```html
<div class="toolbar">
  <glk-button variant="tertiary" size="sm icon" aria-label="Filter"><svg viewBox="0 0 24 24" aria-hidden="true">…</svg></glk-button>
  <glk-tooltip as-label>
    <glk-button slot="trigger" variant="tertiary" size="sm icon"><svg viewBox="0 0 24 24" aria-hidden="true">…</svg></glk-button>
    Sort
  </glk-tooltip>
  <glk-button variant="secondary" size="sm auto">Export</glk-button>
</div>
```

**Focus (since 1.33.2).** `element.focus()` focuses the native button inside, and so does `autofocus` — also in a `<glk-modal>` or `<glk-sheet>`, which focus their `[autofocus]` element on opening. Before, the shadow root did not delegate the focus: `focus()` left it on the body, and a page had to reach for `shadowRoot.querySelector('button')`. A disabled button takes no focus, like a native one.

Default slot: button label (text or SVG + text).

---

### 3.11 `<glk-checkbox>`

Form-associated checkbox with glass styling.

```html
<glk-checkbox label="I agree to the terms" checked></glk-checkbox>
<glk-checkbox label="Subscribe to newsletter"></glk-checkbox>
```

| Attribute | Type | Description |
|---|---|---|
| `label` | String | Label text |
| `checked` | Boolean | Checked state |
| `disabled` | Boolean | Disabled state |
| `busy` | Boolean | What the last change started is being saved: a ring turns, a press changes nothing, the focus stays (since 1.49.0, 3.18) |
| `name` | String | Form field name |
| `value` | String | Value submitted when checked (default `"on"`) |
| `required` | Boolean | The form does not submit until it is ticked (since 1.20.0) |
| `label-hidden`, `label-position`, `aria-label`, `aria-labelledby` | | As on `<glk-toggle>` (since 1.33.1, 3.18) |

Events: `glk-change` → `{ checked }`; also dispatches native `change`. Property: `.checked`. Parts: `box`, `label` (since 1.33.1). Space ticks it, Enter sends the form, as natively (since 1.45.0, 3.12).

`element.click()` and a `<label>` around the element or naming it tick it, as they do a native checkbox (since 1.20.0). A press on the element's empty width (it is a block, the control narrower) still does nothing.


**Mixed, inherited, denied, on a picture (since 1.43.0).** `indeterminate` (property and attribute) reaches the inner checkbox, read as mixed; a click makes it whole. `inherited` shows `checked` as a general rule's value: dashed edge, muted fill for "yes", described "inherited" (`inherited-label`). `state="denied"`: a cross on the error colour, unticked, described "denied" (`denied-label`). A click emits `glk-change { checked, inherited, state }`; the page removes the attribute when it sets the value here. `on-media`: an opaque plate with a white edge for a box on a photo.

```html
<glk-checkbox label="See" inherited checked></glk-checkbox>
<glk-checkbox label="Delete" state="denied"></glk-checkbox>
<glk-checkbox label="Pick photo" label-hidden on-media></glk-checkbox>
```

---

### 3.12 `<glk-input>`

Text input with label + hint.

```html
<glk-input label="Email" type="email" placeholder="you@example.com" hint="We won't share."></glk-input>
<glk-input label="Password" type="password" required></glk-input>
<glk-input label="Broken field" error hint="This field is required."></glk-input>
```

| Attribute | Type | Description |
|---|---|---|
| `label` | String | Label above the input |
| `type` | String | Native input type (`text`, `email`, `password`, `number`, …) |
| `placeholder` | String | Placeholder text |
| `hint` | String | Helper text below the input, read as the field's description (`aria-describedby`) |
| `error` | Boolean | Error styling (red border + red hint) and `aria-invalid` on the field — it does not block the form |
| `disabled` | Boolean | Disabled state |
| `required` | Boolean | Required field — the form does not submit while it is empty (since 1.20.0) |
| `readonly` | Boolean | Read-only: focusable, selectable and submitted, not editable, barred from validation like a native field; property `.readOnly` (since 1.22.0) |
| `name` | String | Form field name |
| `value` | String | Current value |
| `min`, `max`, `step` | String | Passed to the inner field — range and step of the picker for dates, times and numbers (since 1.17.0) |
| `minlength`, `maxlength`, `pattern` | String | Passed to the inner field (since 1.17.0) |
| `autocomplete`, `inputmode` | String | Autofill and on-screen keyboard, passed to the inner field (since 1.17.0) |
| `label-hidden` | Boolean | The label stays the field's name, out of sight (since 1.36.0) |
| `aria-label`, `aria-labelledby` | String | Name the field from the host instead of its label (since 1.36.0) |
| `counter` | Boolean | The value's length at the end of the label row, "12/58" with `maxlength` (since 1.37.0), as on `<glk-textarea>` |

Events: `glk-input` → `{ value }`, `glk-change` → `{ value }`, with a native `change`. The browser's `input` reaches the element once per key (since 1.36.0; before, the element sent one of its own on top and a listener got every key twice). Property: `.value`.

**A name without a visible label (since 1.36.0).** Fields in a table under one shared header — opening hours with From and To for each day — need their label as their name without showing it in every cell. `label-hidden` keeps `label` as the name and takes it out of sight, as on the switches; `aria-label` or `aria-labelledby` on the element name the field directly. A group around each row names the day. `<glk-select>` and `<glk-textarea>` take the same attributes. **Do not** hide the label with `::part(label)` rules of your own.

```html
<div role="group" aria-label="Monday">
  <glk-input type="time" label="From" label-hidden></glk-input>
  <glk-input type="time" label="To" label-hidden></glk-input>
</div>
```

**From a container query (since 1.38.0):** GlassKit's `--gl-label-hidden: 1` on a container does what `label-hidden` does, for every field in it, and a container or media query can set it — the attribute cannot follow one. Labels out of sight while the week is a table, above the fields when it becomes a list:

```css
.week { container: week / inline-size; }
@container week (min-width: 560px) { .day { --gl-label-hidden: 1; } }
```

It needs style queries on custom properties — Chrome 111, Safari 18, Firefox 151. Without them the token does nothing and the labels stay above their fields. For older browsers set `label-hidden` from a script, or put the rules of a visually hidden label on `::part(label)` in the same query:

```css
@container week (min-width: 560px) {
  .day :is(glk-input, glk-select, glk-textarea)::part(label) {
    position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
    overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
  }
}
```

**Slots `prefix` and `suffix` (since 1.22.0)** put an icon, a currency, a unit or a button inside the field's box, at its start and end (they swap sides under `dir="rtl"`). Each shows only while something is slotted; its width is measured and the field's padding grows by it, so the text keeps clear of a unit of any length. A click on slotted text, an icon or a disabled control goes through to the field; enabled controls (`<glk-button>`, `<glk-select>` … included — they are form-associated), links and elements with `tabindex` take their own (since 1.22.2 — before, every slotted element took the click), and so do a `<glk-menu>`, a `<glk-popover>`, a `<glk-tooltip>`, a `<glk-pill>` and an interactive `<glk-badge>` (since 1.45.0). Slot the control itself: one wrapped in an element of the page's own, a `<span>`, needs `pointer-events: auto` from the page. A container locked with `pointer-events: none` does not hold a control; lock it with `inert`, or disable the control. Their text is read as part of the field's description. Parts: `box`, `prefix`, `suffix`. Built on GlassKit's `.glass-input-wrap` (GlassKit 1.22.0).

```html
<glk-input label="Price" inputmode="decimal">
  <span slot="suffix">EUR</span>
</glk-input>
<glk-input label="Search" type="search">
  <svg slot="prefix" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
</glk-input>
```

**A link in the label row (since 1.33.0, needs GlassKit 1.33.0).** `slot="label-end"` puts a link at the end of the label's line — "Forgot password?" beside "Password". The place comes after the field in the shadow tree, so the keyboard reaches the link after the field (email → password → link → submit), and GlassKit's `.glass-input-group--label-end` draws it on the label's line; it shows only while something is slotted. Safari tabs to links only with Option+Tab or its setting, as on every page. `<glk-textarea>` and `<glk-select>` have the same slot. Parts: `label` (the label), `label-end` (the place).

```html
<glk-input label="Password" type="password" name="password" autocomplete="current-password">
  <a slot="label-end" href="/reset">Forgot password?</a>
</glk-input>
```

**Validity (since 1.20.0).** The element reports its inner field's validity to the form: `required`, `pattern`, `min`/`max`, `minlength`, `type="email"` … make `form.checkValidity()` false and stop a submit at the first invalid field with the browser's own message; `reportValidity()` focuses the field. `element.validity`, `.validationMessage`, `.willValidate`, `.checkValidity()` and `.reportValidity()` answer on the element. Before 1.20.0 none of this reached the form. `error` stays a marker: a server's verdict arrives that way, and it must not block the next attempt.

**Label and focus (since 1.20.0).** The `label` is tied to the field: it names it for screen readers, and a click on it focuses it — as do `element.focus()` and a `<label for>` naming the element. An outer `<label for>` focuses, but cannot name, the field inside the shadow root; use `label` for the name.

**`focus()` from inside the field (since 1.45.1).** A button in the field's own box — "Mention", "Clear", an emoji — changes the text and hands the focus back with `field.focus()`, and the user goes on typing. `focus(options)` goes straight to the native field, on every form element that has one; until 1.45.0 it did nothing in Chromium and Firefox while the focus was in the element already: on a control in `prefix`, `suffix`, `actions` or `reference`, a link in the label row or the hint, the field's own reveal and copy buttons. The caret stays where it was, as in a native field; before, Chromium selected all the text of `<glk-input>` and `<glk-search>`.

```js
clearButton.addEventListener('glk-click', () => { field.value = ''; field.focus(); });
```

**Enter sends the form (since 1.45.0).** Enter in `<glk-input>`, whatever its `type`, does what it does in a native field, and so it does in `<glk-search>`, `<glk-checkbox>`, `<glk-radio>` and `<glk-toggle>`: it clicks the form's first submit button — a `<glk-button type="submit">` or a native one, which the `submit` event then names as its `submitter` —, and does nothing while that button is disabled. A form without a submit button is sent if the field is its only line of text. The value is in the form by then, and `glk-change` has come. Enter keeps its own meaning in `<glk-textarea>` (a new line), `<glk-chip-field>` (adds the chip) and on buttons; `<glk-select>` and `<glk-range>` do not send, since the browsers do not agree there. Nothing is sent by the Enter that picks a word in an IME, nor with Ctrl, Alt or Cmd.

```js
// A field where Enter means something else keeps the form from being sent
field.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') { event.preventDefault(); addTag(field.value); }
});
```

**Do not** call `requestSubmit()` from a `keydown` listener any more; where one is still there, the form is sent once. A form that only had its fields read by a script needs a `submit` listener with `preventDefault()`, or Enter loads the page anew, as with native fields.


**A secret (since 1.43.0).** `reveal` (password fields): a show/hide button, `aria-pressed`, named by `reveal-label` ("Show password"); focus and caret stay in the field; `glk-reveal { shown }`. `copy`: copies the whole value, `glk-copy { copied }`, says `copied-label` ("Copied") for a moment. `mask="last4"` (with `readonly`): dots and the last four characters, while `value`, the form and the copy keep the whole value. `locked`: dots only, no buttons, `slot="reason"` in their place. Parts `reveal`, `copy`, `reason`.

```html
<glk-input label="Signing key" type="password" readonly reveal copy mask="last4" value="whsec_…"></glk-input>
<glk-input label="Password" type="password" locked><span slot="reason">Managers only</span></glk-input>
```

---

### 3.13 `<glk-radio>`

Radio button. Group multiple with the same `name`.

```html
<glk-radio name="plan" label="Free Plan" value="free" checked></glk-radio>
<glk-radio name="plan" label="Pro Plan" value="pro"></glk-radio>
<glk-radio name="plan" label="Enterprise" value="enterprise"></glk-radio>
```

| Attribute | Type | Description |
|---|---|---|
| `label` | String | Label text |
| `name` | String | Group name |
| `value` | String | Value submitted when checked |
| `checked` | Boolean | Checked state |
| `disabled` | Boolean | Disabled state |
| `busy` | Boolean | On the radio that saves: a ring turns around its dot, the whole group rests, the focus stays (since 1.49.0, 3.18) |
| `required` | Boolean | On any radio of the group: the group is required, any checked radio satisfies it (since 1.20.0) |
| `label-hidden`, `label-position`, `aria-label`, `aria-labelledby` | | As on `<glk-toggle>` (since 1.33.1, 3.18) |

Events: `glk-change` → `{ checked, value }`. Parts: `circle`, `label` (since 1.33.1). Enter sends the form, as natively (since 1.45.0, 3.12).

**Grouping (since 1.11.0).** Each `<glk-radio>` keeps its `<input type="radio">` in
its own shadow root, and native radio grouping works per tree — it does not cross
shadow boundaries. The group is therefore kept by the component, following the HTML
definition: **same `name`, same containing tree, same form owner**. Selecting one
clears the others, whether by click, by arrow key, by the `checked` property or by
the `checked` attribute, and only the selected value is submitted. Two `<glk-radio>`
in two different `<form>`s are two groups, and a radio without `name` is not grouped.
If several carry `checked` in the markup, the last one wins — as with native radios.

Keyboard: the group is a single tab stop. <kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd>
<kbd>→</kbd> move through it, wrap around, skip disabled entries and select as they
go, firing `glk-change` and `change` exactly as a click does.

Not covered: a screen reader still announces the entries as separate radios, not as
"1 of 3" — that needs a `role="radiogroup"` container, which no `<glk-*>` element
provides. Wrap them yourself if you need it:

```html
<div role="radiogroup" aria-label="Plan">
  <glk-radio name="plan" label="Free Plan" value="free" checked></glk-radio>
  <glk-radio name="plan" label="Pro Plan" value="pro"></glk-radio>
</div>
```


**On a picture (since 1.43.0):** `on-media`, as on `<glk-checkbox>`.

---

### 3.14 `<glk-range>`

Slider input, its value at the end of the label row.

```html
<glk-range label="Volume" min="0" max="100" value="65" step="5"></glk-range>            <!-- 65% -->
<glk-range label="Keep for" min="0" max="90" value="30" unit="days"></glk-range>        <!-- 30 days -->
<glk-range label="Temperature" min="16" max="28" value="21" unit="°"></glk-range>       <!-- 21° -->
<glk-range label="Rating" min="1" max="5" value="3" unit=""></glk-range>                <!-- 3 -->
```

| Attribute | Type | Description |
|---|---|---|
| `label` | String | Label text |
| `min` | Number | Minimum value |
| `max` | Number | Maximum value |
| `value` | Number | Current value |
| `step` | Number | Step size |
| `unit` | String | What stands after the number (since 1.45.0): `%` without the attribute, nothing with `unit=""`. A unit that begins with a letter keeps a space before it, a sign stands at the number |
| `name` | String | Form field name |
| `disabled` | Boolean | Disabled state |
| `busy` | Boolean | What the last change started is being saved: a ring turns, a press changes nothing, the focus stays (since 1.49.0, 3.18) |

**The value as text (since 1.45.0).** A slider that does not count percent says so with `unit`; before, every value had a percent sign. Where a unit is not enough, the property `format` gets the number and returns the whole text — hours and minutes, a word at an end, the decimal comma of the page's language. The slider says the same text to a screen reader (`aria-valuetext`), so do not add one. The unit is the page's own text: write it in the page's language.

```js
range.format = (v) => (v === 0 ? 'off' : `${Math.floor(v / 60)} h ${v % 60} min`);
weight.format = (v) => `${new Intl.NumberFormat('de').format(v)} kg`;   // 7,5 kg
```

Where `format` returns `null` or `undefined`, number and unit stand. It runs when the value changes; when something else it reads has changed, set it again.

Events: `glk-input` → `{ value }` on every step; `glk-change` → `{ value }` once a value is set (since 1.36.0; before, it never fired) — when the pointer lets go of the thumb, and on every key, as the native slider's `change` — with a native `change`. Save there: one request instead of one per step of a drag. The browser's `input` reaches the element once per step (since 1.36.0; before, twice). Properties: `.value`, `.disabled` (since 1.22.3), `.unit`, `.format` (since 1.45.0).

---

### 3.15 `<glk-search>`

Search input with leading icon.

```html
<glk-search placeholder="Search components..."></glk-search>
```

| Attribute | Type | Description |
|---|---|---|
| `placeholder` | String | Placeholder text |
| `label` | String | Accessible name of the field — it has no visible label (since 1.20.0) |
| `value` | String | Current value |
| `name` | String | Form field name |
| `disabled` | Boolean | Disabled state |

Events: `glk-input` → `{ value }` on every key. The browser's `input` reaches the element once per key (since 1.36.0; before, twice). Enter sends the form around it, as from a native search field (since 1.45.0, 3.12). Properties: `.value`, `.disabled` (since 1.22.3).

---

### 3.16 `<glk-select>`

Dropdown select. Pass native `<option>` elements as children.

```html
<glk-select label="Category" name="category">
  <option value="">Please select…</option>
  <option value="1">Insurance</option>
  <option value="2">Rental</option>
  <option value="3">Employment</option>
</glk-select>
```

| Attribute | Type | Description |
|---|---|---|
| `label` | String | Label text, tied to the field |
| `name` | String | Form field name |
| `value` | String | Selected value |
| `disabled` | Boolean | Disabled state |
| `busy` | Boolean | The choice is being saved: a ring in place of the chevron, the list does not open, the focus stays (since 1.49.0, 3.18) |
| `required` | Boolean | With an empty first option (`value=""`), the form does not submit until a choice is made (since 1.20.0) |

Children: native `<option>` elements, read from the light DOM. `slot="label-end"` and the parts `label` and `label-end` as on `<glk-input>` (since 1.33.0). `label-hidden`, `aria-label` and `aria-labelledby` as on `<glk-input>` (since 1.36.0).

**`placeholder` (since 1.37.0)** puts the native pattern in front of the options — an option with an empty value, `disabled` and `hidden` — and shows it, in GlassKit's placeholder colour (the muted text since 1.48.0), while no value matches an option: a record without a choice yet, `value=""`, a value that names no option. It cannot be picked, `required` keeps the form from submitting while it shows, and the form gets no value for it, as from a native select. Before, the first option showed as chosen and picking it fired no `glk-change`. With a placeholder the empty value means "nothing chosen", unless an option of the page carries it. **Do not** add a first option of your own for "nothing chosen".

```html
<glk-select label="Kind" placeholder="Choose a kind…" value="" required>
  <option value="facebook">Facebook</option>
  <option value="instagram">Instagram</option>
</glk-select>
```

Events: `glk-change` → `{ value }`.

**Changing the options later (since 1.12.0).** The options are copied into the
shadow tree, and the copy is kept in step: replace, add or remove `<option>`
children at any time — by hand or through a framework — and the rendered select
follows. Before 1.12.0 the copy was made once and then silently went stale.

The selection survives a rebuild: if the selected value is still in the new list
it stays selected, otherwise the `value` attribute decides, otherwise the browser
falls back to the first option. The **empty string is a real value** throughout —
`value=""` selects `<option value="">` wherever it sits in the list, not just when
it happens to be first.

```html
<!-- "" is a genuine choice here, and it is honoured -->
<glk-select label="Language" value="">
  <option value="de">Deutsch</option>
  <option value="">Detect automatically</option>
</glk-select>
```

A `value` naming no existing option leaves the current selection alone rather than
clearing it — when the matching option arrives later, it is selected then.

**Set as a property (since 1.22.0).** The same holds for `select.value = 'b'`: a value set before the element is connected, before its options are copied in, or before the options exist at all is kept as the wanted value and selected as soon as an option carries it — until the user picks another, which replaces it. `select.value` reads it back meanwhile. Before 1.22.0 such a value threw before connecting and was lost afterwards — the select showed its first option while the app held the other value. A form reset returns to the `value` attribute.

---

### 3.17 `<glk-textarea>`

Multi-line text input.

```html
<glk-textarea label="Message" rows="4" placeholder="Type your message..."></glk-textarea>
```

| Attribute | Type | Description |
|---|---|---|
| `label` | String | Label text |
| `rows` | Number | Visible rows |
| `placeholder` | String | Placeholder text |
| `name` | String | Form field name |
| `value` | String | Current value |
| `disabled` | Boolean | Disabled state |
| `required` | Boolean | Required field |
| `readonly` | Boolean | Read-only, property `.readOnly` (since 1.22.0) |
| `label-hidden` | Boolean | The label stays the field's name, out of sight (since 1.36.0) |
| `aria-label`, `aria-labelledby` | String | Name the field from the host instead of its label (since 1.36.0) |
| `minlength`, `maxlength`, `autocomplete`, `inputmode` | String | Passed to the inner field, as on `<glk-input>` (since 1.37.0; before, a text area took any number of characters) |
| `counter` | Boolean | The value's length at the end of the label row: "48/145" with `maxlength`, the length alone without; in the error colour past the limit, as a value set by script may be. Part of the field's description; part `counter` (since 1.37.0) |
| `hint` | String | A line of plain text below the field — a hint such as "Ctrl+Enter sends" — that describes it as the counter does; content in `slot="hint"` takes its place. Property `hint` (since 1.42.0) |

Events: `glk-input` on every key; `glk-change` `{ value }` (since 1.35.0; before, none) once a value is done — on leaving the field with a changed value, as on `<glk-input>`, and on Ctrl/Cmd+Enter; once per value, plus a native `change`. `slot="label-end"` and the parts `label` and `label-end` as on `<glk-input>` (since 1.33.0). Slots `actions` and `hint`, parts `field` (the text area), `box` (the field with its actions), `actions` and `hint` (since 1.42.0).

**Actions and a hint (since 1.42.0, needs GlassKit 1.42.0)** — for a prompt or a message field. `slot="actions"` lies inside the field's box at its bottom end corner — a send button — on GlassKit's `.glass-textarea-wrap`. The field keeps the measured height of the actions free at its bottom (`--gl-textarea-actions-size`, set by the element), so the text never runs under them, and only what can be used takes the pointer: a click beside the button lands in the field. A `<glk-menu>`, a `<glk-popover>` or a `<glk-tooltip>` around a button works there as well (since 1.45.0; before, a click on its button landed in the field), and so do a `<glk-pill>` and an interactive `<glk-badge>` — a menu of people to mention, beside the send button. A control inside a wrapper of the page's own, a `<span>`, needs `pointer-events: auto` from the page. While the field is disabled or read-only, the slotted controls are disabled too, the button of a menu, a popover or a tooltip included (since 1.45.0), and enabled again after; one the page disabled itself stays disabled. `slot="hint"`, or the `hint` attribute for plain text, is a line below the field — a hint or a few phrases to insert — and joins the counter in the field's description. `glk-change` comes on Ctrl/Cmd+Enter, but also when the field is left with a changed value — which a press of the send button does first, so `glk-change` arrives before the button's `glk-click` — and only once per value. A button or a menu that puts something into the text ends with `field.focus()` (since 1.45.1, 3.12), in a menu's `glk-select` listener too. A field that sends therefore sends from the button's `glk-click` and from its own `keydown` listener for Ctrl/Cmd+Enter, which reaches the host, never from `glk-change` and the click together. A value the page sets — the empty field after sending — is the new start (since 1.42.0; before, the same text typed again gave no `glk-change`). **Do not** lay a button over the field with absolute positioning, or pad the field through `::part(field)` to make room for one.

```html
<glk-textarea id="prompt" label="Prompt" label-hidden rows="3" placeholder="Ask anything…" hint="Ctrl+Enter sends">
  <glk-button slot="actions" variant="primary" size="sm icon" aria-label="Send"><svg viewBox="0 0 24 24" aria-hidden="true">…</svg></glk-button>
</glk-textarea>

<script>
  const field = document.querySelector('#prompt');
  function send() {
    if (!field.value.trim()) return;
    post(field.value);
    field.value = '';
  }
  field.querySelector('glk-button').addEventListener('glk-click', send);
  field.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey) && !event.isComposing) {
      event.preventDefault();
      send();
    }
  });
</script>
```


**A reference above the text (since 1.43.0).** `slot="reference"` inside the field's box at its top: the message being replied to, up to two lines with an ellipsis, a bar in the accent colour; a button of the page's in the same slot stands at the end of the text (since 1.45.0; it took a line of its own below) and removes it (on its `glk-click`). The field keeps its height free, measured; it describes the field. Part `reference`. Below with a menu beside the send button (since 1.45.0).

```html
<glk-textarea label="Reply">
  <span slot="reference">Replying to Alex: …</span>
  <glk-button slot="reference" size="sm icon" variant="tertiary" aria-label="Remove the reference">×</glk-button>
  <glk-menu slot="actions" placement="top">
    <glk-button slot="trigger" size="sm icon" variant="tertiary" aria-label="Mention someone">@</glk-button>
    <glk-menu-item value="alex">Alex</glk-menu-item>
  </glk-menu>
  <glk-button slot="actions" size="sm auto" variant="primary">Send</glk-button>
</glk-textarea>
```

---

### 3.18 `<glk-toggle>`

Switch-style toggle (form-associated).

```html
<glk-toggle label="Enable notifications" checked></glk-toggle>
<glk-toggle label="Dark mode"></glk-toggle>
<glk-toggle label="Disabled toggle" disabled></glk-toggle>
```

| Attribute | Type | Description |
|---|---|---|
| `label` | String | Label text |
| `checked` | Boolean | Checked state |
| `disabled` | Boolean | Disabled state |
| `busy` | Boolean | What the last change started is being saved: a ring turns, a press changes nothing, the focus stays (since 1.49.0, see below) |
| `name` | String | Form field name |
| `value` | String | Submitted value when checked (default `"on"`) |
| `required` | Boolean | Must be on before the form submits (since 1.20.0) |
| `label-hidden` | Boolean | The label stays the switch's name, out of sight (since 1.33.1) |
| `label-position` | `end` \| `start` | The label before the switch (since 1.33.1) |
| `aria-label`, `aria-labelledby` | String | Name the switch from the element instead of its label (since 1.33.1) |

Events: `glk-change` → `{ checked }`. Properties: `.checked`, `.labelHidden`, `.labelPosition`. Parts: `track`, `label` (since 1.33.1). Space switches it, Enter sends the form, as on a native checkbox (since 1.45.0, 3.12).

**Busy (since 1.49.0).** A control that saves by itself takes `busy` for the time of its request, not `disabled`: from a disabled control the browser takes the focus and gives it to the page, for good, and dimmed it says "you cannot do this". `<glk-toggle>`, `<glk-checkbox>`, `<glk-radio>`, `<glk-select>`, `<glk-range>` and `<glk-segmented>` keep their focus, their colours and their place; a small ring turns in the part that shows the value, so a box in a table without a label has it too. A press, a key and `element.click()` change nothing, and there is no `glk-change`. The page may set `.checked` or `.value` meanwhile. The form gets the value as before, and Enter still sends it. The native control says `aria-busy="true"` and `aria-disabled="true"`. One busy radio rests its whole group; the last option of a `<glk-segmented overflow="menu">` rests with the others; a `<glk-select>` does not open, and a choice in a list that was open already is taken back. `disabled` wins where both are set, also through a `<fieldset disabled>`; under `prefers-reduced-motion` the ring stands still. `<glk-input>`, `<glk-textarea>` and `<glk-chip-field>` have `readonly` for that.

```js
copy.addEventListener('glk-change', async () => {
  copy.busy = true;                              // a second press does nothing
  try { await save(copy.checked); }
  catch { copy.checked = !copy.checked; }        // back, without an event
  finally { copy.busy = false; }
});
```

**Do not** put a spinner of your own beside the control, and do not call `focus()` after the request.

**A name without a visible label (since 1.33.1).** A settings row puts its title on the left and the switch at the end; the switch's own label would show the title twice, and `aria-label` on the host used to leave the switch without a name. Now:

```html
<glk-list-item title="Contact form">
  <glk-toggle slot="trailing" label="Contact form" label-hidden></glk-toggle>
</glk-list-item>

<span id="news-title">Newsletter</span>
<glk-toggle aria-labelledby="news-title"></glk-toggle>
```

`aria-label` goes onto the native switch as it is; `aria-labelledby` reaches the page's element through element reflection (an id from the light DOM does not reach into the shadow root), and its text goes on as `aria-label` too, for where reflection is missing. `<glk-checkbox>` and `<glk-radio>` take the same attributes.

**One control (since 1.20.0).** The switch is the native checkbox inside, with `role="switch"`, named by `label`. The element itself no longer carries `role`, `aria-checked` or `aria-disabled` — before 1.20.0 screen readers met a switch with a checkbox inside. Select and style on `[checked]` / `[disabled]`; in tests, `getByRole('switch', { name })` finds the input and `.click()`, `.check()` work on it. `element.click()` and a `<label>` around the element or naming it toggle it, like a native checkbox. Without `label` the element is exactly its track, 52 × 30 px (it was 64 × 34).

**The switch at the row's end (since 1.39.0).** `full` spreads the control over its row; with `label-position="start"` the text stands at the row's start and the switch at its end, as in the settings of iOS, mirrored right to left. Without the elements, GlassKit 1.39.0's `--label-start` and `--full` do the same. The whole row is the label, so a click anywhere on it switches. `<glk-checkbox>` and `<glk-radio>` take the same attributes. In a list row put the switch into `slot="trailing"` with `label-hidden` instead, the row's title as its name.

```html
<glk-toggle label="Notifications" label-position="start" full></glk-toggle>
```

---

### 3.19 `<glk-modal>`

Modal dialog with overlay, title, body, and footer actions.

```html
<glk-button variant="secondary" size="auto"
  onclick="document.getElementById('confirm').show()">
  Open
</glk-button>

<glk-modal id="confirm" title="Delete contract?">
  <p>This action cannot be undone.</p>
  <div slot="actions">
    <button class="glass-modal__action" onclick="document.getElementById('confirm').close()">Cancel</button>
    <button class="glass-modal__action glass-modal__action--danger"
            onclick="deleteContract(); document.getElementById('confirm').close()">Delete</button>
  </div>
</glk-modal>
```

| Attribute | Type | Description |
|---|---|---|
| `open` | Boolean | Visibility state (reflected as `.is-active` on the overlay) |
| `title` | String | Header title; names the dialog |

Slots:
- default — modal body content
- `actions` — container for footer buttons (GlassKit expects `<button class="glass-modal__action">`)

Methods: `.show()`, `.close()`. Property: `.open`. Events: `glk-open` — whenever it opens (since 1.30.0); `glk-close` — the user closed it; `glk-closed` — once it has faded out and its dialog has closed, however it closed (since 1.32.0). `.close()` returns a promise that settles at the same moment, at once when nothing was shown (since 1.32.0).

**Rendered from state? Drop it on `glk-closed`** (since 1.32.0). A page or framework that removes the modal when its state says "closed" removes it before the fade has run; wait for `glk-closed`, or `await modal.close()`, and the fade shows:

```js
modal.addEventListener('glk-closed', () => { state.dialog = null; render(); });
// or
await modal.close();
state.dialog = null;
```

While it is open the page behind it does not scroll (since 1.30.0): the top layer kept it inert for pointer and keyboard, but a wheel or a finger over the dimmed area still moved it. The lock is shared with `<glk-sheet>`: it ends when the last of them closes. Scripts of the page can still scroll it. A dialog taller than the window begins at its top and scrolls (since GlassKit 1.50.0; before, it was centred and its title out of reach).

Closes automatically on overlay click and <kbd>Escape</kbd>, with its fade, and emits `glk-close` then; `.close()` and removing `open` do not emit.

**A native `<dialog>` (since 1.20.0).** The overlay is opened with `showModal()`: it lies in the top layer, the page behind it is inert for pointer, keyboard and screen readers, focus moves in and returns to where it came from on close, and the content is out of reach while closed. Chrome focuses the first field of the content, Safari the first action — put `autofocus` on the element that should get the focus, in the content or on an action.

**One dialog for all questions (since 1.49.0).** Actions that change in the same step as `open`, before it or after it, count as if they had been there: `autofocus` on one of the new buttons gets the focus, without a mark it is on one of the new actions, never on a button of the last question. No frame to wait between the two, and no `focus()` of your own. A disabled action marked `autofocus` is passed over.

```js
modal.querySelector('[slot="actions"]').replaceChildren(remove, cancel);   // cancel.autofocus = true
modal.open = true;                                                         // the focus is on "Cancel"
```

While it is open, **everything outside is inert**. A `<glk-toast>` shows in the modal meanwhile and works there (since 1.50.0, 3.22); before, it could be seen and neither used nor announced.

**The actions are copies** of the `<button>`s in `slot="actions"`; a click on one is handed to its original. Since 1.28.0 they follow every change of the originals, attributes included: a confirm button that starts `disabled` unlocks once the page or a framework enables it — no `refresh()` needed. The copies change in place, so the focused one keeps the focus while it is relabelled or disabled, since 1.47.0 also while an action comes or goes. A label of three lines and more makes the row higher, and actions whose longest words do not fit side by side stand below each other (GlassKit 1.47.0); a short label reads better, "Move", with the folder's name in the dialog's text. An inline `onclick` runs once per click, on the original; until 1.28.0 the copy carried it too and it ran twice. An action that is under way takes `aria-busy="true"` (since 1.47.0), not `disabled`: its copy turns the ring of a `<glk-button busy>`, keeps the focus and hands no click on.


**The whole window (since 1.43.0).** `variant="media"`: the window less its safe areas, a dark scrim in both themes, no card; a head bar with the title, `slot="meta"`, `slot="head-actions"` and a close button that is always there (`close-label`, emits `glk-close`); the body centres a picture and fits it whole. Escape closes; arrow keys stay the page's. `slot="meta"` works on the card too. Parts `heading`, `meta`, `head-actions`, `close`.

```html
<glk-modal variant="media" title="Photo 1 of 2">
  <span slot="meta">Taken by Alex · 2 Dec 2026</span>
  <glk-button slot="head-actions" variant="tertiary" size="sm icon" aria-label="Download">…</glk-button>
  <img src="photo.jpg" alt="…">
</glk-modal>
```

---

### 3.20 `<glk-popover>`

Anchored dropdown / menu container. Wraps a trigger element (`slot="trigger"`) and floating content. The element handles `.is-open` toggling, outside-click dismiss, and <kbd>Escape</kbd>-key close internally.

```html
<glk-popover placement="end">
  <glk-button slot="trigger" variant="secondary" size="auto">Open menu</glk-button>
  <glk-list bare>
    <glk-list-item title="Share" interactive></glk-list-item>
    <glk-list-item title="Duplicate" interactive></glk-list-item>
    <glk-list-item title="Delete" variant="danger" interactive></glk-list-item>
  </glk-list>
</glk-popover>
```

| Attribute | Type | Default | Description |
|---|---|---|---|
| `open` | Boolean | `false` | Visibility state |
| `placement` | String | `bottom` | `top`, `bottom`, `start`, `end` |

Slots:
- `trigger` — element that toggles the popover on click
- default — floating content shown while open

Methods: `.show()`, `.close()`, `.toggle()`. Property: `.open`.
Events: `glk-open`, `glk-close`; `glk-closed` once it has faded out, however it was closed (since 1.52.0): a page that draws from its state takes a closed popover away then, not on `glk-close`.
Part: `anchor`, the box around the trigger and the panel (since 1.42.0).

The trigger gets `aria-expanded`, kept in step with `open` and set again when the trigger is swapped (since 1.20.0); `<glk-button>` and `<glk-pill>` hand it on to their native button.

**In the top layer (since 1.32.0, GlassKit 1.32.0).** The panel opens with the popover API and is placed by script: below the trigger, or above it with `placement="top"`, centred — `start` and `end` align it at the trigger's start or end edge — flipped to the other side where the viewport leaves no room, shifted along it to stay 8px inside, and kept at the trigger while the page scrolls or a size changes. Before, it hung absolutely below the trigger: an `overflow: hidden` around it cut it off, at the screen's edges it ran off, and closed it still widened the page by its box. <kbd>Escape</kbd> gives the focus back to the trigger when it was inside the panel. For a list of commands take `<glk-menu>` (3.33), for a hint on hover `<glk-tooltip>` (3.32).

**Naming warning:** the toggle method is deliberately called `.toggle()`, **not** `.togglePopover()` — the latter collides with the native `HTMLElement.togglePopover()` API from the HTML Popover specification.


**A click into an `<iframe>` closes it too (since 1.52.0),** as a click elsewhere on the page does, and so it is with `<glk-menu>` and the "more" list of `<glk-month>`. The page never hears of such a click; the elements notice that a frame got the focus. In a frame that had it before they notice nothing: there the document in the frame tells the page.

**Escape (since 1.35.0)** closes an open popover and is marked handled (`preventDefault()`): a sheet or modal around it stays open, and a container that closes on Escape checks `event.defaultPrevented`. `glk-open` and `glk-close` stay at the popover (no bubbling).

**In a narrow row (since 1.42.0, GlassKit 1.42.0)** the popover gives its trigger no more room than it has itself — GlassKit's `.glass-popover-anchor` is never wider than its place — so a trigger with a one-line label that ends in an ellipsis (`max-width: 100%` on the trigger) shrinks with the popover. Before, it kept the width of its text and ran under what came after it. A grid laid on the host to make the trigger shrink (`glk-popover { display: grid; grid-template-columns: minmax(0, 1fr) }`) can go.

---

### 3.21 `<glk-progress>`

Progress bar with its label and value.

```html
<glk-progress label="Upload" value="75" variant="success"></glk-progress>
<glk-progress label="Storage" value="90" variant="error" size="lg"></glk-progress>
<glk-progress label="CPU" value="45" size="sm"></glk-progress>

<!-- A quota: the fill is 3 / 20, the text says it in words (since 1.33.2) -->
<glk-progress label="Images this month" value="3" max="20" value-text="3 of 20" size="sm"></glk-progress>
```

| Attribute | Type | Description |
|---|---|---|
| `label` | String | Label text shown left of the bar; names the bar |
| `value` | Number | 0 to `max`; with decimals since 1.33.2 (before, cut to a whole number) |
| `max` | Number | The value of a full bar, `100` by default; the fill is `value / max` (since 1.33.2) |
| `value-text` | String | The text at the end of the label row (`3 of 20`) and the bar's value text for screen readers; without it, the percentage (since 1.33.2) |
| `variant` | String | `success`, `error` |
| `size` | String | `sm`, `md` (default), `lg` |

Properties: `value`, `max`, `valueText`. Parts: `label`, `value`, `track`, `fill` (since 1.33.2).

**A progress bar for assistive technology (since 1.33.2).** The element carries `role="progressbar"` through `ElementInternals`, with `aria-valuenow`, `aria-valuemin` (0), `aria-valuemax` and `aria-valuetext` (the value text), named by `label`. A bar without a visible label takes `aria-label` or `aria-labelledby` on the element. Until 1.33.2 it had no role, `value` was a percentage, and `value="3" max="20"` showed "3%" with a 3% fill.


**More tones, a tinted track (since 1.43.0):** `variant="warning"`, `"neutral"` (in the text colour), `"primary"` (the default, named); `tinted` draws the track in a light step of the fill's colour. Properties `variant`, `tinted`.

---

### 3.22 `<glk-toast>`

Notification at the top of the screen that hides itself (shown imperatively) — and, since 1.19.0, one that offers something: "A new version · Reload".

```html
<glk-toast id="toast"></glk-toast>

<script>
  toast.show('Saved successfully!', 'success', 3000);

  // An offer: a button and an ×, stays until one of them is used
  toast.show('A new version is ready', { action: { label: 'Reload', value: 'reload' } });
  toast.addEventListener('glk-action', (e) => { if (e.detail.action === 'reload') location.reload(); });
  toast.addEventListener('glk-close', () => { /* dismissed with × or Escape */ });
</script>
```

| Attribute | Type | Description |
|---|---|---|
| `message` | String | The text |
| `variant` | String | `success`, `error`, `warning` — colours the icon and the action |
| `duration` | Number | Auto-dismiss time in ms (default `3000`); `0` keeps it up. With an action there is no timeout unless `duration` is set |
| `visible` | Boolean | Shown |
| `action-label`, `action-value` | String | The action button, and the value `glk-action` reports (the label when missing) (since 1.19.0) |
| `placement` | String | `bottom`: at the lower edge, where it comes up from (since 1.52.0), for a page whose tools lie at the top. `--gl-toast-bottom` is the distance, above a tab bar of the page for instance; unset 24px, or 8px above the safe area |
| `dismissible` | Boolean | An × without an action; an action always brings one (since 1.19.0) |
| `close-label` | String | Name of the ×, `"Close"` by default (since 1.19.0) |

Methods: `.show(message, variant, duration)`, `.show(message, { variant, duration, action: { label, value }, dismissible })`, `.dismiss()`. In the options form, left-out keys keep their attribute, except `action`: a message without one shows no button, and one with an action but no `duration` stays. Calling `show()` again while the toast is up restarts its timer.

Slot: `icon` — replaces the built-in icon; leave its stroke unset and it takes the variant colour.

Events: `glk-action { action, label }` — the action was used; the toast closes unless a listener calls `preventDefault()` or shows the next message (`show('Restored')`) from the handler. `glk-close` — closed with the × or Escape. `glk-dismiss` — timed out. `glk-closed` — it has faded out, however it was closed (since 1.52.0): a page that adds a toast for each message takes the element away then.

While the pointer or the focus is on a toast with buttons, it does not time out. The toast is a polite live region (`role="status"`), so the message is announced; hidden, its buttons are inert, and closing it from the keyboard hands the focus back. Where it sits comes from GlassKit's `--gl-toast-top` — set it on an ancestor to place the toast below your header (with `viewport-fit=cover`, add `env(safe-area-inset-top)`).

**Above a sheet or a modal.** `<glk-sheet>` and `<glk-modal>` lie in the top layer as native dialogs. The toast does too, as a `popover="manual"` (since 1.39.0), open while it is in the document (hidden it stays invisible and lets the pointer through, and as a live region it keeps being read), and every `show()` puts it in again, last and so on top. But all that lies outside an open modal dialog is inert, in the top layer as well: its action was dead beside a sheet, no screen reader heard it, and a click on it went through to the overlay and closed the sheet. **Since 1.50.0 it shows in the dialog,** the topmost open modal one — a `<glk-sheet>`, a `<glk-modal>` or a `<dialog>` of the page's own: on every `show()`, and when a dialog opens or closes while it is up. Everything works there as on the page, Escape on the toast closes the toast alone, and when the dialog closes the toast stays in sight. The element itself stays where the page put it, with its events and methods; only its panel moves, so meanwhile it is not in the element's shadow root. `--gl-toast-top`, `-bg` and `-ground` go along, and so does an icon in `slot="icon"` that is an `<svg>`, an `<img>` or a custom element; one that needs the page's styles or ids, a font's glyph or a sprite's `<use>`, gives way to the built-in one there. **Do not** move the toast into the dialog or the top layer yourself; a `<glk-toast>` that lies in the dialog's content works too, in that dialog.

**Glass like the rest (GlassKit 1.46.0).** A toast floats over whatever the page shows, and that shines through: its glass dims the page as every surface that floats does (3.3, Over any content), so the text reads 4.8:1 or more over a white document. Its icon takes the tone its action has. `--gl-toast-ground` puts a ground under the toast's glass alone, `--gl-toast-bg` replaces the whole background, glass and ground; an opaque one takes the glass away. Both are inherited, so they can be set on the element or an ancestor, as `--gl-toast-top` is.

---

### 3.23 `<glk-accordion>` + `<glk-accordion-item>`

Collapsible sections.

```html
<glk-accordion>
  <glk-accordion-item title="What is GlassKit?" open>
    A glassmorphism CSS component library.
  </glk-accordion-item>
  <glk-accordion-item title="Do I need a framework?">
    No — vanilla HTML works.
  </glk-accordion-item>
</glk-accordion>
```

**`<glk-accordion>`** — container, no attributes.

**`<glk-accordion-item>`**

| Attribute | Type | Description |
|---|---|---|
| `title` | String | Trigger label |
| `open` | Boolean | Expanded state |

Default slot: body content. Events: `glk-toggle` → `{ open }`. Property: `.open`. Parts: `item`, `trigger`, `content`, `body` (since 1.30.0). A word of the title that does not fit breaks (GlassKit 1.49.0).

The trigger carries `aria-expanded` and `aria-controls`; a closed section is `inert`, so its links and fields are out of the tab order and the accessibility tree until it opens (since 1.20.0 — before, they were only squeezed to zero height and Tab still reached them).

An open section takes the height of its content, however long, and slides to it (GlassKit 1.30.0: a grid row from `0fr` to `1fr`). Until then it ended at 500px and cut off the rest — a list of 40 rows showed 500 of 1,220px. Never lift a cap with `max-height` of your own; there is none to lift.

**A summary in the head (since 1.39.0).** `slot="summary"` puts the values of a closed entry beside its title — a headline, a date — in GlassKit's `.glass-accordion__summary`: the room up to the chevron, one muted line with an ellipsis. It is inside the trigger: a click on it, Enter and Space open the item, and it is part of the trigger's name. It shows while something is slotted, open or closed; hide it while open with `glk-accordion-item[open] [slot="summary"] { display: none; }`. Part `summary`. The trigger shows a focus ring for the keyboard since GlassKit 1.39.0.

```html
<glk-accordion-item title="Details of the news">
  <span slot="summary">Summer party · 31.10.2026 · Lena Hoffmann</span>
  …
</glk-accordion-item>
```

---

### 3.24 `<glk-list>` + `<glk-list-item>`

iOS-style grouped settings list. Items carry a leading icon, title + optional subtitle, and a trailing element. Dividers between items are drawn automatically by GlassKit CSS — **never** add `<hr>` or divider markup manually. Supports section headers, large icons (40×40), multi-line subtitles, trailing value text, and semantic `danger`/`accent` variants.

#### Settings-style list with section header and large icons

```html
<glk-list header="Recommendations">
  <glk-list-item title="Review downloaded media" subtitle="Save up to 1.38 GB. Review files and remove as needed." leading-lg wrap interactive>
    <svg slot="leading" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
    <svg slot="trailing" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="9 18 15 12 9 6"/>
    </svg>
  </glk-list-item>
  <glk-list-item title="AusweisApp Bund" subtitle="Version 2.5.1" leading-lg detail="24 MB" interactive>
    <svg slot="leading" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="2" y="3" width="20" height="18" rx="2"/>
      <path d="M9 3v18"/><path d="M15 3v18"/>
    </svg>
    <svg slot="trailing" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="9 18 15 12 9 6"/>
    </svg>
  </glk-list-item>
  <glk-list-item title="View all subscriptions" variant="accent" center interactive></glk-list-item>
</glk-list>
```

#### Compact menu with danger variant

```html
<glk-list>
  <glk-list-item title="Share" center interactive></glk-list-item>
  <glk-list-item title="Duplicate" center interactive></glk-list-item>
  <glk-list-item title="Delete" variant="danger" center interactive></glk-list-item>
</glk-list>
```

#### Attributes

**`<glk-list>`**

| Attribute | Type | Description |
|---|---|---|
| `header` | String | Section header text — renders as uppercase label above the list |
| `flush` | Boolean | Edge-to-edge variant — removes side borders and radius and reaches both edges of its container: `<glk-card>`, the body of `<glk-modal>`, `<glk-sheet>` (since 1.29.1, GlassKit 1.29.1; before, it only moved to the start). Elsewhere set `--gl-list-flush-inset` to the container's horizontal padding (unset: 20px) |
| `bare` | Boolean | Strips background, border, shadow — use inside `<glk-popover>` or `<glk-card>` to avoid double glass surfaces |
| `pill` | Boolean | Hover, press and the keyboard's ring in the shape of the chosen row, also in a list without one (since 1.50.0). A navigation with headings is a list per group, and only one of them holds the chosen row: `pill` on each, or the others light up in a bar. Not with `grid` and `cards`. Property `pill` |
| `sortable` | Boolean | The items can be reordered by mouse, touch and keyboard (since 1.32.0, see 3.37) |
| `group` | String | Lists with the same group exchange items, and breadcrumbs of the group take them (since 1.32.0) |
| `grid` | Boolean | The items as tiles side by side, each a pane of glass (since 1.34.0, GlassKit's `.glass-list--grid`) — see below |
| `collapsible` | Boolean | The header is a button that folds the list, with the number of items at its end (since 1.42.0) — see below |
| `collapsed` | Boolean | Folded, with `collapsible`; set by the page, as attribute or property, it emits nothing (since 1.42.0) |
| `count` | String | The count on a collapsible header instead of the number of items — a list that loads its rows later knows their number before it has them; `count=""` shows none (since 1.42.0) |
| `handle` | `start` \| `end` | Where every item's handle stands: before the icon, or (default) after the trailing content (since 1.34.0); an item's own `handle` wins |

Properties: `messages`, the sorting announcements in the page's language (3.37); `collapsible`, `collapsed` and `count` (since 1.42.0; `count` `null` shows the number of items).

**`<glk-list-item>`**

| Attribute | Type | Description |
|---|---|---|
| `title` | String | Primary text (medium weight, truncated with ellipsis) |
| `subtitle` | String | Secondary text (muted, small, truncated) |
| `interactive` | Boolean | Enables hover / focus / active states and `glk-click` event. Since 1.32.0 the row is a button for the keyboard and assistive technology: in the Tab order, Enter and Space click it, a focus ring shows where it is (before, only a pointer reached it). Put no other control inside an interactive item — a button inside a button is lost to assistive technology |
| `container` | Boolean | In a sortable list: the item takes a dropped item inside it — a submenu, a folder. That level is not in this list, so the page moves the item (since 1.32.0) |
| `no-drag` | Boolean | In a sortable list: the item stays where it is (since 1.32.0) |
| `mouse`, `actions="menu"` | Boolean, String | With a `<glk-swipe-action>` in the row (since 1.51.0, 3.46): swiped with a mouse too; the same actions in a menu as well. On `<glk-list>` for all its items |
| `menu` | String | The id of a `<glk-menu>` the row opens, on a right click, on the context menu key and under a resting finger; on `<glk-list>` for all its items (since 1.52.0, below) |
| `selected` | Boolean | The entry a list beside its detail shows: a pill of glass (GlassKit's `.is-selected`), raised in the light theme, smoked in the dark one (GlassKit 1.45.0), and `aria-current="true"` on the row; the page sets it, a click does not (since 1.34.0) |
| `handle` | `start` \| `end` | The handle before the icon, or after the trailing content; unset, the list's `handle` (since 1.34.0). The property reads where it stands |
| `center` | Boolean | Centered single-text variant (for action rows like "Reset to defaults") |
| `leading-lg` | Boolean | Large 40×40 leading icon with rounded corners (for app icons; use 32×32 SVG or `<img>`) |
| `wrap` | Boolean | Multi-line subtitle — allows up to 3 lines with ellipsis (requires `subtitle`) |
| `detail` | String | Muted trailing value text (e.g. file size "24 MB", version number) — rendered before `slot="trailing"` |
| `variant` | String | Semantic color: `"danger"` (red destructive) or `"accent"` (primary color). Inherits to title and leading icon |

#### Slots (on `<glk-list-item>`)

| Slot | Purpose |
|---|---|
| `leading` | Icon slot (24×24 SVG recommended, or 32×32 with `leading-lg`; use `stroke: currentColor`) |
| `trailing` | Chevron, badge, or button — rendered after `detail` value |
| `title-trailing` | Beside the title — a badge such as "AI", a mark; moves under the title where the row is too narrow (since 1.35.0) |
| `extra` | Below the subtitle — a link ("Undo"), a line of chips (since 1.35.0; not `content`, which names the row's middle column in GlassKit) |
| `handle` | A grip at the row's end — or its start with `handle="start"` (since 1.34.0) — for a sortable list (since 1.32.0), e.g. an `<svg>`: with one, a pointer starts a drag only there — a tap on the row still clicks it — and a finger on it drags at once. The keyboard is not limited by it: Space on the row picks the item up |

Parts (since 1.34.0): `item` (the row) and `handle` on `<glk-list-item>`, since 1.35.0 also `title`, `subtitle`, `title-trailing`, `extra`; `header` and `list` on `<glk-list>`, since 1.42.0 also `fold` (the button of a collapsible header) and `count`, since 1.47.0 `drop-label`. GlassKit 1.35.0's `--gl-list-title-size`, `--gl-list-title-weight`, `--gl-list-subtitle-size` set a row's type, `--gl-list-item-selected-inset`, `-radius`, `-shadow`, `-color`, `-weight` the chosen row's pill (`0`, `0`, `none`: a flat tint); set on the list, the inset and the radius also shape hover, press and ring of the rows beside it (GlassKit 1.47.0). Since 1.36.0 the parts `leading` and `trailing` reach the boxes at the row's ends, GlassKit 1.36.0's `--gl-list-leading-width` widens the leading box — a time and a chip before the text, e.g. `84px` with `leading-lg` — and the dividers follow it, and the chosen row's title takes the row's colour, so `--gl-list-item-selected-color` reaches it (before, it kept the text colour). **Do not** adopt stylesheets into list items for type or a flat selection, or keep own rows for a wider leading place.

#### A list beside its detail (since 1.34.0)

```html
<glk-list aria-label="Pages">
  <glk-list-item title="Home" interactive></glk-list-item>
  <glk-list-item title="Opening hours" interactive selected></glk-list-item>
</glk-list>
```

`selected` marks the entry an editor next to the list shows: GlassKit 1.34.0's `.is-selected` lays a pill of glass into the row, as the selected tree item has — raised in the light theme, smoked with a rim in the dark one since GlassKit 1.45.0, where title and second line read above 7:1 —, the title semibold and the icon in the accent, and the row carries `aria-current="true"`. The page sets it and moves it when another entry opens; a click does not. `--gl-list-item-selected-bg` sets the pill's surface (unset `--gl-selected-bg`, the surface of everything chosen, then `--gl-surface-4`). In a list with a chosen item hover, press and the keyboard's ring of every item take the pill's shape (since 1.47.0); a list without one keeps the bar across the row, tiles and cards keep their own. **Do not** paint a chosen row through adopted stylesheets or `data-*` hooks.

#### Tiles (since 1.34.0)

```html
<glk-list grid sortable aria-label="Components">
  <glk-list-item title="News" subtitle="Component"><svg slot="leading">…</svg></glk-list-item>
  <glk-list-item title="Submenu" subtitle="2 components" container><svg slot="leading">…</svg></glk-list-item>
  <glk-list-item title="Team" subtitle="Component"><svg slot="leading">…</svg><glk-badge slot="trailing">New</glk-badge></glk-list-item>
</glk-list>
```

`grid` lays the items out side by side — as many columns as fit at `--gl-list-tile-width` (140px), `--gl-list-tile-gap` (12px) apart, at least `--gl-list-tile-min-height` (112px) high. Every tile is a pane of glass of its own (the list itself has none): the icon at the top, title and subtitle at its foot, `trailing` in the top end corner, a handle in the bottom end corner, no dividers. Hover, focus ring, `selected` and the drag states work as on rows. Sorted, the tiles move on the horizontal axis (3.37). A tile grid of the page's own made with `::part(list)` loses hover, focus and drag states to the page's `background` and `box-shadow`, which win over the shadow tree — take `grid`.

#### The grip first (since 1.34.0)

```html
<glk-list sortable handle="start" style="--gl-list-item-divider-inset: 90px">
  <glk-list-item title="News" subtitle="Component">
    <svg slot="handle" aria-hidden="true">…</svg>   <!-- 18px grip -->
    <svg slot="leading">…</svg>                     <!-- 28px icon -->
  </glk-list-item>
</glk-list>
```

`handle="start"` on the list, or on one item, puts the handle before the icon — first in the row and first in the Tab order, so a button in it is reached before the row's other controls. The dividers then run from the row's padding, since the grip's width is the page's; GlassKit's `--gl-list-item-divider-inset` sets where they start — here 20 + 18 + 12 + 28 + 12 = 90px, where the text begins. **Do not** reorder the handle by adopted stylesheets (`order: -1`).

#### A header that folds (since 1.42.0)

```html
<glk-list header="Contact" collapsible>…</glk-list>
<glk-list header="Payment" collapsible collapsed>…</glk-list>
<glk-list id="orders" header="Orders" collapsible collapsed count="128"></glk-list>   <!-- rows load on opening -->

<script>
  // Keep the user's choice
  for (const list of document.querySelectorAll('glk-list[collapsible]')) {
    list.addEventListener('glk-toggle', (event) => prefs.set(list.header, event.detail.collapsed));
  }

  // Load the rows when the list opens the first time
  const orders = document.querySelector('#orders');
  orders.addEventListener('glk-toggle', async (event) => {
    if (!event.detail.collapsed && !orders.children.length) orders.append(...await loadOrderRows());
  });
</script>
```

`collapsible` makes the header a button that folds the list — GlassKit 1.42.0's `.glass-list__fold`: a chevron that turns, the `header` text, and at its end the number of items (the `<glk-list-item>` children not `hidden`), which stays while the list is folded. `count` sets a number of the page's own, and `count=""` shows none. `collapsed` folds it. A press on the header toggles it and emits `glk-toggle` `{ collapsed }`, and so does a drag that opens a folded list (3.37); the attribute or property set by the page emits nothing. Folded, the items stay in the DOM, out of sight and out of the tab order, and the focus in a list that folds goes to its header. The button carries `aria-expanded` and `aria-controls` for the list, and its label takes the control text, 4.5:1 on glass, where the muted header did not reach it. **Do not** build a fold of your own above a list — a button with a chevron and a `hidden` list — or take the items out of the DOM to fold it.

#### Wrapping text (since 1.23.0)

Title and subtitle keep to one line, and `wrap` clamps the subtitle at three lines. GlassKit's list tokens change that for a whole app, one list or one row; they are inherited into the element's shadow root: `--gl-list-title-white-space` and `--gl-list-subtitle-white-space` (`nowrap` by default, `normal` wraps) and `--gl-list-subtitle-lines` (the clamp of `wrap`, `3` unless set, `none` = every line). A word wider than the column (an e-mail address) breaks instead of running out of the row. For breaks at syllables set `hyphens: auto; -webkit-hyphens: auto` on `glk-list` or the page; it is inherited too.

```css
:root {
  --gl-list-title-white-space: normal;
  --gl-list-subtitle-white-space: normal;
  --gl-list-subtitle-lines: none;
}
```

#### Events

`<glk-list-item>` emits `glk-click` when clicked, but only if `interactive` is set. A sortable `<glk-list>` emits `glk-sort-start`, `glk-sort-over`, `glk-sort` and `glk-sort-cancel` (3.37). A collapsible `<glk-list>` emits `glk-toggle` `{ collapsed }` when its header folds or opens it, and when a drag opens it (since 1.42.0) — the same name as on `<glk-accordion-item>`, with another detail.

#### Sortable (since 1.32.0)

```html
<glk-breadcrumbs group="menu">
  <glk-breadcrumb href="/app">My app</glk-breadcrumb>
  <glk-breadcrumb current>Main menu</glk-breadcrumb>
</glk-breadcrumbs>

<glk-list sortable group="menu" header="Main menu">
  <glk-list-item title="Services" interactive container></glk-list-item>
  <glk-list-item title="Pricing" interactive></glk-list-item>
  <glk-list-item title="Imprint" interactive no-drag></glk-list-item>
</glk-list>
```

The items move within the list by mouse, touch (a long press) and keyboard — on a focused item Space picks it up, with or without a handle, the arrows move it, Space drops it; Enter still clicks an `interactive` item. A drop onto an item with `container`, or onto a crumb of breadcrumbs in the same `group`, means another level: the page moves the item there. Within the list, the list moves the node itself unless a `glk-sort` listener cancels. Without a `group` the list keeps its items to itself, and only breadcrumbs with `drop-target` and no `group` take them. Since 1.42.0 the lists of a group take items when they are empty or folded too, and the keyboard goes on from list to list, since 1.46.1 with Right and Left into the next column of a board. Events, keyboard and announcements: 3.37.

#### Changing single items (since 1.32.0)

The page changes one item with the DOM's own methods — `append()`, `remove()`, `insertBefore()`, a new `title` — without rendering the list again. A moved item is the same element, and the scroll position stays. While the focus is in the list it stays with the item: on a moved one; for a removed one it goes to the item that took its place, else the one before. Removing an item that is being dragged cancels the drag. `highlight()` on a `<glk-list-item>` flashes its row for 1.2s — for an item that changed elsewhere, on another device or by an undo — in GlassKit's `--gl-flash-color` (unset: the primary at 30 %), not under `prefers-reduced-motion`:

```js
const item = list.querySelector(`[data-id="${id}"]`);
item.title = 'Pricing and plans';   // renamed elsewhere
list.prepend(item);                  // moved to the top: the same element, focus included
item.highlight();
```

#### Internals (for framework authors)

Both elements use pure Shadow DOM with slot projection — no child node cloning — so they compose cleanly inside lit-html, HybridsJS, React, Vue, and Svelte templates. `<glk-list>` observes its direct children via `MutationObserver` and sets a `data-last` attribute on the final `<glk-list-item>`; each item's shadow carries a one-line override sheet (`:host([data-last]) .glass-list__item::after { content: none; }`) to suppress the auto-divider on the last row. Divider inset automatically adjusts for `leading-lg` via CSS `:has()`. Zero CSS duplication.


**Cards, stacked rows, a whole list as a drop target (since 1.43.0).** `cards`: every row its own pane of glass with a gap, in the row's layout; a `selected` row wears a ring. `stack-below="400px"`: below that width of the list (measured) every row puts its trailing content under its text; property `stacked`. `drop="list"` (with `sortable` and `group`): the list takes a dragged item as a whole, also with rows — a column of a board ordered by the page; `glk-sort` says `to: { container, index: null }`, `target: null`; its own items cannot land in it again; `drop-label` shows what the drop does ("Set to Done"): right under the header, at the top of what is in sight while a long list scrolls, on a second line where it has to be, in the middle of an empty list (since 1.47.0; in the list's middle and on one line before, out of sight in a long list and under the dragged item in a short one). The dragged item makes way for the words; part `drop-label`, and `--gl-list-drop-label-top` (8px) on the list keeps them clear of a bar that lies over its top. Lit as a whole, a list of cards or tiles has the cards' corners and its ring 4px off them (GlassKit 1.46.1): a column that scrolls needs 6px of padding to show it.

```html
<glk-list cards><glk-list-item title="My team" subtitle="…" wrap selected></glk-list-item></glk-list>
<glk-list sortable group="status" header="Done" drop="list" drop-label="Set to Done">…</glk-list>
```

**A menu for every row (since 1.52.0, needs GlassKit 1.52.0).** `menu="<id>"` on the list, or on a single item, names a `<glk-menu>` of the page: it opens at the row on a right click, on the context menu key and under a finger that rests on it, and `menu.source` is that row. Under the finger the row gives way, lifts, and the other rows step back while the menu is open; letting go clicks nothing. It works beside swipe actions, which then need no `actions="menu"`; in a `sortable` list the resting finger goes on lifting the row, and the menu keeps the right click and the key.

```html
<glk-list menu="mail-actions">
  <glk-list-item title="Anna Berg" subtitle="Lunch on Friday?" interactive data-id="17"></glk-list-item>
</glk-list>
<glk-menu id="mail-actions">
  <glk-menu-item value="pin">Pin</glk-menu-item>
  <glk-menu-item value="delete" variant="danger">Delete</glk-menu-item>
</glk-menu>

<script>
  document.getElementById('mail-actions').addEventListener('glk-select', ({ target: menu, detail }) => act(detail.value, menu.source.dataset.id));
</script>
```

- **An avatar in the leading box** keeps its round shadow (since 1.52.0); with `leading-lg` the box cut it off square.
- **Opening a row** is a change of view: let it grow with `transition('open', …)` (section 0). Its title travels along by itself, to `data-glk-part="title"` in what it opens; put `data-glk-part="avatar"` on the avatar in both.

---

### 3.25 `<glk-segmented>`

A small, exclusive choice as one control (since 1.15.0) — traffic light, morning / afternoon, mode. One `<button>` per option, the chosen one marked `aria-pressed="true"` (GlassKit styles exactly that attribute); a value change only re-sets the attribute, never rebuilds, so focus stays on the pressed button; new `options` keep the button of every value that is still there (since 1.47.0). Form-associated (`GlkFormElement`): a surrounding `<form>` receives `name=value`, reset restores the initial value.

```html
<glk-segmented full name="status" label="Status" value="y"
  options='[{"value":"g","label":"Green","tone":"success"},{"value":"y","label":"Yellow","tone":"warning"},{"value":"r","label":"Red","tone":"error"},{"value":"x","label":"Locked","disabled":true}]'>
</glk-segmented>
```

| Attribute | Type | Description |
|---|---|---|
| `options` | JSON | `[{ value, label, tone?, disabled?, badge?, badgeLabel?, badgeTone? }]`; `tone` is `success` \| `warning` \| `error` and puts a dot in that colour before the label; `badge` is a count after the label (since 1.29.0), `badgeLabel` words it for the name; `badgeTone` is `primary` \| `success` \| `warning` \| `error` and colours the count alone, without the dot (since 1.31.0) |
| `value` | String | Value of the chosen option (reflected property) |
| `full` | Boolean | Buttons share the width |
| `overflow` | String | What happens when the options do not fit: `scroll` — one row that scrolls sideways, the chosen option kept in view; `wrap` — breaks into lines. Without it the row stays one line (since 1.17.0) |
| `label` | String | `aria-label` of the group (no default — set it) |
| `name` | String | Form field name |
| `disabled` | Boolean | The whole row (since 1.22.3); a `<fieldset disabled>` around it disables it too |
| `droplet` | Boolean | The chosen option sits on a drop of glass that glides to the next one and can be dragged (since 1.27.0) — recommended |
| `icon-only` | Boolean | The options show their icons alone, square; each label becomes the button's `aria-label` and `title` (since 1.28.0) |
| `size` | String | `sm`: a row of about 32px beside small buttons, icon-only options 26px square — GlassKit's `.glass-segmented--sm`; the compact density gives every row that size (since 1.42.0) |
| `busy` | Boolean | The choice is being saved: a ring turns on the chosen option, none can be chosen, the focus stays (since 1.49.0, 3.18) |

Properties: `value`, `options` (array or JSON text), `full`, `overflow`, `label`, `disabled`, `droplet`, `iconOnly`, `iconStyle`, `size` (since 1.42.0). Slots: `icon-<value>` (since 1.28.0). Events: `glk-change` `{ value }` — only on a change made by the user, not on `.value = …`. Parts: `group`, `item` (each option's button), `badge` (its count) — the last two since 1.31.0.

**Icons (since 1.28.0).** Each option takes its icon from the slot `icon-<value>` — an `<svg>`, a font icon, an `<img>`. It sits in GlassKit's `.glass-segmented__icon` before the label, in the option's colour, and grows under the drop; an option without one has no icon box, and an icon added or removed later shows or hides it. The icon box is `aria-hidden`, so a font icon's text never joins the name. `icon-only` is for a row of icons alone — a light / dark / auto switch:

**Coloured logos (since 1.35.0).** An SVG icon strokes as a line icon, which outlines a coloured logo in the text colour. `icon-style="color"` keeps every option's logo in its own fills and strokes, `"iconStyle": "color"` in an option's JSON that one (GlassKit's `.glass-segmented__icon--color`). Attributes on the `<svg>` itself lose to the slotted rule — use the attribute, never `stroke="none"` on every shape.

```html
<glk-segmented droplet icon-only label="Theme" value="dark"
  options='[{"value":"light","label":"Light"},{"value":"dark","label":"Dark"},{"value":"auto","label":"Auto"}]'>
  <svg slot="icon-light" viewBox="0 0 24 24"><!-- sun --></svg>
  <span slot="icon-dark" class="material-icons">dark_mode</span>
  <svg slot="icon-auto" viewBox="0 0 24 24"><!-- screen --></svg>
</glk-segmented>
```

GlassKit 1.28.0's tokens for the chosen option reach the element by inheritance: `--gl-segmented-active-bg`, `--gl-segmented-active-shadow` and `--gl-segmented-active-color` — for a dark brand, on which the light surface leaves a white label below 4.5:1. The drop takes the same surface. Since GlassKit 1.42.0 the track is a well in dark mode everywhere, `--gl-dialog-well` — on the brightest part of the background the chosen option's white read 4.0:1 on the light track — and the labels of the options not chosen take `--gl-color-control-text`, the text at 85 %; on glass on glass the track is `--gl-nested-well` (3.6). Right on the page the chosen option is `--gl-segmented-raised` in dark mode, white 19 % (GlassKit 1.48.0).

**Counts (since 1.29.0).** `badge` on an option shows how much waits behind it — open invoices, new tickets — as a pill after the label (GlassKit's `.glass-segmented__badge`, tabular figures), neutral without a tone and in the tone's colour with one. A number or a short text; missing, empty or `0` shows none. Use it instead of a count in the label: `"Tickets (1)"` reads as part of the label and can be neither styled nor announced apart. The button's name says both, `"Tickets, 1"`; `badgeLabel` words it, `"Tickets, 1 open"`. With `icon-only` the badge sits at the icon's corner, as on `<glk-tab-item>`, and the button's `title` carries it too. Setting `options` again fills the buttons in place, so a live count keeps the focus and the drop; since 1.47.0 also with an option more or less or in another order — an option that shows only while it is needed takes neither the focus nor a click away. **Its own colour (since 1.31.0):** `badgeTone` — `primary`, `success`, `warning`, `error` — colours the count alone (GlassKit's `.glass-segmented__badge--*`), without the dot `tone` puts before the label; with both, the count keeps its own colour. Use it for a red count of new calls on an "Open" option, never a `tone` for that. Size and hairline: GlassKit's `--gl-segmented-badge-height`, `-font-size`, `-border`; anything else through `::part(badge)`.

```html
<glk-segmented droplet overflow="scroll" label="Customer" value="invoices"
  options='[{"value":"payments","label":"Payments"},{"value":"invoices","label":"Invoices","badge":2},{"value":"tickets","label":"Tickets","tone":"warning","badge":1,"badgeLabel":"1 open"}]'>
</glk-segmented>
```

With `overflow="scroll"` the chosen option is centred in the row after the first layout, on every value change and when the row's width changes — the row scrolls, never the page. Seven areas on a phone:

```html
<glk-segmented full overflow="scroll" label="Area" value="g"
  options='[{"value":"a","label":"General"},{"value":"b","label":"Hours"},…,{"value":"g","label":"Privacy"}]'></glk-segmented>
```

The attribute is `overflow`, not `scroll`: `scroll` is a method of every element, and a framework that sets a property whenever the element has one (hybrids, Vue, React 19) would overwrite that method instead of setting the attribute.

**In a flex or grid row, and while all fit (since 1.44.5, needs GlassKit 1.44.5).** With `overflow="scroll"` the element yields to its container (`min-width: 0; max-width: 100%` on the host): beside a label in a flex row on a phone it takes the room that is left and scrolls in it. Before, as a flex item it kept the width of all its options side by side, ran past its container and never scrolled; a `min-width: 0` of your own on the element can go. While every option fits, the row carries `data-fits` and clips nothing, so the shadow under the chosen option and under the drop shows in full, as without `overflow`; it scrolls again, the chosen option centred, as soon as the options stop fitting.

**Droplet (since 1.27.0) — recommended.** `<glk-segmented droplet>` gives the chosen option the drop of the tab bar: it runs to a new option, stretches on the way and settles, the text it passes lights up, and a finger can drag it. A drag that ends on an option selects it like a tap — `value`, `glk-change`, the form value; disabled options are skipped; a disabled row dims the drop and cannot be dragged. With `overflow="scroll"` a swipe still scrolls the row: only the drop itself is dragged, and the row scrolls along at its edges; the centring of the chosen option keeps working, the drop rides along.

```html
<glk-segmented droplet full overflow="scroll" label="Area" value="a" options='[…]'></glk-segmented>
```

**Tooltips per option (since 1.39.0).** An icon-only row shows each label in a tooltip — on hover after a moment, at once on keyboard focus, on a long press, as `<glk-tooltip>` — instead of the native `title`, which showed neither on focus nor on touch. An option's `hint` is the tooltip's second line (GlassKit's `.glass-tooltip__hint`) and the button's `aria-description`; in a row with labels, an option with a hint shows the hint alone. `tooltip-placement`: `top` (default), `bottom`, `start`, `end`. Part `tooltip`. The row keeps its drop, form value, `glk-change` and badges. **Do not** build own icon buttons with `glk-tooltip` for this.

```html
<glk-segmented icon-only tooltip-placement="bottom" label="Where the editor opens" value="col"
  options='[{"value":"col","label":"In the column","hint":"The preview stays on the right"},
            {"value":"preview","label":"Instead of the preview","hint":"A wider editor, the fields stay in the middle"}]'>
  <svg slot="icon-col">…</svg><svg slot="icon-preview">…</svg>
</glk-segmented>
```

**Small, for toolbars (since 1.42.0, needs GlassKit 1.42.0).** `size="sm"` makes the row about 32px high, beside small buttons in the head of a pane — a view switch, a preview switch of icons alone, whose options are 26px square (GlassKit's `.glass-segmented--sm`). In the compact density every row has that size. Three GlassKit tokens hold the size and set any other: `--gl-segmented-padding` (4px), `--gl-segmented-item-padding` (8px 14px) and `--gl-segmented-icon-item-size` (34px); `sm` and the density set 2px, 4px 10px and 26px. **Do not** shrink the row through `::part(group)` and `::part(item)` paddings.

```html
<div class="toolbar">
  <glk-segmented size="sm" label="View" value="table"
    options='[{"value":"table","label":"Table"},{"value":"tiles","label":"Tiles"},{"value":"board","label":"Board"}]'></glk-segmented>
  <glk-segmented size="sm" icon-only tooltip-placement="bottom" label="Preview" value="phone"
    options='[{"value":"phone","label":"Phone"},{"value":"tablet","label":"Tablet"}]'>
    <svg slot="icon-phone" viewBox="0 0 24 24">…</svg><svg slot="icon-tablet" viewBox="0 0 24 24">…</svg>
  </glk-segmented>
  <glk-button variant="secondary" size="sm auto">Export</glk-button>
</div>
```


**A last option that holds the rest, edges that fade, an inherited value (since 1.43.0).** `overflow="menu"`: the element measures itself and folds what does not fit into a last option that opens a `<glk-menu>`; the chosen option never folds; a choice in the menu emits `glk-change { value }`, and the focus goes to the chosen option unless a listener put it elsewhere (since 1.45.1). `more-label` (`"{count} more"`), `more-badge` (`sum` or `dot`) for the counts of folded options; part `more`. Give it its own width: a block, or `flex: 1 1 auto; min-width: 0` in a flex row — without the `min-width` it keeps the width of all its options and never folds. Where not even the chosen option and "1 more" fit, it shows the row that needs the least room (since 1.45.1). `overflow="scroll"` marks `data-more-start` / `data-more-end`, and the row fades there. `inherited`: a dashed frame, the option outlined, described "inherited" (`inherited-label`).

```html
<glk-segmented label="Views" overflow="menu" value="all" options='[…]'></glk-segmented>
<glk-segmented label="See" inherited value="short" options='[…]'></glk-segmented>
```

---

### 3.26 `<glk-steps>`

Progress through a short flow (since 1.15.0), purely presentational: the current step carries `aria-current="step"`, done steps show an SVG check. The narrowing in tight frames is the CSS block's container query (below 360 px only the current label stays) — the element knows nothing about it, so in a flex row give it a width. Since GlassKit 1.28.0 the lines give way there first, the circles keep their size and the row never runs past its frame; a `::part(steps) { gap: … }` workaround can go.

```html
<glk-steps steps="Day,Slot,Dog,Confirm" current="2" label="Progress"></glk-steps>

<!-- Since 1.35.0: a state per step, for steps done in any order -->
<glk-steps steps='[{"label":"Test","state":"todo"},{"label":"Address","state":"done"},{"label":"Spread","state":"current"}]'></glk-steps>
```

| Attribute | Type | Description |
|---|---|---|
| `steps` | String | Comma-separated labels, or since 1.35.0 a JSON array of labels or of `{ label, state }` with `done`, `current`, `todo` (property also accepts an array) |
| `current` | Number | 0-based index of the current step (reflected property) — the short form for steps in order; a step without a state takes it from here |
| `label` | String | `aria-label` of the list, optional |
| `done-label` | String | What a screen reader hears after a done step (since 1.35.0; default "done") |

Part: `steps`. A done step says so in words too (visually hidden), since out of order the position no longer tells.

---

### 3.27 `<glk-sheet>`

Bottom sheet (since 1.15.0) — the mobile sibling of `<glk-modal>`, same API shape. **Since 1.30.0 a native `<dialog>` opened with `showModal()`**, like the modal: it lies in the top layer, above every fixed or transformed element of the page whatever its `z-index` (on iOS a fixed tab bar with a backdrop filter could land above the old fixed `div`), the page behind it is inert and does not scroll, focus moves in (`autofocus` decides where), and Escape arrives as the dialog's `cancel` event. Opening and closing are animated by GlassKit's `.glass-sheet` block: `.is-active` is added one frame after `showModal()`, and on closing the dialog closes only after the panel's `transitionend` (safety net 400 ms); under `prefers-reduced-motion` it switches at once. `inline` keeps the panel in the flow; the dialog stays closed then.

```html
<glk-sheet id="sheet" title="Rebook to …">
  <p>Content: a list, text, a form.</p>
  <glk-button slot="actions" variant="secondary" onclick="sheet.close()">Close</glk-button>
</glk-sheet>
<script>sheet.show();</script>
```

| Attribute | Type | Description |
|---|---|---|
| `open` | Boolean | Shown as an overlay (reflected property) |
| `inline` | Boolean | In the flow, no overlay, always visible — e.g. inside a phone frame or a card |
| `title` | String | Heading; names the dialog |
| `label` | String | The dialog's name without a visible title (since 1.35.0; before, it had none) |
| `dismissible` | Boolean | A round close button at the end of the head (since 1.35.0); a click closes like a click outside, with `glk-close` |
| `close-label` | String | Its name, default "Close" (since 1.35.0) |
| `placement` | `bottom` \| `start` \| `end` | A full-height panel at that side, 440px wide and 16px from the edges (GlassKit's `--gl-sheet-side-width`, `--gl-sheet-side-inset`), sliding in from the side, no grip, actions side by side (since 1.35.0) |
| `modeless` | Boolean | Opened with `show()`: no scrim, so the panel's own glass dims the page under it and reads over any content (GlassKit 1.46.0, 3.3), the page stays usable and other dialogs open above it, Escape inside closes it, a click outside does not, focus moves into the panel (or to `[autofocus]`) and back (since 1.35.0). Set or removed on an open sheet, it reopens in the other mode, and the page's scroll lock follows (since 1.40.0) |
| `contained` | Boolean | With `modeless`: placed against the nearest positioned element around it — a pane with `position: relative` — instead of the window; a modal sheet lies in the top layer and keeps the window. Property `contained` (since 1.42.0) |

Methods: `show()`, `close()` — since 1.32.0 `close()` returns a promise that settles once the sheet has slid out, at once when nothing was shown. Slots: default (content), `actions`. Events: `glk-open` — whenever it opens, by attribute, property or `show()` (since 1.30.0), for instance to hide a page's own fixed bars; `glk-close` — only when the user closes it (scrim click, Escape), like `<glk-modal>`; `close()` does not emit; `glk-closed` — once the sheet has slid out and its dialog has closed, however it closed, at once under `prefers-reduced-motion` (since 1.32.0). A page that renders the sheet from state drops it on `glk-closed` (or after `await sheet.close()`), so the slide-out shows instead of the sheet vanishing. Parts: `overlay` (the `<dialog>`), `sheet`, `title`, `body`, `actions`; since 1.35.0 `grip`, `head`, `eyebrow`, `leading`, `trailing`, `close`. Slots since 1.35.0: `eyebrow` (a line above the title), `leading`, `trailing` (before and after it in the head).

**Since 1.35.0 `glk-open`, `glk-close` and `glk-closed` do not bubble** — listen on the sheet itself; the `glk-close` of a popover inside no longer reaches a sheet's listener. A popover inside takes Escape first (marked handled), so the sheet stays open until the next Escape. **Since 1.36.0 the same holds in a `modeless` sheet**, wherever the focus is — in the popover, on its trigger, on another field: a popover or menu open in it closes first. In 1.35.0 the modeless sheet closed first and left the popover open in the top layer.

**The head since 1.36.0:** `slot="subtitle"` stands below the title — a badge there leaves the title its width, where one in `trailing` squeezed it in a narrow sheet. GlassKit 1.36.0's `--gl-sheet-close-size` (32px), `--gl-sheet-close-icon-size` (16px) and `--gl-sheet-close-icon-stroke` (2) size the close button and its glyph, the part `close-icon` reaches the glyph, and the head of a sheet without title, places and close button takes no room (it kept 8px in 1.35.0). `--gl-sheet-side-inset-block-start` and `-block-end` set a side sheet's top and bottom on their own, below a fixed bar.

```html
<glk-sheet title="Version from 09:41" dismissible close-label="Close">
  <span slot="eyebrow">Restore</span>
  <span slot="leading" class="chip">…</span>
  <glk-badge slot="trailing">1× in your app</glk-badge>
  <p>Restoring replaces the current version.</p>
</glk-sheet>

<!-- A side panel beside a list that stays usable -->
<glk-sheet title="Edit entry" placement="end" modeless dismissible>…</glk-sheet>

<!-- Since 1.36.0: a badge below the title, a plain 44px close button -->
<glk-sheet title="Picture gallery" dismissible style="--gl-sheet-close-size: 44px; --gl-sheet-close-icon-size: 20px; --gl-sheet-close-icon-stroke: 1.8">
  <span slot="leading" class="chip">…</span>
  <glk-badge slot="subtitle" variant="success">1× in your app</glk-badge>
  …
</glk-sheet>
```

**Do not** keep a hidden `title` only for the dialog's name (use `label`), draw a head of your own in the body, put an own close button into `trailing` for its size, or move the sheet to the side with adopted stylesheets.

**Where the focus starts (since 1.39.0).** `showModal()` focuses the first thing a sheet holds; when that is a text field a phone brings up its keyboard over a sheet opened to be read. `initial-focus="panel"` starts a modal sheet at its panel, as a modeless one does; an element with `autofocus` still wins. The sheet slides in whatever takes the focus: GlassKit 1.39.0's overlay clips without scrolling and the sheet focuses with `preventScroll` — a focus while it slid in used to scroll the overlay, so the panel stood at its place at once or swung past it. **Do not** put an empty element first into a sheet to catch the focus.

**In a pane (since 1.42.0, needs GlassKit 1.42.0).** A side sheet keeps its head and its actions in view, and its body scrolls between them — in the window too. Before, the whole panel scrolled: with long content the actions were out of sight until its end, and there the head was gone. `contained` keeps a modeless sheet inside one pane of a layout: GlassKit's `.glass-sheet-overlay--contained` places the overlay against the nearest positioned element around the sheet, so give the pane `position: relative`. `--gl-sheet-side-inset` measures from that box, a sheet from below rises no higher than 88 % of it, and the panes beside it and the page's header stay in view and usable. Without `modeless` it changes nothing: a modal sheet lies in the top layer, which no element holds. In Firefox the first focus of a modeless sheet scrolled the page, or the pane, to the panel still waiting outside to slide in; the sheet puts them back where they were. **Do not** set `position: absolute` on `::part(overlay)`, or keep the actions in view through `::part(sheet)` or `::part(body)` rules.

**Long forms (since 1.44.4, GlassKit 1.44.4).** The body of a sheet and of a modal is `position: relative`, so what is absolutely positioned in it stays in it: the visually hidden status texts of `<glk-input>`, `<glk-code>`, `<glk-segmented>`, `<glk-checkbox>`, `<glk-chip-field>` and `<glk-calendar>`, a field's name with `label-hidden`, and the inputs over the boxes of checkbox, radio and toggle. Before, far down a long form they gave the panel a scroll range of its own, and past the body's end the title scrolled out of view. Those status texts also sit at the start corner of what holds them now, so they cannot stretch a scroll range anywhere. The workaround `glk-sheet::part(body), glk-modal::part(body) { position: relative; }` can go. A scrolling pane of your own around such a form wants `position: relative` too.

```html
<section class="pane" style="position: relative">
  <glk-list aria-label="Entries">…</glk-list>
  <glk-sheet id="edit" title="Edit entry" placement="end" modeless contained dismissible>
    <glk-input label="Title" value="Summer party"></glk-input>
    <glk-textarea label="Notes" rows="4"></glk-textarea>
    <glk-button slot="actions" size="sm auto">Cancel</glk-button>
    <glk-button slot="actions" size="sm auto" variant="primary">Save</glk-button>
  </glk-sheet>
</section>
```


**From below too (since 1.43.0, GlassKit 1.43.0):** the head and the actions of a sheet from below stay in view and its body scrolls, also with `contained`.

---

### 3.28 `<glk-empty>`

Empty state for lists and result pages (since 1.15.0): icon plate, title, short muted text and room for one action. An empty `title` or `text` hides its element instead of leaving an empty paragraph.

```html
<glk-empty title="No bookings yet" text="Pick a day and a dog — the team is looking forward to it.">
  <svg viewBox="0 0 24 24">…</svg>
  <glk-button slot="action" variant="primary" size="sm">Book</glk-button>
</glk-empty>
```

| Attribute | Type | Description |
|---|---|---|
| `title` | String | Heading; hidden when empty |
| `text` | String | Muted text; hidden when empty |

Slots: default (an `<svg>` icon, 24 px stroked; a plain circle while none is given), `action`. Parts: `empty`, `icon`, `title`, `text`, `action`.

The circle shows whenever no element and no text but white space is slotted as the icon (since 1.44.1; the line break before an action used to leave the plate empty), so markup may break its lines freely. Without an action the element keeps no room for one (since 1.44.1, needs GlassKit 1.44.1).

### 3.29 `<glk-date-strip>`

A row of day chips that scrolls sideways (since 1.16.0) — a booking horizon, the days around today. Chips are buttons in a `role="group"`, the chosen one `aria-pressed="true"`, each named with its full date from `Intl` for the `locale`. One tab stop: arrow keys move between chips, Home/End jump to the ends, Enter or Space picks. The chosen chip is centred in the strip after the first layout and on every value change; only the strip scrolls, never the page. A value change re-sets state; `start`, `days`, `today`, `marks` and `locale` rebuild the chips.

```html
<glk-date-strip start="2026-09-22" days="29" value="2026-10-11" label="Pick a day"
  marks='{"2026-09-22":"success","2026-09-25":{"tone":"error","disabled":true}}'></glk-date-strip>
```

| Attribute | Type | Description |
|---|---|---|
| `start` | String | First day `YYYY-MM-DD`; today when missing |
| `days` | Number | Number of chips (default 7) |
| `value` | String | Chosen day `YYYY-MM-DD` |
| `today` | String | The underlined day; the browser's day when missing |
| `marks` | JSON | `{ date: tone \| { tone, disabled } }` — tone `primary` / `success` / `warning` / `error`; `disabled` makes the chip unpickable |
| `locale` | String | BCP 47 tag for the names; without it the page language — the `lang` of the nearest ancestor, usually `<html lang>`, also across shadow roots — else the browser language (page language since 1.19.2) |
| `label` | String | `aria-label` of the group |

Event: `glk-change { value }` — only on a change made by the user. Properties: `value`, `marks` (object or JSON text), `locale`, `label`. Part: `strip`.

---

### 3.30 `<glk-calendar>`

One month with a day to pick (since 1.16.0). The days are buttons in a `role="group"`, the chosen one `aria-pressed="true"`, each named with its full date; month title, weekday names and the first day of the week come from `Intl` for the `locale` (`week-start` overrides; Monday where a browser has no week info). One tab stop: arrows move by a day or a week, Home/End to the ends of the week, PageUp/PageDown by a month — past the month's edge the calendar shows that month and emits `glk-month`. Arrows only move focus; Enter or Space picks. Days outside `min`/`max` carry `aria-disabled="true"`: in the arrow path, announced, never picked. A value set to another month flips the calendar there. Form-associated (`GlkFormElement`): a surrounding `<form>` receives `name=value`, reset restores the initial value.

```html
<glk-calendar name="day" value="2026-09-22" min="2026-09-22" label="Pick a day"
  marks='{"2026-09-24":["error"],"2026-09-27":["success","warning"]}'></glk-calendar>
```

| Attribute | Type | Description |
|---|---|---|
| `month` | String | Shown month `YYYY-MM`; without it the month of the value, else of today; reflected when the user navigates |
| `value` | String | Chosen day `YYYY-MM-DD` |
| `today` | String | The day with the warm border; the browser's day when missing |
| `min`, `max` | String | Days outside cannot be picked |
| `marks` | JSON | `{ date: tone \| [tone, …] }` — up to three tones per day |
| `locale` | String | BCP 47 tag for names and week start; without it the page language — the `lang` of the nearest ancestor, usually `<html lang>`, also across shadow roots — else the browser language (page language since 1.19.2) |
| `week-start` | Number | 0 = Sunday … 6 = Saturday; from the locale when missing |
| `label` | String | `aria-label` of the day group |
| `prev-label`, `next-label` | String | Names of the nav buttons ("Previous month" / "Next month") |
| `name` | String | Form field name |
| `disabled` | Boolean | Arrows and days (since 1.22.3); a `<fieldset disabled>` around it disables it too |

Events: `glk-change { value }` on a pick by the user; `glk-month { month }` when the user moves to another month. Properties: `month`, `value`, `marks`, `locale`, `label`, `disabled`. Parts: `calendar`, `head`, `title`, `grid`.


**A span of days (since 1.43.0).** `range`: first click (Enter, Space) one end, second the other, in either order; the pointer previews; Shift+arrow extends; Escape lets go of a first end. `value` = `"2026-11-01/2026-11-30"`, properties `from`, `to`; `glk-change { value, from, to, preset? }`. `presets="today,last-7,this-month,last-month"` (also `yesterday`, `last-30`, `last-90`, `this-week`, `last-week`, `this-year`, `last-year`), `preset-labels` (JSON by key); `slot="presets"` for chips of the page's own; part `presets`.

```html
<glk-calendar range presets="today,last-7,this-month,last-month" value="2026-11-08/2026-11-20"></glk-calendar>
```

---

### 3.31 `<glk-image-picker>`

One image with a preview, resized on the client before it goes anywhere (since 1.16.0). Choose opens the file dialog from a real button; the file is decoded with `createImageBitmap` (`imageOrientation: 'from-image'`, so a phone photo comes out upright), drawn onto a canvas no larger than `max` and handed out as a data URL in `glk-change`. The `src` property holds it and is not reflected, so a data URL of megabytes never lands in the DOM. A file the browser cannot decode — Chrome and HEIC, a corrupt file — emits `glk-error`. Not form-associated: listen to `glk-change` and upload, or copy the data URL into a hidden field.

```html
<glk-image-picker id="photo" round max="512" label="Profile photo" hint="JPG or PNG"></glk-image-picker>
<script>photo.addEventListener('glk-change', e => upload(e.detail.dataUrl));</script>
```

| Attribute | Type | Description |
|---|---|---|
| `src` | String | Starting image: URL or data URL |
| `label` | String | Visible label; names the group |
| `hint` | String | Small muted line; none by default |
| `round` | Boolean | Circular preview, for avatars |
| `max` | Number | Longest edge in px after resizing (default 1024) |
| `type`, `quality` | String, Number | Output MIME (default `image/jpeg`; `image/webp` where the browser encodes it, PNG otherwise), quality 0–1 (default 0.82) |
| `accept` | String | File dialog filter (default `image/*`) |
| `choose-label`, `change-label`, `remove-label` | String | Button texts ("Choose", "Change", "Remove") |

Events: `glk-change { dataUrl, width, height, size }` after a pick, on remove with an empty `dataUrl` and zeros; `glk-error { message, name }` when the file cannot be decoded. Property: `src` (not reflected). Parts: `picker`, `preview`, `meta`, `label`, `hint`, `actions`.


**Drops and the kind of a file (since 1.43.0).** A dropped file is taken as one chosen in the dialog; `accept` is checked for every file before decoding: another kind ends in `glk-error { message, name, reason: "type" }`, an undecodable one in `reason: "decode"`. For files that are no pictures use `<glk-file-picker>` (3.39).

---

### 3.32 `<glk-tooltip>`

A short name or hint for a control on hover and focus (since 1.32.0) — GlassKit's `.glass-tooltip`: an icon-only button, a row action, a cut label. The control is the element in `slot="trigger"`, or the one `for` names by its id in the same document or shadow root, so a tooltip can serve a control rendered elsewhere. The text is the tooltip's own content.

```html
<!-- A hint that describes the control -->
<glk-tooltip>
  <glk-button slot="trigger" variant="secondary" size="sm auto">Publish</glk-button>
  Publishes the page to your domain
</glk-tooltip>

<!-- The only name of an icon-only control -->
<glk-tooltip as-label placement="bottom">
  <glk-pill slot="trigger"><svg viewBox="0 0 24 24"><!-- Icon --></svg></glk-pill>
  Archive
</glk-tooltip>

<!-- A control rendered elsewhere -->
<button id="save" class="glass-btn glass-btn--primary glass-btn--auto">Save</button>
<glk-tooltip for="save">Ctrl+S</glk-tooltip>
```

| Attribute | Type | Default | Description |
|---|---|---|---|
| `for` | String | — | The id of the control, instead of `slot="trigger"`; property `htmlFor` |
| `placement` | String | `top` | `top`, `bottom`, `start`, `end` — `start` and `end` are the sides, following the writing direction; flipped and shifted where the viewport leaves no room |
| `show-delay` | Number | `400` | Milliseconds of hover before it shows |
| `as-label` | Boolean | `false` | The text names the control (`aria-label`) instead of describing it (`aria-description`) — for an icon-only control |

Slots: default (the text), `trigger`. Part: `tooltip`. Methods: `show()`, `hide()`.

- **When it shows:** on hover after `show-delay`, at once on keyboard focus, and on touch while a finger rests on the control — a long press of 500ms; a tap never shows it and is never held up, and it stays 1.5s after the finger lifts. It hides when the pointer leaves the control and the tooltip — the pointer may move onto it (WCAG 1.4.13) — on blur, on a press, and on <kbd>Escape</kbd>, which leaves the focus where it is and a dialog around open.
- **Where the text goes:** onto the element that takes the focus — inside `<glk-button>`, `<glk-pill>` and `<glk-tab-item>` their native button, inside `<glk-chip-field>` its text field — as `aria-description`, or as `aria-label` with `as-label`. A value the control had before comes back when the tooltip goes.
- **A name that stays (since 1.44.1):** with `as-label` on `<glk-button>`, `<glk-input>`, `<glk-textarea>`, `<glk-select>`, `<glk-toggle>`, `<glk-checkbox>`, `<glk-radio>` and `<glk-chip-field>` the tooltip's text goes before an `aria-label` of the element and stays while the element names its control again; the element's own name comes back when the tooltip goes. Until 1.44.0 it was gone a frame later, and icon-only buttons had no name. **Do not** repeat the tooltip's text in an `aria-label` of the element any more.
- In the top layer (`popover="hint"` where the browser knows it), `--gl-tooltip-offset` (8px) from the control. The host is `display: contents`, so it takes no room in a flex or grid row.
- Text only — a link or a button in a tooltip cannot be reached; take `<glk-popover>`. Never the `title` attribute instead: it shows neither on keyboard focus nor on touch.

---

### 3.33 `<glk-menu>` + `<glk-menu-item>`, `<glk-menu-separator>`, `<glk-menu-group>`

A menu button (since 1.32.0) — GlassKit's `.glass-menu`: the overflow menu of a header, the actions of a table row. The button is the element in `slot="trigger"`; the items are `<glk-menu-item>` children, parted by `<glk-menu-separator>` and gathered in `<glk-menu-group label>`. For content — a form, a list of links — take `<glk-popover>`.

```html
<glk-menu id="more" placement="end">
  <glk-pill slot="trigger" label="More">
    <svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>
  </glk-pill>
  <glk-menu-item value="duplicate"><svg slot="icon" viewBox="0 0 24 24"><!-- Icon --></svg>Duplicate<span slot="trailing">⌘D</span></glk-menu-item>
  <glk-menu-item value="archived" type="checkbox" checked>Show archived</glk-menu-item>
  <glk-menu-separator></glk-menu-separator>
  <glk-menu-group label="Sort by">
    <glk-menu-item value="date" type="radio" checked>Date</glk-menu-item>
    <glk-menu-item value="name" type="radio">Name</glk-menu-item>
  </glk-menu-group>
  <glk-menu-separator></glk-menu-separator>
  <glk-menu-item value="delete" variant="danger">Delete</glk-menu-item>
</glk-menu>

<script>
  more.addEventListener('glk-select', e => run(e.detail.value, e.detail.checked));
</script>
```

**`<glk-menu>`**

| Attribute | Type | Default | Description |
|---|---|---|---|
| `open` | Boolean | `false` | Shown (reflected property) |
| `placement` | String | `bottom` | `bottom`: below the button, aligned at its start; `top`: above it; `end`: below, aligned at its end; `start`: as `bottom`. Flipped and shifted where the viewport leaves no room |
| `columns` | Number | `1` | `2` or more lays the items out in that many columns, GlassKit's `.glass-menu--columns`; also a property (since 1.42.0) — see below |

Slots: `trigger`, default (items). Events: `glk-select` `{ item, value, checked }` — cancelable, before anything happens; `glk-open`, `glk-close`, `glk-closed` once it has faded out (since 1.52.0). Methods: `show()`, `close({ focus })` — `focus: true` gives the focus back to the button —, `toggle()` and `showAt(where, { label, first })` (since 1.52.0, below). Property: `source`, the element it was opened at. Part: `menu`.

**`<glk-menu-item>`**

| Attribute | Type | Description |
|---|---|---|
| `value` | String | Handed out in `glk-select`; unset, the label |
| `type` | String | `checkbox` or `radio`: checkable, with the check mark |
| `checked` | Boolean | Checked (checkable items) |
| `disabled` | Boolean | Announced as unavailable and reachable with the arrow keys, but cannot be chosen |
| `variant` | String | `danger`: the error colour, for something destructive |
| `tile` | Boolean | The icon on a tinted tile, in `--gl-menu-item-tone`; also a property (since 1.42.0) — see below |

Slots: default (label), `icon`, `trailing` — a hint such as a shortcut. Parts: `item`, `icon` (the icon's box, since 1.42.0). `<glk-menu-separator>` is a line between groups (`role="separator"`); `<glk-menu-group label="…">` is a `role="group"` named by `label`, which also shows above its items — radio items check one of their own group. In a menu with `columns` the group lays its items out in the columns, its label and the separators across them (since 1.42.0).

- **One tab stop, the WAI-ARIA menu button:** on the button Enter, Space and Down open the menu at its first item, Up at its last; in the menu Down and Up move and wrap, Home and End go to the ends, typing jumps to the next item that starts with the typed letters, Enter and Space choose, <kbd>Escape</kbd> closes and gives the focus back to the button, Tab closes and moves on. A hovering pointer moves the focus; a click outside closes. Since 1.36.0 Escape also closes an open menu while the focus is elsewhere — Safari leaves it off a clicked button — and marks the key handled, so a modeless sheet around stays open. Since 1.42.0 the arrow keys follow the layout of a menu with `columns`: Down and Up within a column and on into the next or the previous one at its end, Left and Right across a row, where they stop at its edge; Home, End and typing keep the order of the items.
- **Choosing:** a plain item closes the menu and gives the focus back to the button; a checkbox item toggles and a radio item is checked — the others of its group unchecked — and both leave the menu open. `glk-select` comes first; cancelled, nothing changes. Where a listener of `glk-select` or `glk-close` puts the focus, it stays (since 1.45.1): in the field the menu lies in, in an input to rename with, in a sheet or a dialog, which give it back to the button when they close. The button has the focus before these events go out; until 1.45.0 the menu gave it back after them and took it away again.
- The button gets `aria-haspopup="menu"` and `aria-expanded` (`<glk-button>` and `<glk-pill>` hand them to their native button); the panel, `role="menu"`, is named by the button. Roles and states sit on the items themselves (`ElementInternals`): `menuitem`, `menuitemcheckbox`, `menuitemradio`, `aria-checked`, `aria-disabled`.
- A menu with checkable items keeps the check mark's room on every item, so the labels line up. In the top layer, so a table's wrap or a card's `overflow: hidden` does not cut it off.

**At a point, a context menu (since 1.52.0, needs GlassKit 1.52.0).** `menu.showAt(where)` opens it elsewhere than at its button; such a menu needs no `slot="trigger"`. `where` is an event with a place, an `{ x, y }` of the window, or an element. It grows from there, stays in the window, goes along when the page scrolls, and gives the focus back to what had it. `label` names it ("Actions" in the page's language otherwise), `first: true` puts the focus on its first item, as an event of the keyboard does by itself. `menu.source` is the element it was opened at, until `glk-close` is over. For the rows of a list there is nothing to write: `menu="<id>"` (3.24).

```js
canvas.addEventListener('contextmenu', (event) => { event.preventDefault(); menu.showAt(event); });
menu.addEventListener('glk-select', ({ detail }) => run(detail.value, menu.source));
```

**Do not** place `::part(menu)` or a wrapper at the pointer by hand, and do not wait with a timer until a menu has left: `glk-closed` says so. The click with which a finger lets go after a long press chooses nothing in a menu that has just opened under it.

**Columns and tiles (since 1.42.0, needs GlassKit 1.42.0)** — a palette of several groups, such as the field types of a form builder, that scrolled in one narrow column although a wide screen had room for all of it. `columns="2"` lays the items out in two columns and lets the panel grow to `--gl-menu-max-width`, 640px. The items of each `<glk-menu-group>` flow into the columns, the group's label and the separators span them, and a window up to 480px wide gets one column again. `tile` on an item puts its icon on a tinted tile of `--gl-menu-icon-tile-size` (26px), the icon in the item's `--gl-menu-item-tone` on a tint of it — set on the item or around it, on a group — so the kinds tell apart at a glance. In dark mode the icon takes GlassKit's `--gl-tone-lift`, half white: a mid-tone such as `#7c3aed` read 1.2:1 on its tint, now 3.2:1. `--gl-menu-icon-size` (18px) sizes the icon, and the part `icon` reaches its box. **Do not** make the menu a grid through `::part(menu)` — the groups' labels and the arrow keys do not follow — or draw tiles of your own around the icons in `slot="icon"`.

```html
<glk-menu id="add-field" columns="2">
  <glk-button slot="trigger" variant="secondary" size="sm auto">Add field</glk-button>
  <glk-menu-group label="Basic" style="--gl-menu-item-tone: #2f7cf6">
    <glk-menu-item value="text" tile><svg slot="icon" viewBox="0 0 24 24">…</svg>Text</glk-menu-item>
    <glk-menu-item value="long-text" tile><svg slot="icon" viewBox="0 0 24 24">…</svg>Long text</glk-menu-item>
    <glk-menu-item value="number" tile style="--gl-menu-item-tone: #14b8a6"><svg slot="icon" viewBox="0 0 24 24">…</svg>Number</glk-menu-item>
  </glk-menu-group>
  <glk-menu-separator></glk-menu-separator>
  <glk-menu-group label="Choice" style="--gl-menu-item-tone: #7c3aed">
    <glk-menu-item value="choice" tile><svg slot="icon" viewBox="0 0 24 24">…</svg>Choice</glk-menu-item>
    <glk-menu-item value="checkboxes" tile><svg slot="icon" viewBox="0 0 24 24">…</svg>Checkboxes</glk-menu-item>
  </glk-menu-group>
</glk-menu>
```

---

### 3.34 `<glk-tree>` + `<glk-tree-item>`

A tree with levels that open and close (since 1.32.0) — GlassKit's `.glass-tree`: the structure of an app, menus with submenus. The levels are nested `<glk-tree-item>` elements.

```html
<glk-tree id="structure" label="App structure">
  <glk-tree-item label="Main menu" value="main" expanded>
    <svg slot="icon" viewBox="0 0 24 24"><!-- Icon --></svg>
    <glk-badge slot="trailing">2</glk-badge>
    <glk-tree-item label="Services" value="services" selected></glk-tree-item>
    <glk-tree-item label="Pricing" value="pricing" has-children></glk-tree-item>
  </glk-tree-item>
  <glk-tree-item label="Footer" value="footer"></glk-tree-item>
</glk-tree>

<script>
  // Children that load when their item opens — once; e.detail.retry after a load-error
  structure.addEventListener('glk-tree-load', async e => {
    const { item } = e.detail;
    try {
      const children = await fetchChildren(item.value);
      if (children.length === 0) { item.removeAttribute('has-children'); return; }   // nothing there: a leaf
      item.append(...children.map(c => Object.assign(document.createElement('glk-tree-item'), { label: c.name, value: c.id })));
    } catch {
      item.loadError = 'Could not load the submenu.';
    }
  });
</script>
```

**`<glk-tree>`**

| Attribute | Type | Description |
|---|---|---|
| `label` | String | Names the tree |
| `selection` | String | `single` (default) or `none` |
| `sortable` | Boolean | Items move within their level, into another item and out of it (3.37) |
| `group` | String | Trees with the same group exchange items, and breadcrumbs of the group take them |

Properties: `value` (the selected item's), `items` (the top level), `messages` (the sorting announcements, 3.37). Method: `focus()`. Events: `glk-tree-toggle` `{ item, expanded }` and `glk-tree-select` `{ item, value }`, both cancelable and before anything changes; `glk-tree-load` `{ item, retry }`, cancelable; the `glk-sort-*` events of a sortable tree. Part: `tree`.

**`<glk-tree-item>`**

| Attribute | Type | Description |
|---|---|---|
| `label` | String | The item's text and its whole name — its children's text stays out |
| `value` | String | Handed out in `glk-tree-select`; unset, the label |
| `expanded` | Boolean | Open |
| `selected` | Boolean | Chosen |
| `disabled` | Boolean | Dimmed, announced as unavailable |
| `has-children` | Boolean | Children still to come: the twisty and `aria-expanded="false"` before any of them exists, and opening the item loads them (`glk-tree-load`) |
| `load-error` | String | The children could not load: the item closes and shows a "!" in the error colour, the message becomes its description, and the tree announces "Label: message" — an empty value reads "Could not load." Opening the item again retries |
| `container` | Boolean | In a sortable tree: takes dropped items inside it without children of its own |
| `no-drag` | Boolean | In a sortable tree: stays where it is |

Properties: the attributes (`loadError` for `load-error`), `items` (the child items), `hasChildren`, `loading` (read-only: children asked for and not there yet). Method: `highlight()`. Slots: default (child items), `icon`, `trailing` (a badge, a status, an action — a click there selects nothing), `handle` (where a pointer starts a drag in a sortable tree). Parts: `item`, `row`, `twisty`, `label`, `group`; `icon` and `handle` (since 1.34.0). The icon field is GlassKit's `--gl-tree-icon-size` square (18px, since 1.34.0) — set `28px` for a tinted chip as list rows show; before, a chip was squeezed to 18px wide.

- **The WAI-ARIA tree view:** one tab stop (the selected item, else the first); Down and Up to the next and previous visible item, Right opens an item or moves to its first child, Left closes it or moves to its parent (mirrored right to left), Home and End to the first and last visible item, Enter and Space select — selection does not follow the focus — `*` opens every sibling, a typed letter moves to the next item that starts with it. A click on a row selects it, a click on its twisty opens or closes it.
- **Events come first:** cancel `glk-tree-toggle` or `glk-tree-select` and nothing changes — a page that renders from state sets `expanded` and `selected` itself.
- **Children that load:** `has-children` says that children are still to come. Opening such an item emits `glk-tree-load` `{ item, retry }`, and the item loads — `loading`, `aria-busy`, a spinner in the twisty — until child items arrive or `has-children` is removed. Children appended inside the handler count as loaded at once; cancelled, the load shows no loading state. It loads once: closed and opened again, the item keeps its children; setting `has-children` again allows a reload.
- **When loading fails,** set `load-error` (or `loadError`) on the item: it closes, shows `.glass-tree__row.is-error`, takes the message as its description, and the tree announces "Label: message". Opening the item again retries, with `retry: true` in the event.
- **Single items change in place:** the page appends, removes, moves and renames items with the DOM's own methods, without rendering the tree again — expanded levels, the selection and the scroll position stay, and a moved item is the same element. While the focus is in the tree it stays with the item: on a moved one; for a removed one it goes to the item that took its place, else the one before, else the open item around it; in a level that closed, to the open item around it. A keyboard drop keeps the focus on the dropped item.
- **`highlight()`** flashes an item's row for 1.2s, for an item that changed elsewhere — on another device, by an undo — in GlassKit's `--gl-flash-color` (unset: the primary at 30 %); none under `prefers-reduced-motion`.
- Keys pressed in a control inside an item (in the `trailing` slot) are that control's.
- Roles and states sit on the items themselves (`ElementInternals`), set by the tree: `treeitem`, `aria-level`, `aria-setsize`, `aria-posinset` — the browser cannot count them through the slots — `aria-expanded`, `aria-selected`, `aria-disabled`, `aria-busy`.
- No surface of its own: put it in a `<glk-card>` or a sidebar.

---

### 3.35 `<glk-breadcrumbs>` + `<glk-breadcrumb>`

The path through nested levels (since 1.32.0) — GlassKit's `.glass-breadcrumbs`: My app › Main menu › Services › Online booking. The levels are `<glk-breadcrumb>` children; the element draws them as `<nav aria-label><ol><li>`, each crumb a link (`href`) or a button, the current one — `current`, else the last — plain text with `aria-current="page"`. The separators are CSS, hidden from assistive technology and mirrored right to left.

```html
<glk-breadcrumbs id="path">
  <glk-breadcrumb href="/app">My app</glk-breadcrumb>
  <glk-breadcrumb href="/app/menu">Main menu</glk-breadcrumb>
  <glk-breadcrumb href="/app/menu/services">Services</glk-breadcrumb>
  <glk-breadcrumb current>Online booking</glk-breadcrumb>
</glk-breadcrumbs>

<script>
  // A single-page app routes by itself; without a listener the links just work
  path.addEventListener('glk-navigate', e => { e.preventDefault(); router.go(e.detail.href); });
</script>
```

**`<glk-breadcrumbs>`**

| Attribute | Type | Default | Description |
|---|---|---|---|
| `label` | String | `Breadcrumb` | Names the navigation |
| `collapse` | String | `auto` | `auto` folds the middle levels where the path does not fit; `never` keeps them all |
| `drop-target` | Boolean | `false` | The crumbs take items dragged from a sortable list or tree (3.37) |
| `group` | String | — | The group of the sortable list or tree whose items the crumbs take; implies `drop-target` |
| `more-label` | String | "2 more levels" | The name of the "…" crumb, with `{count}` for the number of folded levels |
| `more-label-one` | String | "1 more level" | The same for a single folded level, e.g. `more-label-one="1 weitere Ebene" more-label="{count} weitere Ebenen"`; unset, `more-label` serves both |

Event: `glk-navigate` `{ item, value, href, index }` — cancelable; cancelled on a link, it stops the browser's navigation. Methods (since 1.34.0): `dropTargetAt(x, y)`, `markDrop(target, { refused })` — below. Parts: `nav`, `list`, `crumb`, `current`, `overflow`.

**`<glk-breadcrumb>`** — one level: its text, `href` (a link) or `value` (a button; unset, the text), `current` for the level shown. It renders nothing of its own.

- **Drawn anew (since 1.45.2):** a page may put a new path in by `innerHTML`, `insertAdjacentHTML` or the clone of a template; until 1.45.1 its crumbs came up empty and without links, and `refresh()` on the element was needed.
- **Folding:** where the path does not fit, the middle levels fold into one "…" crumb — a `<glk-menu>` that lists them, named like "2 more levels"; the first crumb and the last two stay. Measured on the element, so it folds and unfolds with its own width. A long label is cut with an ellipsis (`--gl-breadcrumbs-crumb-width`, 200px) and shows in full in a tooltip.
- **Drop targets:** with `drop-target`, or the `group` of a sortable list or tree, a crumb takes a dragged item into its level and lights up while the item is over it; hovering the "…" during a drag opens its menu. The move itself is the page's: `glk-sort` on the list or tree, with `to.container` the `<glk-breadcrumb>` and `to.index` `null`. The current crumb stands for the level a list shows, so it takes no drop from a list (a tree's item may land on it). At the top of a list the keyboard's Left goes to the crumb of the level above. `drop-target` and `group` may change at run time. Without a `group`, `drop-target` crumbs take items from the sortable lists and trees that have no group either.
- **A sorter of the page's own (since 1.34.0)** — tiles of its own, a board — uses the crumbs as drop targets too: `crumbs.dropTargetAt(x, y)` returns `{ item, index, current }` for the crumb at a point of the viewport (`item` is its `<glk-breadcrumb>`; a folded level counts while the "…" menu is open), `{ overflow: true }` over "…", or `null`; `crumbs.markDrop(target, { refused })` lights it up or shows a refusal while the drag is over it, opens the "…" menu after 600ms however often it is called, and `markDrop(null)` clears. The crumbs need `drop-target` or a `group`; the move is the page's. **Do not** call the internal `_dropTargetAt()`, `_markDrop()` or `_hoverOverflow()`.
- **Folded levels take drops (since 1.34.0):** the levels in the open "…" menu light up and take the item. Before, they were looked up in the document, which never returns what lies in a shadow root, and a drop there did nothing.

---

### 3.36 `<glk-table>`

A native `<table>` in its light DOM, kept a table — its semantics, copy and paste, find in page, markup rendered on the server — with what a list of invoices or users needs around it (since 1.32.0): sorting, a sticky header, row actions, an empty state and cards on narrow screens. GlassKit's `.glass-table` and its 1.32.0 classes; **the page needs `glasskit.css`**, because the table stays in the page.

```html
<glk-table id="invoices" sort="date" direction="descending" sticky-header list-below="640px">
  <table>
    <thead>
      <tr>
        <th data-sort="date">Date</th>
        <th data-sort="customer">Customer</th>
        <th class="glass-table__num">Amount</th>
        <th class="glass-table__actions" aria-label="Actions"></th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>2026-10-27</td>
        <td>Jungherz GmbH</td>
        <td class="glass-table__num">1,240.00</td>
        <td class="glass-table__actions">
          <glk-menu placement="end">
            <glk-button slot="trigger" variant="tertiary" size="sm auto">Actions</glk-button>
            <glk-menu-item value="send">Send again</glk-menu-item>
            <glk-menu-item value="cancel" variant="danger">Cancel invoice</glk-menu-item>
          </glk-menu>
        </td>
      </tr>
    </tbody>
  </table>
  <glk-empty slot="empty" title="No invoices" text="No invoice matches the filter."></glk-empty>
</glk-table>

<script>
  // The element shows the state; the page sorts — often on the server — and renders the rows
  invoices.addEventListener('glk-table-sort', e => loadRows(e.detail.key, e.detail.direction));
</script>
```

| Attribute | Type | Description |
|---|---|---|
| `sort` | String | The `data-sort` key of the sorted column |
| `direction` | String | `ascending` (default) or `descending` |
| `sticky-header` | Boolean | The wrap scrolls both ways, at most `--gl-table-max-height` (60vh) high, and the header cells stick to its top |
| `list-below` | String | A width such as `640px`: narrower than that — measured on the element, not the viewport — each row becomes a card |
| `sticky-first` | Boolean | The first column, the one that names the rows, stays at the inline start while the table scrolls sideways (since 1.42.0) — see below |
| `selectable` | Boolean | A checkbox before each row of the body and one in the header for all of them (since 1.42.0) — see below |
| `select-label` | String | The name of a row's box, `{row}` where the text of the row's first cell goes; "Select {row}" by default (since 1.42.0) |
| `select-all-label` | String | The name of the header's box; "Select all rows" by default (since 1.42.0) |
| `current` | String | The `data-key` of the row whose detail stands beside the table: the tint of a chosen row and `aria-current="true"` (since 1.47.0) — see below |

Properties: `sort`, `direction`, `stickyHeader`, `listBelow`; since 1.42.0 `stickyFirst`, `selectable` and `selected` — the keys of the chosen rows, strings, those of the rows shown first; since 1.47.0 `current`. Slots: default (the `<table>`), `empty`. Events: `glk-table-sort` `{ key, direction }` — cancelable; not cancelled, the element sets `sort` and `direction`; `glk-table-select` `{ keys, via }` after each change of the chosen rows by the user, `via` `"row"`, `"range"` or `"all"` (since 1.42.0). Parts: `wrap`, `empty`.

- **Sorting:** a header cell with `data-sort="<key>"` gets a button inside it and `aria-sort` on itself (`ascending`, `descending`, `none`); a click, Enter or Space cycles the direction, ascending first.
- **Sticky header:** set `--gl-table-max-height` to what the page leaves, e.g. `calc(100dvh - 160px)` below a header bar. The wrap's edges shade where more columns wait. Off while the rows are cards.
- **Row actions:** cells with `class="glass-table__actions"` stay at the row's end while the table scrolls sideways — a `<glk-menu>`, or icon buttons named with `<glk-tooltip as-label>`. The menu opens in the top layer, uncut by the wrap.
- **Empty:** while the body has no rows, the `slot="empty"` content shows below the header.
- **Cards:** the element copies each header's text into its cells as `data-label`, which GlassKit shows before the value, and keeps the table's roles explicit, so assistive technology still meets a table. The actions go to the card's top end.
- The element adds to the table, never replaces it: rows rendered by the page or a framework are picked up as they change. Keyboard: sort buttons and row actions are in the Tab order; there is no grid navigation.
- **A fixed first column (since 1.42.0, needs GlassKit 1.42.0):** `sticky-first` keeps the column that names the rows at the inline start while the table scrolls sideways — GlassKit's `.glass-table--sticky-first`. Once the table scrolls, its cells lie on a ground of their own — `--gl-table-sticky-bg`, else the header's, else the theme's middle background, solid — so the columns passing under them do not show through, with a shade at their end edge, and the frame draws no shade at its start. With `sticky-header` the corner lies above both, and the checkbox column of `selectable` stays with the first one. As cards it changes nothing.
- **Rows to choose (since 1.42.0, needs GlassKit 1.42.0):** `selectable` inserts a first cell into every row of the table — in the header a `<th scope="col">` with the box for all rows, in each body row a `<td>` with a box, in the foot an empty `<td>` — each with the class `glass-table__select` and the attribute `data-glk-select`; without `selectable` they go again. A script that reads cells by their index (`row.cells[0]`) meets that cell first: skip `[data-glk-select]`. A row is known by its `data-key`, else by its place in the body — **give rows that are sorted, filtered or paged a `data-key`**, or a choice passes to whatever row takes the place. A click toggles a row, Shift+click the range from the last row clicked, Space on a focused box as on any checkbox, and each change by the user emits `glk-table-select`. The header's box acts on the body rows there are — all of them, or none when all are chosen —, is mixed while only some are and disabled while the body has none. `selected` holds the keys — also of rows not shown, on another page of results or back after the rows were rendered again — and the page sets it too, without an event. A chosen row has the class `is-selected`, on `--gl-table-selected-bg`; the box is what assistive technology reads, named after the row's first cell, "Select Spring opening". As cards the box stands at the card's start. **Do not** build a checkbox column of your own.
- **The row of an open detail (since 1.47.0):** `current="spring"` marks the row with that `data-key` (or place in the body, `"0"` the first, where rows have none), as `selected` does on a `<glk-list-item>`: GlassKit's `.is-selected`, since GlassKit 1.50.0 a shape of glass as in a list, a tint of the primary before, and `aria-current="true"`. It holds when the rows are rendered again, with `selectable` beside the chosen ones, and on a card; the page moves it, a click does not, and no event goes out. A class `is-selected` of the page's own stays too, where the table has no `selectable` (it was taken away before); with `selectable` the element alone sets it. **Do not** take `selectable` for this: opening one row is not choosing several.
- **Tokens:** GlassKit's `--gl-table-max-height` (60vh), `--gl-table-header-bg`, `--gl-table-cell-padding` (9px 10px) and `--gl-table-header-padding` (8px 10px) reach the table; since 1.42.0 also `--gl-table-sticky-bg`, `--gl-table-select-width` (44px) and `--gl-table-selected-bg`, the ground of a chosen row, a colour or a gradient (unset: smoked glass in the dark theme, raised in the light one; the primary at 12 % until GlassKit 1.49), since GlassKit 1.50.0 `--gl-table-selected-border`, `-inset` and `-radius`. Each cell draws its piece of a chosen row in its `::after`: leave that one to GlassKit. Since GlassKit 1.42.0 a header cell with `class="glass-table__num"` stands at the end like its column, its sort arrow before the label (before, `.glass-table th` outranked the class).

```html
<glk-table id="events" sticky-first selectable>
  <table>
    <thead><tr><th>Event</th><th>Date</th><th>Place</th><th class="glass-table__num">Seats</th>…</tr></thead>
    <tbody>
      <tr data-key="spring"><td>Spring opening</td><td>2027-03-21</td><td>Garden</td><td class="glass-table__num">120</td>…</tr>
      <tr data-key="summer"><td>Summer party</td><td>2027-07-03</td><td>Courtyard</td><td class="glass-table__num">250</td>…</tr>
    </tbody>
  </table>
</glk-table>

<script>
  const table = document.querySelector('#events');
  table.selected = ['spring'];   // set by the page: no event
  table.addEventListener('glk-table-select', (event) => {
    const { keys, via } = event.detail;   // via: "row", "range" or "all"
    toolbar.hidden = keys.length === 0;
  });
</script>
```


**Several sort keys, an action beside a header, a foot that stays (since 1.43.0).** `sort="status due"` with `direction="ascending descending"`; ranks show from two keys on; `aria-sort` on the first key only, the others described by `rank-label`. Click sorts by one column; Shift+click adds, turns round, removes. `glk-table-sort { key, direction, keys }`; property `sortKeys`. Controls in a header cell (`<glk-menu>`, buttons, links) or children with `slot="header-action"` / `data-header-action` stay beside the sort button, never inside it. `sticky-footer` keeps `<tfoot>` at the wrap's bottom; with `sticky-header` a second header row sticks below the first; a summary row in `<thead>` carries `data-summary`. Warning: `sort` is a list now — a key with a space in it reads as two.

---

### 3.37 Sorting: `sortable` on `<glk-list>` and `<glk-tree>`

Reordering by drag and drop (since 1.32.0), shared by `<glk-list sortable>` and `<glk-tree sortable>`, with `<glk-breadcrumbs>` as drop targets: by mouse and pen after 6px, by touch after a long press of 500ms (before it a swipe scrolls), by keyboard with Space, the arrows and Escape. Lists with the same `group` exchange items, and so do trees — a list never with a tree — and the breadcrumbs of the group take items from both. Without a `group` a list or a tree keeps its items to itself; breadcrumbs with `drop-target` and no `group` still take them.

| Event | Detail | When |
|---|---|---|
| `glk-sort-start` | `{ item, from, via }` — `from` the container: the list, the tree or the parent item | A drag begins |
| `glk-sort-over` | `{ item, target, position, container, via }` — `position`: `before`, `after`, `inside`; `container` (since 1.42.0): where the item would land — the list, a parent item or a crumb | The target changes. Cancelable: cancelled, the target shows that it refuses the item, and a drop there does nothing |
| `glk-sort` | `{ item, from: { container, index }, to: { container, index }, target, position, via }` — `target` `null` and `position` `inside` where an empty or folded list takes the item as a whole (since 1.42.0) | The drop, before anything moves. Cancelable: cancelled, the element leaves the DOM to the page |
| `glk-sort-cancel` | `{ item, via }` | Escape, Tab, or a drop back where the item came from |

The events go to the element that owns the dragged item; `via` is `mouse`, `touch` or `keyboard`. Not cancelled, the element moves the dragged node itself — except into a list item with `container` or onto a crumb: that level is not in this element, so the page moves it. Cancelled, the page renders the new order from its state; either way the items glide into place once the new order is in the DOM.

```js
list.addEventListener('glk-sort', e => {
  e.preventDefault();                        // the page renders the order
  const { item, to } = e.detail;             // to.container: the list, a parent item or a <glk-breadcrumb>
  store.move(item.dataset.id, to.container, to.index);   // to.index is null on a crumb
  render();
});
```

- **Keyboard,** on the focused item, with or without a handle: Space picks it up; Up and Down move it within its level — in a list, since 1.42.0, past its ends on into the list before or after it in the group (below) —, Home and End to the first and last place; Right moves it into the item just above it (one with children or `container`), as its last child; Left moves it out, one level up — at the top of a list onto the crumb of the level above, where breadcrumbs take its items; both are mirrored right to left. Where a list has no such level, Right and Left lead into the list of the group on that side of the screen, the next column of a board (since 1.46.1; they did nothing there before): the item keeps its place in the column, or goes to the end of a shorter one. Space or Enter drops it, and the focus stays on it (Enter since 1.47.0; it clicked the item it carried before); Escape or Tab put it back, and since 1.47.0 so does whatever else takes the focus off it: a click elsewhere, a drag, a script. Every place the keys lead to scrolls into view (since 1.46.1). While nothing is carried, Enter selects in a tree and clicks an `interactive` item in a list; a held key does either once.
- **Pointer and touch:** a handle (`slot="handle"`, an `<svg>` will do) limits where a pointer starts a drag — only there — and a finger on it drags at once, without the long press. A closed item opens after 600ms under the dragged one — and since 1.42.0 a folded list —, and the "…" crumb opens its menu. Near an edge, 40px, what lies under the pointer scrolls, up and down the innermost box that can, and sideways too: the column of a board, and the board (since 1.47.0; before, the scroller around the list the item came from, up and down only). A press that became a drag clicks nothing when it ends, also after Escape and when the page ends the drag. On an iPhone the long press lifts the row; before 1.47.0 Safari marked the row's text instead and took the drag away. **Do not** scroll a board from a timer of your own.
- **Tiles and rows of items (since 1.34.0):** items that stand side by side — `<glk-list grid>` (3.24), or a layout of the page's own — sort on the horizontal axis: before is an item's start half, after its end half, inside the middle of a `container`, mirrored right to left; the line stands upright (GlassKit's `.is-sort-inline`). The sorter reads the layout, per container, so the lone tile of a last row sorts like its neighbours. The keyboard keeps the order of the items: Up and Down step from place to place, Right goes into a container, Left out; where there is none, the two step from tile to tile as well (since 1.46.1), and past the last or first one into the list on that side.
- **In a shadow root (since 1.34.0):** the item under the pointer is looked up in the root of each list or tree taking part (`getRootNode().elementsFromPoint()`), so a sortable list inside another element's shadow root takes drags by mouse and touch, and a group may span roots. Before, `document.elementsFromPoint()` stopped at the shadow host: no target, no `glk-sort` — only the keyboard sorted there. **Remove** a patched `document.elementsFromPoint`.
- **Empty and folded lists (since 1.42.0, needs GlassKit 1.42.0):** the lists of a group take an item where no item can — an empty list on its body and its header, a folded one (`collapsible collapsed`, 3.24) on its header, both at their end. While a drag is on, an empty list is as high as GlassKit's `--gl-sort-empty-min-height` (56px), and the list under the pointer lights up as a whole. A folded list opens when the pointer rests on it for 600ms (with `glk-toggle`); dropped there before, the item goes in at its end and the list stays folded, its count one up. The header of an open list takes the item before its first one. The keyboard goes on from list to list: Down past the last place into the next list of the group that can be seen, in the order of the page, Up before the first into the one before it; a folded list takes the item at its end, and the drop opens it, so the item keeps the focus. The announcement names the list. Such a drop has `target` `null` and `to` `{ container, index }` with the list as `container`. The events go to the list the item comes from, so a board listens on an element around its lists. Lists only: a tree takes items on its items, as before. **Do not** render placeholder rows into empty lists, or drop zones of your own above folded ones.

```html
<div id="board">
  <glk-list header="To do" collapsible sortable group="board" data-id="todo">…</glk-list>
  <glk-list header="Doing" collapsible sortable group="board" data-id="doing"></glk-list>   <!-- empty, and takes an item -->
  <glk-list header="Done" collapsible collapsed sortable group="board" data-id="done">…</glk-list>
</div>

<script>
  document.querySelector('#board').addEventListener('glk-sort', (event) => {
    const { item, to } = event.detail;   // into an empty or folded list: target null, to.container the list
    store.move(item.dataset.id, to.container.dataset.id, to.index);
  });
</script>
```

- **The page may change the items meanwhile:** single items change in place (3.24, 3.34), and removing the dragged item cancels the drag.
- **Announcements** go to a polite live region inside the element, and each item says that it is sortable and how. English by default. `setWords()` sets them for the page's language in its group `sort` (since 1.45.0, section 2); the `messages` property rewords them on one list — set it at any time, the items take it at once. A message is a function of the values or, since 1.45.0, a text with places for them, `'{label} dropped.'`:

```js
list.messages = {
  roleDescription: 'sortierbar',
  instructions: 'Leertaste nimmt auf, Pfeiltasten verschieben, Leertaste legt ab, Escape bricht ab.',
  pickedUp: ({ label, position, size, container }) => `${label} aufgenommen. Position ${position} von ${size} in ${container}.`,
  moved: ({ position, size }) => `Position ${position} von ${size}.`,
  into: ({ container, position, size }) => `In ${container}, Position ${position} von ${size}.`,
  onto: ({ container }) => `Auf ${container}.`,
  dropped: ({ label }) => `${label} abgelegt.`,
  cancelled: ({ label, position, size }) => `Abgebrochen, ${label} ist zurück auf Position ${position} von ${size}.`,
};
```

- **Motion:** the rows making room and the drop gliding into place take `--gl-sort-duration` (180ms) and `--gl-sort-easing` (`ease-out`) from GlassKit; nothing slides under `prefers-reduced-motion`. The look of every state — the faded source, the drop line, a target that takes the item inside or refuses it — is GlassKit's (its 3.40).


**A whole list (since 1.43.0):** `drop="list"` on a `<glk-list>` makes it take an item as a whole, also while it has rows; `to.index` is `null`, the page orders it (3.24).

---

### 3.38 `<glk-theme-toggle>`

A round button that switches the page between light, dark and auto (since 1.41.0) — GlassKit's `.glass-theme-toggle`, with the moon, the sun and, for auto, the sun with an A. Auto follows the system's colour scheme, also when it changes while the page is open.

```html
<glk-theme-toggle></glk-theme-toggle>
<glk-theme-toggle mode="auto" label="Darstellung" light-label="Hell" dark-label="Dunkel" auto-label="Automatisch"></glk-theme-toggle>
```

| Attribute | Type | Description |
|---|---|---|
| `mode` | `light` / `dark` / `auto` | The start, until a choice was made; set later, it sets the mode |
| `label` | String | The button's name with the state: "Theme: Auto" (default "Theme") |
| `light-label`, `dark-label`, `auto-label` | String | The states' words (default "Light", "Dark", "Auto") |
| `storage-key` | String | The `localStorage` key of the choice (default `glk-theme`); empty, the choice holds for the page alone |
| `disabled` | Boolean | Disabled state |

- **It blends (since 1.52.0):** the page goes over from one theme to the other, `transition('fade')` (3.47), where the browser can and nobody asked for less motion. `glk-change` comes once `data-theme` has changed, in the next frame. Set by script, `mode` changes the page at once; for the same look call `transition('fade', () => { toggle.mode = 'dark'; })`.
- **On `<html>`:** `data-theme` names the theme that is on, and `data-theme-mode` the choice itself, `auto` included. Every toggle of the page shows the same state, GlassKit's plain `.glass-theme-toggle` too.
- **The order:** each press moves on from auto to the theme the system does not show, then to the other one, and back to auto, so the first press always changes what one sees.
- **Start:** a `data-theme-mode` already on `<html>` stands; else the stored choice; else `mode`; else the page's `data-theme` as it is, without a `data-theme-mode`.
- **Property `mode`** reads the page's mode and sets it, stored as a press would; `glk-change { mode, theme }` follows a press. Part: `button`.
- **Its size (since 1.42.0, needs GlassKit 1.42.0)** is the pill's: 46px, 40px in the compact density, and `--gl-pill-size` for any other, on the element or around it — beside `<glk-pill>` buttons in a toolbar the two keep one size (3.2).
- **No flash:** the element loads after the page has started to draw. A script in `<head>` sets the stored choice before that:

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

- A page script that switches only `data-theme` removes `data-theme-mode` too, or the toggles keep showing auto.


---

### 3.39 `<glk-file-picker>`

A place to drop a file or to choose one, with `multiple` several (since 1.47.0) — GlassKit 1.43.0's `.glass-dropzone`. Nothing is decoded; the page gets the `File` (since 1.43.0).

```html
<glk-file-picker label="Drop a CSV or JSON file here" hint="Up to 10 MB" accept=".csv,.json"></glk-file-picker>
<script>
  picker.addEventListener('glk-reject', e => picker.setAttribute('message', 'This is an Excel file. Save it as CSV first.'));
  picker.addEventListener('glk-change', async e => { picker.state = 'busy'; await importRecords(e.detail.file); picker.state = 'ready'; });
</script>
```

| Attribute | Type | Description |
|---|---|---|
| `label` | String | The zone's line ("Drop a file here") |
| `hint` | String | One line of help |
| `accept` | String | File name endings, MIME types, kinds such as `image/*`; checked for every file, dropped or chosen |
| `multiple` | Boolean | Takes several files, dropped or chosen (since 1.47.0) — see below |
| `files-label` | String | How many were taken, `{count}` where the number goes; "{count} files" by default (since 1.47.0) |
| `skipped-label` | String | The line for files that were not taken, `{names}` and `{count}`; "Not taken: {names}" by default (since 1.47.0) |
| `state` | String | `ready` (a file taken), `wrong` (refused), `busy` (being read); set by the element on a file, and by the page |
| `message` | String | The state's sentence in place of the line; or `slot="message"` |
| `progress` | Number | 0–1 while busy; unset, the bar runs |
| `choose-label`, `retry-label` | String | The button ("Choose a file", "Choose another file") |
| `disabled` | Boolean | Takes no file |
| `locale` | String | The language of the file's size, `5.3 KB` or `5,3 KB`; unset the `lang` around it, else the browser's (since 1.44.2) |

Events: `glk-change { file, name, size, type, files, rejected }` — the first file as before, `files` all that were taken, `rejected` those that were not, each as in its `glk-reject` (both since 1.47.0) —, `glk-reject { file, name, size, type, reason }`, one for each file not taken: `"type"`, or `"count"` where one file is taken and more were dropped (since 1.47.0). Properties: `file`, `files` (read-only, since 1.47.0), `state`, `progress`, `disabled`, `label`, `accept`, `multiple`. Method: `reset()`. Slots: `icon`, `message`. Parts: `zone`, `icon`, `title`, `hint`, `file`, `skipped` (since 1.47.0), `progress`, `actions`, `button`.

**Several files (since 1.47.0).** With `multiple` the dialog allows several, and every file is checked against `accept`: the good ones are taken together, in one `glk-change`, the others go out as `glk-reject` before it. The zone shows the name and size of one file, "3 files" and their size together from two on, and names those that were left out; a list of the files is the page's. Each choice replaces the one before, as with a native field — collect them in the page where they should add up. Only where none passes does the zone turn `wrong`. **Without `multiple`** a drop of several takes the first one that passes `accept` and says so for the rest, `reason: "count"`; before, they were gone without a word.

```html
<glk-file-picker id="receipts" multiple label="Drop receipts here" accept=".pdf,image/*"></glk-file-picker>
<script>
  receipts.addEventListener('glk-change', async e => {
    receipts.state = 'busy';
    await Promise.all(e.detail.files.map(upload));
    receipts.state = 'ready';
  });
</script>
```


---

### 3.40 `<glk-code>`

A code block (since 1.44.0) — GlassKit 1.44.0's `.glass-code`: text to read and to copy, not to edit. A `<figure>` named by its caption, the text in the fixed-width font in a well; long lines scroll sideways inside the block, never the page.

```html
<glk-code caption="Example payload (shortened)" copy max-height="240px" language="json">{
  "event": "item.created",
  "id": "a91f3c07e25b"
}</glk-code>
<glk-code inline caption="Signature headers" copy>signature-id · signature-timestamp · signature</glk-code>
<glk-code caption="Highlighted by the page"><pre><code class="language-json">…</code></pre></glk-code>
```

| Attribute | Type | Description |
|---|---|---|
| `caption` | String | The block's name, its `<figcaption>`; also names the copy button and a block that scrolls |
| `copy` | Boolean | A copy button at the caption's end, "Copy: Example payload (shortened)"; off while the block is empty |
| `copy-label`, `copied-label` | String | "Copy", "Copied" — as on `<glk-input copy>` |
| `wrap` | Boolean | Long lines break at any character and keep their indent |
| `max-height` | String | A CSS length or a number of px; above it the block scrolls down and its last 16px fade |
| `inline` | Boolean | One value on a row: the caption above it, the value in a small well cut with an ellipsis, the button at the row's end |
| `language` | String | Passed on as `data-lang` on the `pre` part; the element highlights nothing |

- **The text** is the element's own, whitespace kept — the line break after the opening tag and the indent before the closing one left out. A `<pre>` the page highlighted itself is slotted as it is: its markup and colours stay the page's, the block gives it its font, frame and scrolling.
- **The keyboard:** a block that scrolls is a tab stop, a group named by the caption; the arrow keys move it. One that does not scroll is none.
- **The copy** is `clipboard.js`, shared with `<glk-input copy>`: a check, and "Copied" in the button's name and a polite live region for two seconds. `glk-copy { copied, text }` after every press; where the browser refuses the clipboard also `glk-error { name, message }`, and the button stays as it was — tell the user, with a toast for instance.
- **Not `lang`:** that attribute names the human language of the text; `lang="ts"` would have it read as Tsonga.

Events: `glk-copy`, `glk-error`. Properties: `text` (set, it replaces the content), `caption`, `copy`, `wrap`, `inline`, `maxHeight`, `language`. Slot: default. Parts: `frame`, `caption`, `copy`, `pre`.

---

### 3.41 `<glk-pager>`

A pager (since 1.44.0) — GlassKit 1.44.0's `.glass-pager`: the foot of a long list or table. The page loads the rows; the pager shows the state and reports the user's wish. A `<nav>` landmark named by `label`.

```html
<glk-pager page="1" page-size="50" total="1238" page-sizes="25,50,100" jump="20" label="Pages of records"></glk-pager>
<script>
  pager.addEventListener('glk-page-change', async e => {
    e.preventDefault();                       // move once the rows are there
    const { rows, total } = await loadRecords(e.detail.page, pager.pageSize);
    renderRows(rows); pager.total = total; pager.page = e.detail.page;
  });
</script>
```

| Attribute | Type | Description |
|---|---|---|
| `page` | Number | The current page, from 1 |
| `page-size` | Number | Rows per page; unset the first of `page-sizes`, else 25 |
| `total` | Number | The rows in all |
| `total-approx` | Boolean | The total is a lower bound, "more than 10,000": no last page, next stays on |
| `page-sizes` | String | "25,50,100": a "50 per page" button opens a `<glk-menu>` of them |
| `jump` | Boolean / Number | "Go to page" and a field; with a number from that many pages on |
| `numbers` | Number | The most slots of the row, the gaps counted (7, at least 5) |
| `label` | String | The landmark's name ("Pages") |
| `locale` | String | The numbers' language; else the `lang` around it |
| `size` | String | `lg`: 44px buttons, as on a coarse pointer |
| `narrow-below` | String | Below this own width (600px; `0` never) only the range, previous and next |
| `range-label`, `approx-label`, `jump-label`, `size-label`, `prev-label`, `next-label`, `page-label` | String | "{from}–{to} of {total}", "more than {total}", "Go to page", "{n} per page", "Previous page", "Next page", "Page {page}" |

- **The range** is a polite status: a new page is said once. The current page carries `aria-current="page"`; previous and next keep the focus at the ends (`aria-disabled`).
- **The numbers** keep their count while paging: "1 2 3 4 5 … 25", "1 … 11 12 13 … 25", "1 … 21 22 23 24 25". A focused page button hands the focus to its page's button after the row changed.
- **The jump field:** Enter goes, Escape restores the current page (inside a dialog the dialog stays), an out-of-range number goes to the first or the last page, the focus selects its content.
- **Events, both cancelable:** `glk-page-change { page, via }` — `via` `"prev"`, `"next"`, `"number"`, `"jump"`, or `"total"` when a smaller total left the page beyond the last one; `glk-page-size-change { pageSize, page }`, `page` keeping the first row in view. Not cancelled, the element sets `page` (and `page-size`) itself.
- **Narrow** is measured on the element's own width, on a probe without height, so its own height never starts a ResizeObserver loop.

Properties: `page`, `pageSize`, `total`, `totalApprox`, `pageSizes`, `numbers`, `pages` (read-only), `narrow` (read-only). Parts: `bar`, `range`, `jump`, `sizes`, `prev`, `next`, `page`, `current`.

---

### 3.42 `<glk-distribution>`, `<glk-meter>`, `<glk-columns>`

Small figures (since 1.44.0) — GlassKit 1.44.0's `.glass-distribution`, `.glass-meter` and `.glass-columns`: a bar split into parts, one share, a few periods. Marks without text: put the figure beside them in GlassKit's `.glass-figure-line`. Each element is the mark itself — `role="img"` named from its data ("Status of 1,238 records: Open 980, Pending 221, Done 37"), `role="meter"` with its values — so `aria-label` on it names it directly.

```html
<glk-distribution label="Status of 1,238 records"
  parts='[{"label":"Open","value":980},{"label":"Pending","value":221},{"label":"Done","value":37}]'></glk-distribution>
<div class="glass-figure-line"><span class="glass-figure-line__value">79 %</span><span class="glass-figure-line__label">Open</span></div>

<glk-meter label="Share of yes" value="92"></glk-meter>
<glk-columns label="Records per week" values="[84,86,88,85,92,88,91,93,89,92,94,41]" current="-1"
  period-labels='["W38","W39","W40","W41","W42","W43","W44","W45","W46","W47","W48","W49"]'></glk-columns>

<!-- the detail, in a <glk-popover> at a summary cell -->
<glk-distribution variant="list" interactive part-label="{label}, {value} records, filter" parts='…'></glk-distribution>
```

| Element | Attribute | Type | Description |
|---|---|---|---|
| `<glk-distribution>` | `parts` | JSON | `[{ label, value, tone? }]`; the property takes an array. The first three take `--gl-palette-1` to `-3` by their place in the list, further ones the grey; `tone` pins `1`–`3`, `"other"` or a CSS colour |
| | `label` | String | The head of the name |
| | `colored` | Number | How many values are coloured, 0–3 (3) |
| | `max-parts` | Number | At most this many parts, the largest kept in their order and the rest one part "Other" (`other-label`) at the end (20) |
| | `variant` | String | `list`: rows with name (tinted badge), bar (share of the largest), count, share; a value at zero has its row |
| | `interactive` | Boolean | Parts and rows are buttons, named by `part-label` (`{label}`, `{value}`, `{share}`) |
| | `size` | String | `sm`: 4px parts |
| `<glk-meter>` | `value`, `min`, `max` | Number | 0 and 100 by default; `value` held between them |
| | `label`, `value-text` | String | Name; what a screen reader says (default the percentage in the page's language) |
| | `tone` | String | `success`, `warning`, `error`, `info`, `neutral`, or a CSS colour (default `--gl-palette-1`) |
| | `size` | String | `sm`: a 4px fill |
| `<glk-columns>` | `values` | JSON | Numbers; or numbers with commas between |
| | `current` | Number | Index of the current period; negative counts from the end |
| | `period-labels` | JSON | Names of the periods |
| | `max` | Number | Top of the scale (default the largest; with `axis` the next round figure above it) |
| | `axis` | Boolean | Lines and figures at 0, half and top, first and last period, in a well |
| | `interactive` | Boolean | Columns are buttons as high as the plot, named by `column-label` (`{period}`, `{value}`) |
| | `label`, `current-label` | String | Head of the name; the current period's mark ("current", or the word of `setWords()`). On a page in another language without a word for it the mark is left out below the axis, where the colour says it (since 1.45.0) |
| all three | `locale` | String | Language of the figures (default the page's) |

Events: `glk-part { index, label, value, share }` from `<glk-distribution>` (`index: -1` and `indexes` for the part that holds the rest), `glk-column { index, period, value, current }` from `<glk-columns>`. Properties: `parts`, `label`, `colored`, `maxParts`, `variant`, `interactive`, `total` (read-only) · `value`, `min`, `max`, `valueText`, `tone`, `size` · `values`, `current`, `periodLabels`, `max`, `axis`, `interactive`, `label`. Parts: `bar`, `part`, `list`, `row`, `name`, `row-bar`, `count`, `share` · `meter`, `fill` · `columns`, `plot`, `column` (+ `current`), `axis`, `periods`.

**The colour follows the value, never its rank.** Pass the values in their own order (the options of the field), not sorted by count, and keep a filtered value with `value: 0` — it draws nothing and the others keep their colours. **Not for a task's progress:** that is `<glk-progress>`; a meter is a measure.

---

### 3.43 `<glk-month>`

A month of records (since 1.44.0) — GlassKit 1.44.0's `.glass-month`: a view, not a picker. Tickets by due date, orders by the day they ship: a few items per day, "+2" for the rest, today marked, the neighbouring months dimmed, and a switch to one week. The same `month`, `locale`, `week-start` and `today` as `<glk-calendar>`.

```html
<glk-month month="2026-11" max-items="2">
  <span slot="meta">by due date</span>
</glk-month>
<script>
  month.items = { '2026-11-05': [{ id: 'r1', label: 'Printer jam, floor 2', tone: 'success', href: '/tickets/r1' }] };
  // or an array of records with a date each: [{ date: '2026-11-05', id: 'r1', label: '…' }]
  month.addEventListener('glk-month', e => loadTickets(e.detail.from, e.detail.to));
  month.addEventListener('glk-item', e => { e.preventDefault(); openTicket(e.detail.id); });
</script>
```

| Attribute | Type | Description |
|---|---|---|
| `month` | String | `YYYY-MM`; the month of today unless set |
| `view` | String | `month` (default) or `week` |
| `today` | String | `YYYY-MM-DD`; the real day unless set |
| `items` | JSON | `{ "YYYY-MM-DD": [{ id, label, tone?, href? }] }`, or an array of records with a `date` each; an item with `href` is a link, else a button; `tone` is `primary`, `success`, `warning`, `error`, `info` or any CSS colour. Also the property |
| `max-items` | Number | The items a day shows before "+n" (2) |
| `locale`, `week-start` | String, Number | As on `<glk-calendar>`: the page's language; the locale's first day, Monday where the browser cannot say |
| `label` | String | The grid's name (the month's) |
| `labels` | JSON | The element's words, by key: `prev`, `next`, `prevWeek`, `nextWeek`, `today`, `view`, `month`, `week`, `more` ("{count} more on {date}"), `items` ("{count} items"), `item`, `none`, `before`, `after`; unset, the words of `setWords()` (group `month`), else English |
| `list-below` | Number | A width in px of its own, measured: narrower, the days stand one below the other (640; 0 turns it off) |
| `switch-hidden` | Boolean | No Month \| Week switch |
| `bare` | Boolean | No glass of its own, inside a card |

The grid is a `role="grid"` with one tab stop: the arrows by a day or a week, Home and End to the ends of the week, PageUp and PageDown by a month; past the month's edge the next one shows. Enter or F2 moves into the day's items, Tab goes through them, Escape or F2 back to the day. Each day is a gridcell named "Thursday 5 November, 4 items", today with `aria-current="date"`. "+2" opens the day's list in a popover, placed as `<glk-popover>` places itself. `view="week"`: the week of the focused day, all items. Below `list-below`: the days with items, and today.

Events (the user's moves only): `glk-day { date }`, `glk-item { date, id, item }` (cancelable: a link does not navigate), `glk-more { date }` (cancelable: no popover), `glk-month { month, from, to }` (the first and last day of its six weeks), `glk-view { view }`. Properties: `month`, `view`, `today`, `items`, `maxItems`, `locale`, `label`, `labels`, `listBelow`, `switchHidden`, `bare`, `listed` (read-only). Method: `focus()`. Slots: `meta`, `head-actions`, `foot`, `empty` (in place of the grid while it holds something), one per day (`slot="2026-11-05"`, counted as items; a link in it with `tabindex="-1"` joins the day's items). Parts: `month`, `head`, `prev`, `next`, `title`, `today`, `meta`, `head-actions`, `switch`, `grid`, `foot`, `empty`, `popover`.

---

### 3.44 `<glk-split>`

A surface for wide tools (since 1.44.0) — GlassKit 1.44.0's `.glass-split`: a rail of navigation, the work area and a column of details. It measures its own width, never the window's: below `rail-below` the rail folds into a button first in the work area's head, which opens it in a `<glk-popover>`; below `aside-below` the details become a modeless `<glk-sheet>` over the end of the work area, below `aside-bottom-below` one from below; from `cap` on it stays centred. The content moves, not a copy. Give it a height (it fills its container's).

```html
<glk-split rail-label="Sections" aside-label="Field" aside-open>
  <glk-list slot="rail" bare>…</glk-list>
  <glk-list slot="rail-foot" bare>…Settings, Archive…</glk-list>
  <span slot="rail-button-label">Projects</span>
  <glk-segmented slot="head" overflow="menu" …></glk-segmented>
  <glk-list>…the work area…</glk-list>
  <div slot="aside-head">Email</div>
  <div slot="aside">…the chosen field's settings…</div>
  <div slot="aside-foot">Saved 2 min ago</div>
</glk-split>
<script>
  fields.addEventListener('click', e => { choose(e.target); split.asideOpen = true; });   // a choice opens the sheet
  split.addEventListener('glk-split-aside', e => { if (!e.detail.open) choose(null); });   // closing it clears the choice
</script>
```

| Attribute | Type | Description |
|---|---|---|
| `rail-below` | Number | Below this width in px (1460) the rail folds into the button |
| `aside-below` | Number | Below it (1040) the details become a sheet at the end |
| `aside-bottom-below` | Number | Below it (900) the sheet comes from below |
| `aside-narrow-below` | Number | Below it (1160) the details take `--gl-split-aside-width-narrow` |
| `cap` | Number | The widest the surface grows (2240); from it the wide widths; `none` for no cap |
| `rail-label` | String | Names the rail's navigation, and the button with where the user is: "Sections: Projects" |
| `aside-label` | String | Names the details' complementary region and their sheet ("Details") |
| `close-label` | String | The sheet's close button ("Close") |
| `aside-open` | Boolean | The sheet's state below `aside-below`; the column shows either way |

Events: `glk-split-layout { rail, aside, width }` (once measured, then on each change of layout, not on every resize), `glk-split-aside { open }` (the user closed the sheet — Escape, its button — or the element opened it for a focus in the column). Properties: `layout` (read-only; `rail`: `column` | `folded` | `none`, `aside`: `column` | `sheet` | `bottom` | `none`), `railBelow`, `asideBelow`, `asideBottomBelow`, `asideNarrowBelow`, `cap`, `railLabel`, `asideLabel`, `closeLabel`, `asideOpen`. Slots: `rail`, `rail-foot`, `rail-button-label`, `head`, default, `aside-head`, `aside`, `aside-foot`. Parts: `rail`, `main`, `aside`, `rail-button`, `rail-popover`, `aside-sheet`, `rail-foot`, `head`, `body`, `aside-head`, `aside-body`, `aside-foot`.

Focus: in the rail when it folds → the button; the rail back while its popover is open → the popover closes, the focus stays on the row (or the rail's `aria-current` entry). In the details when they become a sheet → the sheet opens for it and the focus, caret and all, stays; back to a column → the same. A change of layout swaps column and sheet in place, without a slide.

---

### 3.45 `<glk-chip-field>`

Chosen values as chips inside a field (since 1.44.0) — GlassKit 1.44.0's `.glass-chip-field`. An ARIA 1.2 combobox whose suggestions open in the top layer; form-associated, one form entry per value.

```html
<glk-chip-field id="orders" label="Linked orders" name="orders" multiple kind="link" fold filter="none" placeholder="Search orders"></glk-chip-field>
<script>
  orders.selected = [{ value: '3105', label: 'Order 3105', href: '/orders/3105' }];   // labels for values not among the options
  orders.addEventListener('glk-input', async e => { orders.loading = true; orders.options = await searchOrders(e.detail.query); orders.loading = false; });
  orders.addEventListener('glk-change', e => save(e.detail.value));
</script>
```

| Attribute | Type | Description |
|---|---|---|
| `label`, `name` | String | Names the field, its chips and its suggestions; one form entry per value under `name` |
| `value` | JSON | The chosen values, `["3105","2988"]`, or one value; the property is an array |
| `options` | JSON | `[{ value, label, detail?, tone?, href?, icon?, disabled? }]`; `tone` a colour or `primary` … `info`; `icon` an image URL, or as a property an element to copy |
| `kind` | String | `link` (records: follow `href`, emit `glk-chip`), `choice` (pills in each value's tone), `tag` (default) |
| `multiple`, `free` | Boolean | Several values; typed text becomes a value, with a row "Create “…”" |
| `fold`, `max-rows` | Boolean, Number | Without the focus, the chips past the first line fold into "+n"; rows before the field scrolls |
| `filter` | String | `none`: the page filters or fetches the options on `glk-input`; unset, the element keeps those whose label or detail holds the text |
| `loading` | Boolean | Two skeleton rows in place of the suggestions |
| `placeholder`, `hint`, `error`, `label-hidden` | String, Boolean | As on `<glk-input>` |
| `required`, `readonly`, `disabled` | Boolean | At least one value (`valueMissing`; the error edge and `required-label` after a submit or once the last chip goes); chips without × and no input; nothing reacts |
| `remove-label`, `more-label`, `count-label`, `empty-label`, `create-label`, `added-label`, `removed-label`, `required-label` | String | "Remove {label}", "{count} more", "{count} chosen", "No match", "Create “{text}”", "{label} added", "{label} removed", "Choose at least one" |

Keyboard: Down and Up move through the list, Alt+Down opens it, Enter adds (with `multiple`, a chosen one again removes it), Escape closes the list, then clears the text. Left at the start of the input moves onto the last chip (Right from right to left), Left and Right between chips, Backspace or Delete removes the focused chip, Backspace in the empty input the last one; a link chip takes the focus on its link, the others on their ×. Events: `glk-input { query }`, `glk-change { value, added, removed }` (and `change`), `glk-chip { value, option }` (cancelable). Properties: `value`, `options`, `selected`, `query`, `loading`, `kind`, `multiple`, `free`, `fold`, `maxRows`, `filter`, `placeholder`, `label`, `readOnly`, `required`, `name`, `labelHidden`. Method: `focus()`. Slots: `icon`, `empty`, `footer` (rows under the suggestions, reached by Tab), `label-end`. Parts: `label`, `field`, `chips`, `chip`, `chip-remove`, `more`, `input`, `icon`, `hint`, `menu`, `listbox`, `option`, `empty`, `footer`, `label-end`.
---

### 3.46 `<glk-swipe>` + `<glk-swipe-action>`

A row that uncovers an action when it is swiped, as in mail and task lists (since 1.51.0, needs GlassKit 1.51.0). In a `<glk-list>` the **items take the actions themselves**; `<glk-swipe>` wraps any other row. Beside the row a field of tinted glass comes out, first with the icon, then with the word; from the point on where letting go does it, it takes its full colour.

```html
<!-- in a list: right in the item, no <glk-swipe> around it -->
<glk-list actions="menu">
  <glk-list-item title="Anna Berg" subtitle="Lunch on Friday?" interactive data-id="17">
    <glk-swipe-action slot="start" value="archive" label="Archive" tone="success"><svg>…</svg></glk-swipe-action>
    <glk-swipe-action slot="end" value="delete" label="Delete" tone="error"><svg>…</svg></glk-swipe-action>
  </glk-list-item>
</glk-list>

<!-- around a row of your own -->
<glk-swipe>
  <glk-swipe-action slot="start" value="done" label="Done" tone="success" stays><svg>…</svg></glk-swipe-action>
  <a class="task" href="/tasks/7">Water the plants</a>
</glk-swipe>

<script>
  list.addEventListener('glk-swiped', (event) => {      // the row has left: draw the list without it
    store.move(event.target.dataset.id, event.detail.value);
    render();
  });
</script>
```

| Attribute | On | Description |
|---|---|---|
| `slot` | `<glk-swipe-action>` | `start` or `end`, the edge the action lies at. A swipe away from that edge uncovers it; mirrored right to left |
| `value`, `label` | `<glk-swipe-action>` | What the events say (without it the label); the word in the field and in the menu, one or two words |
| `tone` | `<glk-swipe-action>` | `primary` (default), `success`, `warning`, `error`, `info` |
| `stays` | `<glk-swipe-action>` | The row springs back instead of leaving: marking as read, or a question that is asked first |
| `disabled` | `<glk-swipe-action>`, `<glk-swipe>` | That side gives way a little and does nothing; on `<glk-swipe>` nothing is swiped |
| `mouse` | `<glk-swipe>`, `<glk-list-item>`, `<glk-list>` | With a mouse too. By default touch and pen only. In a `sortable` list the mouse sorts |
| `menu="<id>"` | `<glk-swipe>`, `<glk-list-item>`, `<glk-list>` | Opens a `<glk-menu>` of the page instead, with actions or without; `menu.source` is the row (since 1.52.0, 3.24) |
| `actions="menu"` | `<glk-swipe>`, `<glk-list-item>`, `<glk-list>` | The same actions in a menu as well: on a right click, on the context menu key and under a resting finger (not in a `sortable` list, where that lifts the row). `setWords()` names it, `actions` |

Default slot of `<glk-swipe-action>`: the icon, an `<svg>`, a font icon or an element of your own; it is shown, not copied. Label, icon, tone and value may change with every render and count from the next swipe on.

| Event, on the row | Detail | When |
|---|---|---|
| `glk-swipe` | `{ side, value }` | Letting go past the point where it counts, before anything leaves. Cancelable: cancelled, the row springs back |
| `glk-swiped` | `{ side, value }` | The row is out of sight and its place has closed; with `stays` at once. **Change the state here** |

**Note in `glk-swipe`, do in `glk-swiped`.** In the first the row is still on its way: a page that draws from its state may write down there what will happen, and call the server, but a render that takes the row out cuts its motion short. In the second it is gone, and the list is drawn without it.

- **The element removes nothing.** Take the row out in `glk-swiped`, in the same turn or within 150ms; one that is still there comes back into view. Where the answer takes longer, set `hidden` on the row until it is there. **Key the rows by their record:** an element used again for the next record opens its place once more.
- **`swipe(side)`** on the row does what a swipe does, for a button of your own or after a question: the same events, the same way out. `false` without an action on that side, or where the page cancelled it.
- **A gesture must not be the only way** (WCAG 2.5.1, 2.5.7): put the same action into the opened entry or on a button, or set `actions="menu"`.
- **What a finger feels (since 1.52.0):** a row gives way under a finger that rests on it, before its menu opens, on a row with `menu` or `actions="menu"`. At the point where letting go counts, and when a long press takes hold, there is a tick, where the browser can or the page hands in its own (`setHaptics()`, 3.47). `<glk-swipe>` carries `data-lifted` while its menu is open under a finger, for a page that lets the other rows step back.
- **The gesture:** settled in the first 10px, more sideways than along; it counts from 30 % of the row's width on, 84px at least and 132px at most, by distance and not by speed. The first 24px at the screen's edge are the browser's; zoomed in nothing is swiped; a slider and a text field in the row keep the finger, and so does a part of your own that prevents `pointerdown`. Letting go clicks nothing.
- **Where the row disappears** is up to what clips around it, else the edge of the screen; it gives nothing a scroll range. An item with `content-visibility: auto` clips at its own box: give it a negative margin and the same padding. The gap to the next row closes with it in a block and in a flex column, not in a grid.
- **Look and motion:** GlassKit's `--gl-swipe-gap`, `-radius`, `-inset-block`, `-inset-inline`, `-icon-size`, `-label-width`, the full colours `--gl-swipe-primary` … `-info`; `--gl-swipe-duration` (220ms) and `--gl-swipe-easing`. Parts `swipe-action`, `swipe-icon`, `swipe-label`, and `row` on `<glk-swipe>`. With `prefers-reduced-motion` the row follows the finger and leaves at once.

---

### 3.47 Views that move: `transition()`, `prepare()`, `setHaptics()`

No elements but two modules (since 1.52.0, need GlassKit 1.52.0). Section 0 says when to use which kind, and has the code for Hybrids; this is the reference.

```js
import { transition, prepare } from '@jungherz-de/glasskit-elements/transition.js';
import { setHaptics } from '@jungherz-de/glasskit-elements/haptics.js';
// with the <script> bundle: GlassKitElements.transition, GlassKitElements.setHaptics
```

`transition(kind, update, options)` → a promise, fulfilled once all is still, rejected with what `update()` throws.

| Argument | Description |
|---|---|
| `kind` | `rise`, `forward`, `back`, `open`, `close`, `resize`, `fade` |
| `update` | Changes the page and sets its scroll position; may return a promise. All of the change belongs in here |
| `area` | What changes: an element, an array of them, or a function that finds them, asked again once the page is new. The same place in the array is the same area. Everything outside stands still, takes clicks, and its glass sees the page. Without it: what has the class `glass-view` |
| `card`, `then` | For `open` and `close`: what grows or folds, before the change, and a function that finds it after it. Is the row gone by then, or out of sight, the view leaves sideways |
| `parts` | For `resize`: the parts of the layout, an array or a function that returns one. The same place in it is the same part; one that is `hidden` or missing comes or goes, from its side |

- **`data-glk-part="…"`** on what is the same thing in both views, inside the card: it travels along. The title of a `<glk-list-item>` does so by itself, to `data-glk-part="title"`. Of several with one name the first in sight counts: a list that stays in the page, hidden beside the open mail, does no harm (since 1.52.1).
- **Faster than the motion:** a change that comes while another one runs is made at once, in the right order. A finger that lands while the list comes back ends the motion, and the tap hits. After `open` and `forward` it does not: that is nearly always the second half of a double click.
- **`prepare(kind, options)`** is the first half, for a framework that starts the transition itself. Call it before the state changes. It returns `null` where nothing should move, else `painted()`, to call once the new view is in the page and before the browser takes its picture, and `follow(viewTransition)`, right after it has started. An announcement nobody follows up within a quarter of a second is forgotten, and a framework that draws later than that changes the view at once.
- **Tokens:** `--gl-view-duration` (300ms), `--gl-view-open-duration` (420ms), `--gl-view-close-duration` (360ms), `--gl-view-fade-duration` (380ms), `--gl-view-easing`, `--gl-view-card-easing`, on `:root`.
- **On `<html>`** while something moves: `data-glass-view="<kind>"`. The look is GlassKit's, its section Views (35i); `glasskit.css` has to be on the page, for the pictures of a transition hang on the document.
- **Where the browser has no View Transitions** (Safari before 18, some system engines under Tauri) the page changes at once.

**`setHaptics(tick)`** — a long press that takes hold (`'press'`) and a swipe that counts from now on (`'threshold'`) give a tick, on Android, where the browser can. In a container the page has the haptics of the phone, on an iPhone too, and hands them in: `setHaptics(what => Haptics.impact({ style: what === 'press' ? ImpactStyle.Medium : ImpactStyle.Light }))` with Capacitor. `setHaptics(null)` turns it off, `setHaptics()` gives it back to the browser. In a test it is the way to see that a gesture was recognised.

---

## 4. Composition Patterns

### Login Screen

```html
<div class="glass-bg">
  <glk-nav>
    <glk-pill label="Back" onclick="history.back()">
      <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
    </glk-pill>
    <glk-pill label="Toggle theme" onclick="toggleTheme()">
      <svg class="icon-moon" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
    </glk-pill>
  </glk-nav>

  <glk-title>Sign In</glk-title>

  <form>
    <glk-input label="Email" type="email" name="email" placeholder="you@example.com" required></glk-input>
    <glk-input label="Password" type="password" name="password" required></glk-input>

    <glk-button variant="primary" type="submit">Log In</glk-button>
    <glk-button variant="tertiary">Forgot password?</glk-button>
  </form>
</div>
```

### Dashboard with Cards + Tab Bar

```html
<div class="glass-bg glass-bg--has-tab-bar">
  <glk-nav>
    <glk-title>Dashboard</glk-title>
  </glk-nav>

  <glk-card glow>
    <p>Capture and upload documents.</p>
  </glk-card>
  <glk-card glow>
    <p>Manage and archive contracts.</p>
  </glk-card>

  <glk-tab-bar>
    <glk-tab-item label="Home" active>
      <svg viewBox="0 0 24 24">...</svg>
    </glk-tab-item>
    <glk-tab-item label="Contracts" badge="3">
      <svg viewBox="0 0 24 24">...</svg>
    </glk-tab-item>
    <glk-tab-item label="Profile">
      <svg viewBox="0 0 24 24">...</svg>
    </glk-tab-item>
  </glk-tab-bar>
</div>
```

### Form Page with Validation

```html
<form id="contract-form">
  <glk-title>New Contract</glk-title>

  <!-- required stops the submit with the browser's message (since 1.20.0) -->
  <glk-input label="Contract Name" name="name" required></glk-input>
  <glk-select label="Category" name="category" required>
    <option value="">Please select…</option>
    <option value="insurance">Insurance</option>
    <option value="rental">Rental</option>
  </glk-select>
  <glk-textarea label="Notes" name="notes" rows="4"></glk-textarea>
  <glk-toggle label="Enable reminder" name="reminder"></glk-toggle>

  <glk-button variant="primary" type="submit">Save</glk-button>
</form>

<script>
  document.getElementById('contract-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    console.log(Object.fromEntries(data));  // { name, category, notes, reminder? }
  });
</script>
```

### Delete Confirmation Modal

```html
<glk-button variant="secondary" size="auto"
  onclick="document.getElementById('confirm').show()">
  Delete contract
</glk-button>

<glk-modal id="confirm" title="Delete contract?">
  <p>This action cannot be undone.</p>
  <div slot="actions">
    <button class="glass-modal__action" onclick="document.getElementById('confirm').close()">Cancel</button>
    <button class="glass-modal__action glass-modal__action--danger"
            onclick="handleDelete(); document.getElementById('confirm').close()">Delete</button>
  </div>
</glk-modal>
```

### iOS-style Settings Screen (List + Popover)

Full example reproducing the native iOS Settings layout with two grouped lists and an inline action menu.

```html
<div class="glass-bg">
  <glk-nav>
    <glk-pill label="Back" onclick="history.back()">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
    </glk-pill>
    <glk-title>Settings</glk-title>

    <glk-popover placement="end">
      <glk-pill slot="trigger" label="More">
        <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/></svg>
      </glk-pill>
      <glk-list bare>
        <glk-list-item title="Edit profile" interactive></glk-list-item>
        <glk-list-item title="Sign out" interactive></glk-list-item>
      </glk-list>
    </glk-popover>
  </glk-nav>

  <glk-list header="Account">
    <glk-list-item title="Marcel Jungherz" subtitle="marcel@jungherz.com" leading-lg interactive>
      <svg slot="leading" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      <svg slot="trailing" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
    </glk-list-item>
    <glk-list-item title="Subscriptions" interactive detail="$34.94">
      <svg slot="leading" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
      <svg slot="trailing" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
    </glk-list-item>
  </glk-list>

  <glk-list header="Notifications">
    <glk-list-item title="Push notifications" interactive>
      <svg slot="leading" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
      <span slot="trailing">On</span>
    </glk-list-item>
    <glk-list-item title="Email digest" interactive>
      <svg slot="leading" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22 6 12 13 2 6"/></svg>
      <span slot="trailing">Weekly</span>
    </glk-list-item>
    <glk-list-item title="Reset to defaults" variant="danger" center interactive></glk-list-item>
  </glk-list>
</div>
```

Key points:
- Section headers via `header` attribute — no need for external `<p>` labels
- Large leading icon via `leading-lg` for profile-style rows
- Trailing value via `detail` attribute — muted metadata text before the chevron
- Auto-dividers — no manual `<hr>` between rows; inset adapts for large icons automatically
- `variant="danger"` on destructive "Reset" row — red text signals caution
- Popover anchored in nav — `placement="end"` aligns the menu to the right edge of the trigger
- Bare list inside popover — `<glk-list bare>` strips the inner glass surface so only the popover's glass shows

### Back office (Sidebar + Breadcrumbs + Table + Menu)

Since 1.32.0: the navigation as a sidebar, the path above the content, a table with a sticky header, a menu per row and cards on narrow screens. Load `glasskit.css` on the page — the table stays in the light DOM.

```html
<div class="glass-bg" style="display: grid; grid-template-columns: auto 1fr; height: 100dvh">
  <glk-tab-bar orientation="vertical" droplet label="Main">
    <glk-tab-item label="Invoices" href="/invoices" active>
      <svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
    </glk-tab-item>
    <glk-tab-item label="Customers" href="/customers" badge="3" badge-label="3 new">
      <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
    </glk-tab-item>
  </glk-tab-bar>

  <main class="gl-stack gl-stack--md gl-px" style="overflow-y: auto; padding-block: 24px">
    <glk-breadcrumbs>
      <glk-breadcrumb href="/">Back office</glk-breadcrumb>
      <glk-breadcrumb current>Invoices</glk-breadcrumb>
    </glk-breadcrumbs>
    <glk-title>Invoices</glk-title>

    <glk-table sort="date" direction="descending" sticky-header list-below="640px"
               style="--gl-table-max-height: calc(100dvh - 180px)">
      <table>
        <thead>
          <tr><th data-sort="date">Date</th><th data-sort="customer">Customer</th><th class="glass-table__num">Amount</th><th class="glass-table__actions" aria-label="Actions"></th></tr>
        </thead>
        <tbody>
          <tr>
            <td>2026-10-27</td><td>Jungherz GmbH</td><td class="glass-table__num">1,240.00</td>
            <td class="glass-table__actions">
              <glk-menu placement="end">
                <glk-button slot="trigger" variant="tertiary" size="sm auto">Actions</glk-button>
                <glk-menu-item value="send">Send again</glk-menu-item>
                <glk-menu-separator></glk-menu-separator>
                <glk-menu-item value="cancel" variant="danger">Cancel invoice</glk-menu-item>
              </glk-menu>
            </td>
          </tr>
        </tbody>
      </table>
      <glk-empty slot="empty" title="No invoices" text="No invoice matches the filter."></glk-empty>
    </glk-table>
  </main>
</div>
```

Key points:
- One `<glk-tab-bar>` for every layout — `rail` between two widths, no `orientation` (the bottom edge) on phones, `dock="end"` on a phone held open; the page's grid follows the same media queries (3.3)
- `href` items are links: the open view carries `aria-current="page"`, a middle or modifier click opens a view in a new tab and leaves the current one active
- The table sorts on the server: listen to `glk-table-sort` and render the rows; the header sticks inside the wrap, which is as high as the page leaves
- The row menu opens in the top layer — the table's wrap does not cut it off
- Below 640px of the table's own width the rows become cards with the column names

---

## 5. State & Event Overview

| Element | Key Property | HTML Attribute | Event(s) | Detail |
|---|---|---|---|---|
| `<glk-button>` | — | `disabled`, `busy` (since 1.47.0) | `glk-click` | — |
| `<glk-pill>` | `.disabled` (since 1.45.0) | `disabled` | `glk-click` | — |
| `<glk-theme-toggle>` | `.mode` | `mode` | `glk-change` (after a press; since 1.41.0) | `{ mode, theme }` |
| `<glk-tab-item>` | — | `active` (`aria-current="page"` since 1.32.0) | `glk-tab-select` (cancelable since 1.28.0; `glk-tab-change` `{ tab }` follows on the bar) | — |
| `<glk-tab-accessory>` | — | `disabled` | `glk-click` | — |
| `<glk-input>` | `.value` | `value` | `glk-input`, `glk-change` (+ native `input`, `change`); `glk-reveal`, `glk-copy` (since 1.43.0) | `{ value }`; `{ shown }`, `{ copied }` |
| `<glk-textarea>` | `.value` | `value` | `glk-input`, `glk-change` (since 1.35.0) | `{ value }` |
| `<glk-select>` | `.value` | `value`, `busy` (since 1.49.0) | `glk-change` | `{ value }` |
| `<glk-search>` | `.value` | `value` | `glk-input`, `glk-change` | `{ value }` |
| `<glk-toggle>` | `.checked` | `checked`, `busy` (since 1.49.0) | `glk-change` (+ native `change`) | `{ checked }` |
| `<glk-checkbox>` | `.checked` | `checked`, `busy` (since 1.49.0) | `glk-change` | `{ checked, inherited, state }` (the last two since 1.43.0) |
| `<glk-radio>` | `.checked` | `checked`, `busy` (since 1.49.0) | `glk-change` | `{ checked, value }` |
| `<glk-range>` | `.value`, `.unit`, `.format` (since 1.45.0) | `value`, `unit`, `busy` (since 1.49.0) | `glk-input`, `glk-change` | `{ value }` |
| `<glk-modal>` | `.open` | `open` | `glk-open`, `glk-close` (user close only), `glk-closed` (faded out, any close; since 1.32.0) | — |
| `<glk-popover>` | `.open` | `open` | `glk-open`, `glk-close`, `glk-closed` (faded out; since 1.52.0) | — |
| `<glk-menu>` | `.open`, `.source` (since 1.52.0) | `open` | `glk-select` (cancelable), `glk-open`, `glk-close`, `glk-closed` (faded out; since 1.52.0) | `{ item, value, checked }` |
| `<glk-tooltip>` | — | — | — (`show()`, `hide()`) | — |
| `<glk-accordion-item>` | `.open` | `open` | `glk-toggle` | `{ open }` |
| `<glk-list-item>` | — | `interactive` | `glk-click` (only when interactive) | — |
| `<glk-swipe>`, `<glk-list-item>` with a `<glk-swipe-action>` | `.swipe(side)` | `mouse`, `actions`, `menu` (since 1.52.0) | `glk-swipe` (cancelable), `glk-swiped` (the row has left; since 1.51.0) | `{ side, value }` |
| `<glk-list>` (collapsible) | `.collapsed` | `collapsible`, `collapsed` | `glk-toggle` (header press or a drag that opens it; not when the page sets it; since 1.42.0) | `{ collapsed }` |
| `<glk-list>` / `<glk-tree>` (sortable) | — | `sortable`, `group` | `glk-sort-start`, `glk-sort-over` (cancelable), `glk-sort` (cancelable), `glk-sort-cancel` | `{ item, from, via }`, `{ item, target, position, container, via }` (`container` since 1.42.0), `{ item, from, to, target, position, via }`, `{ item, via }` |
| `<glk-tree>` | `.value`, `.items` | `selected`, `expanded`, `has-children`, `load-error` on items | `glk-tree-toggle`, `glk-tree-select`, `glk-tree-load` (all cancelable) | `{ item, expanded }`, `{ item, value }`, `{ item, retry }` |
| `<glk-breadcrumbs>` | — | `current` on a crumb | `glk-navigate` (cancelable) | `{ item, value, href, index }` |
| `<glk-table>` | `.sort`, `.direction`, `.selected` (since 1.42.0), `.sortKeys` (since 1.43.0), `.current` (since 1.47.0) | `sort`, `direction`, `selectable`, `current` | `glk-table-sort` (cancelable), `glk-table-select` (user only; since 1.42.0) | `{ key, direction, keys }` (`keys` since 1.43.0), `{ keys, via }` |
| `<glk-segmented>` | `.value` | `value`, `busy` (since 1.49.0) | `glk-change` | `{ value }` |
| `<glk-sheet>` | `.open` | `open` | `glk-open`, `glk-close` (user close only), `glk-closed` (slid out, any close; since 1.32.0) | — |
| `<glk-date-strip>` | `.value` | `value` | `glk-change` (user only) | `{ value }` |
| `<glk-calendar>` | `.value`, `.month`; `.from`, `.to` (range, since 1.43.0) | `value`, `month`, `range` | `glk-change` (user only), `glk-month` (user only) | `{ value }` — with `range` `{ value, from, to, preset? }` —, `{ month }` |
| `<glk-month>` | `.month`, `.view`, `.items`; `.listed` | `month`, `view`, `items` | `glk-day`, `glk-item` (cancelable), `glk-more` (cancelable), `glk-month`, `glk-view` (user only; since 1.44.0) | `{ date }`, `{ date, id, item }`, `{ date }`, `{ month, from, to }`, `{ view }` |
| `<glk-image-picker>` | `.src` (not reflected) | `src` | `glk-change`, `glk-error` | `{ dataUrl, width, height, size }`, `{ message, name, reason }` (`reason` since 1.43.0) |
| `<glk-file-picker>` | `.file`, `.files` (since 1.47.0), `.state` | `state`, `accept`, `multiple` | `glk-change`, `glk-reject` (one per file not taken; since 1.43.0) | `{ file, name, size, type, files, rejected }`, `{ file, name, size, type, reason }` |
| `<glk-distribution>` | `.parts` | `parts`, `interactive` | `glk-part` (only when interactive; since 1.44.0) | `{ index, label, value, share, indexes? }` |
| `<glk-columns>` | `.values`, `.current` | `values`, `current`, `interactive` | `glk-column` (only when interactive; since 1.44.0) | `{ index, period, value, current }` |
| `<glk-meter>` | `.value` | `value`, `min`, `max` | — (a measure; since 1.44.0) | — |
| `<glk-code>` | — | `copy` | `glk-copy`, `glk-error` (since 1.44.0) | `{ copied, text }`, `{ name, message }` |
| `<glk-pager>` | `.page`, `.pageSize`, `.total` | `page`, `page-size`, `total` | `glk-page-change`, `glk-page-size-change` (both cancelable; since 1.44.0) | `{ page, via }`, `{ pageSize, page }` |
| `<glk-split>` | `.layout` (read-only), `.asideOpen` | `aside-open` | `glk-split-layout` (on a change of layout), `glk-split-aside` (since 1.44.0) | `{ rail, aside, width }`, `{ open }` |
| `<glk-chip-field>` | `.value`, `.selected`, `.options` | `value`, `options` | `glk-input`, `glk-change` (user only), `glk-chip` (cancelable; since 1.44.0) | `{ query }`, `{ value, added, removed }`, `{ value, option }` |
| `<glk-badge>` | `.selected`, `.action` (since 1.44.5) | `interactive`, `selected`, `action` | `glk-click` (only when interactive) | — |
| `<glk-toast>` | `.show()` | `visible` | `glk-action`, `glk-close`, `glk-dismiss`, `glk-closed` (faded out; since 1.52.0) | `{ action, label }`, —, —, — |

All `glk-*` events bubble and are `composed: true`, so they pierce shadow boundaries naturally — **except the state events `glk-open`, `glk-close` and `glk-closed`** of popover, menu, modal, sheet and toast (since 1.35.0): like the native `close` and `toggle` they stay at the element, so a container around it never takes them for its own. Listen on the element itself (a capture listener in the same tree still sees them).

`glk-toggle` comes from two elements with two details: `<glk-accordion-item>` `{ open }` and, since 1.42.0, a collapsible `<glk-list>` `{ collapsed }`. Both bubble, so a listener on a container — an accordion with folding lists inside its items — checks `event.target` before it reads the detail.

---

## 6. Rules & Common Mistakes

### Always follow

1. **`data-theme` and `data-density` on `<html>`** — never on `<body>` or individual elements; the global MutationObserver only watches `<html>`.
2. **Form elements belong inside a `<form>`** — otherwise `ElementInternals.setFormValue()` has no effect and `new FormData()` will be empty.
3. **`<glk-list-item>` must be a direct child of `<glk-list>`** — nested deeper, it won't be observed for the auto-divider last-item detection.
4. **Popover trigger via `slot="trigger"`** — don't reference external elements by ID. The popover's built-in click handler listens on the trigger slot.
5. **Toggle popovers through the API** — `popover.open = true` or `popover.toggle()`, never `classList.add('is-open')` on internal nodes.
6. **Use `<glk-list bare>` inside `<glk-popover>`** — otherwise you get a double glass surface.
7. **Import the library once** — `import '@jungherz-de/glasskit-elements'` registers all elements via `customElements.define`. Multiple imports are idempotent but unnecessary.
8. **SVG icons: `stroke: currentColor, stroke-width: 2`** — matches GlassKit's icon convention and inherits the token-driven text color.
9. **`title` on `<glk-sheet>`, `<glk-modal>`, `<glk-list-item>`, `<glk-accordion-item>` and `<glk-empty>` is the heading, not a tooltip** (since 1.16.1) — the element reads it and takes the attribute off the host, so `el.getAttribute('title')` is `null` after upgrade; read and write `el.title` instead. Every other element keeps the native `title` tooltip — for a real one take `<glk-tooltip>` (since 1.32.0).
10. **One `<glk-tab-bar>` per navigation, whatever the layout** (since 1.32.0) — switch `orientation`, `rail`, `dock` and `placement`, never render a second set of items for the sidebar; give each bar a `label`.
11. **Drop from state on `glk-closed`** (since 1.32.0) — a page that renders `<glk-modal>` or `<glk-sheet>` from state removes it after `glk-closed` or `await el.close()`, not on `glk-close`; `<glk-menu>`, `<glk-popover>` and `<glk-toast>` say `glk-closed` too (since 1.52.0).
12. **`<glk-table>` needs `glasskit.css` on the page** (since 1.32.0) — the table stays in the light DOM.
13. **Menu items, tree items, crumbs are direct children** — `<glk-menu-item>` of `<glk-menu>` or a `<glk-menu-group>` in it, `<glk-tree-item>` of `<glk-tree>` or another `<glk-tree-item>`, `<glk-breadcrumb>` of `<glk-breadcrumbs>` (since 1.32.0).
14. **Give sorted, filtered or paged table rows a `data-key`** (since 1.42.0) — `<glk-table selectable>` knows a row by its `data-key`, else by its place in the body; without one, a choice passes to whatever row takes the place when the rows change. The keys in `selected` are strings.
15. **`contained` needs `modeless` and a positioned pane** (since 1.42.0) — `<glk-sheet modeless contained>` is placed against the nearest positioned element around it, so give the pane `position: relative`; a modal sheet lies in the top layer, where `contained` changes nothing.
16. **A folded list keeps its items in the DOM** (since 1.42.0) — `<glk-list collapsible collapsed>` hides them, out of sight and out of the tab order, and counts them on its header. Fold with `collapsed`, never by removing the items; rows that load on opening go in on `glk-toggle` `{ collapsed: false }`, with `count` giving their number before.
17. **A page that is not in English sets the elements' words once** (since 1.45.0) — `setWords('de', { … })` beside the import, not a `…-label` attribute on every element; and it says its language on `<html lang>`, which dates, figures and words follow.
18. **A form handles its `submit` event** — Enter in a field sends it (since 1.45.0), not only a click on its button: put the work into a `submit` listener with `preventDefault()`, never into the button's `glk-click`.
19. **The glass shows** (GlassKit 1.46.0) — GlassKit is glass: the page's colours shine through what floats (tab bar, menu, popover, toast, tooltip, modeless sheet) and through what rests on it (card, list, accordion, field), blurred. Text on it reads because the glass dims what lies under it, never because an opaque background covers it up (3.3, Over any content; 3.6, The glass at rest). Use the elements as they are and set no background of your own on them, neither through a token nor through a part.
20. **Every change of view moves** (since 1.52.0) — another area, a detail and the way back, a sidebar that folds, a pane that comes and goes: `transition()`, or `move()` with Hybrids, never a hard swap (section 0). And nothing on the page depends on the motion.

### Common mistakes

| Mistake | Correction |
|---|---|
| `onclick="popover.togglePopover()"` | Collides with the native `HTMLElement.togglePopover()` method (HTML Popover API). Use `.toggle()` on the `<glk-popover>` element, or set the `open` attribute. |
| `<hr>` or `<glk-divider>` manually between `<glk-list-item>`s | Remove it — dividers render automatically via `::after`. |
| `<glk-list>` inside `<glk-popover>` without `bare` | Add `bare` to the inner list so only the popover surface has glass. |
| `document.querySelector('.glass-modal').classList.add('is-active')` | Set `<glk-modal>.open = true` instead — the element manages `.is-active` internally. |
| `data-theme` directly on a `<glk-*>` element | Set it on `<html>`; theme propagates automatically through the MutationObserver. |
| Shrinking elements one by one (`::part`, host heights) for a denser UI | `data-density="compact"` on `<html>`, or a density token such as `--gl-btn-height` on `:root` — GlassKit 1.21.0 or later. |
| `host.view = 'detail'` and nothing else, `pane.hidden = true`, a `display` that flips | The view is swapped hard. `transition(kind, () => { … }, …)`, with Hybrids `move(kind, …)` before it (section 0). |
| A CSS transition on the width of a sidebar, `@keyframes` for views, a `view-transition-name` that stays | `transition('resize', …)` and its siblings: the glass keeps the page under it, and the rest of the page takes clicks (section 0). |
| Placing a menu at the pointer by hand, or `setTimeout` until it has left | `menu.showAt(event)`, `menu="<id>"` on the list, and `glk-closed` (3.33, 3.24; since 1.52.0). |
| Form element outside `<form>` | Wrap in a `<form>`; `ElementInternals` needs a form owner. |
| Overriding shadow styles with external CSS | Use CSS custom properties (`--gl-color-primary`, etc.) — they pierce shadow roots. Hard-coded selectors inside shadow roots cannot be targeted externally. |
| Forgetting `slot="trigger"` on the popover trigger element | Without it, the popover's internal click handler can't identify the trigger and never toggles. |
| Using `open` as a method name (`mypopover.open()`) | `open` is a reflected property. Use `.show()` / `.close()` / `.toggle()` for imperative control. |
| `<glk-tab-bar>` without `.glass-bg--has-tab-bar` on the outer background | Tab bar covers bottom content. Add the modifier to the outer `.glass-bg` container. |
| `<glk-tab-bar floating>` without `<glk-tab-dock>` wrapper | Floating bar relies on the dock for fixed centered positioning. Always wrap it in `<glk-tab-dock>`. |
| `<glk-tab-dock>` without `.glass-bg--has-tab-bar-floating` on the outer background | Use `--has-tab-bar-floating` (not `--has-tab-bar`) for the floating variant — the padding budget differs. |
| `<glk-toast>` moved into an open `<glk-modal>` or `<glk-sheet>` by hand, a timer of your own for a toast with an action | Not needed since 1.50.0: it shows in the topmost dialog by itself and goes back (3.22), and `duration` runs with an action too. |
| `glk-toggle[aria-checked="true"]` / `[role="switch"]` on the host | Since 1.20.0 the host carries neither; use `glk-toggle[checked]`. The role sits on the native checkbox inside. |
| Validating `<glk-input required>` by hand before submit | Not needed since 1.20.0 — the form's own validation stops the submit. |
| A sidebar or top bar built next to the bottom `<glk-tab-bar>`, with a second set of items | One bar: `orientation="vertical"` (+ `dock`, `rail`) or `placement="top"` (since 1.32.0). |
| `hostStyles` or `::part` rules to lay out a tab bar as a column | `orientation="vertical"` — the items follow the bar's layout through their own shadow roots. |
| Timing the drop with `::part(group)::before` or overrides | GlassKit's `--gl-droplet-*` tokens (GlassKit 1.32.0); a part rule cannot tell travel, lift and drag apart. |
| `glk-tab-item` with `badge="3"` read as "3 Customers" | `badge-label="3 new"` — the item is named "Customers, 3 new" (since 1.32.0). |
| Removing a `<glk-sheet>` or `<glk-modal>` on `glk-close` or after a timer | Wait for `glk-closed`, or `await el.close()` (since 1.32.0) — the slide-out and the fade show. |
| `title="…"` as the tooltip of an icon-only `<glk-button>` / `<glk-pill>` | `<glk-tooltip as-label>` around it, or with `for` (since 1.32.0) — `title` shows neither on keyboard focus nor on touch. |
| A `<glk-popover>` with a list of buttons for commands | `<glk-menu>` with `<glk-menu-item>`s: menu roles, one tab stop, arrows, typeahead (since 1.32.0). |
| A `<glk-toggle>` or a button inside an `interactive` `<glk-list-item>` | Since 1.32.0 an interactive item is a button: leave `interactive` off and keep the control in the `trailing` slot. |
| A disabled `<glk-menu-item>` left out of the menu | Keep it with `disabled`: it is announced as unavailable and stays reachable with the arrow keys. |
| `<glk-table>` around a `<div>` grid, or the table rendered inside a shadow root | A native `<table>` as its direct child, in the page's DOM. |
| Rendering a whole `<glk-list>` or `<glk-tree>` again for one changed item | Change the item with DOM methods (`append()`, `remove()`, `insertBefore()`, a new `title` or `label`): focus, expanded levels, selection and scroll stay; `highlight()` points it out (since 1.32.0). |
| A list item dragged into a `<glk-tree>`, or a tree item into a list | Not possible: lists exchange items with lists, trees with trees; breadcrumbs take both. |
| `<glk-tree-item>` children rendered before the item opens, for hundreds of levels | `has-children` and `glk-tree-load`: append the children when the item opens. |
| A wrapper with its own glass around `<glk-tab-bar floating orientation="vertical">`, the mark and the accessory as its siblings | `rail="labels"` + `floating` + `dock`, with the mark and the accessory in `slot="leading"` and the account in `slot="trailing"` (since 1.33.0). |
| `--gl-radius-full` set on a tab bar to round its items and the drop | `--gl-tab-bar-item-radius` (GlassKit 1.33.0) — `--gl-radius-full` also shapes badges, pills and every capsule inside. |
| A "Forgot password?" link absolutely positioned over a field's label row | `<a slot="label-end">` inside the `<glk-input>` (since 1.33.0): on the label's line, reached after the field. |
| `--gl-space-2xs` / `--gl-font-size-xs` set on chips to make them larger | `<glk-badge size="md">` (since 1.33.0). |
| A checkbox column or a sticky first column of your own in a table | `<glk-table selectable sticky-first>`, a `data-key` on each row; `selected` and `glk-table-select` `{ keys, via }` (since 1.42.0). |
| `row.cells[0]` read as the first column of a `selectable` table | The element puts its checkbox cell first (`[data-glk-select]`); skip it. |
| A send button laid over a `<glk-textarea>` with absolute positioning | `slot="actions"` inside the field's box, `hint` below it (since 1.42.0). |
| A text area's value sent on `glk-change` and on the send button's click | `glk-change` also comes when the field is left, before the button's `glk-click`: send from the click and from a `keydown` listener for Ctrl/Cmd+Enter (3.17). |
| `::part(menu) { display: grid }` for a palette of groups | `<glk-menu columns="2">` — groups, separators and arrow keys follow; `tile` and `--gl-menu-item-tone` for tinted icons (since 1.42.0). |
| `glk-sheet::part(overlay) { position: absolute }` to keep a sheet in its pane, `::part(sheet)` / `::part(body)` rules to keep its actions in view | `modeless contained` and `position: relative` on the pane; a side sheet keeps its head and actions in view by itself (since 1.42.0). |
| `::part` widths and paddings for a square icon button, a smaller pill or a smaller segmented row | `<glk-button size="sm icon">`, `--gl-pill-size`, `<glk-segmented size="sm">` (since 1.42.0). |
| Badge colours through `::part(badge)` classes, or `selected` borrowed for a colour | `<glk-badge tone="#7c3aed">`, or `--gl-badge-tone` from around it (since 1.42.0). |
| Lighter backgrounds by hand for the controls on a card in a card, or in a list, an accordion or a popover | Nothing by hand: a `<glk-card>` finds the glass around it; mark a pane of another kind `nested` (since 1.42.0). Lists, tiles, accordion items, popovers, menus, table rows as cards and the actions of a text area follow GlassKit 1.42.1 on their own. |
| Placeholder rows in an empty sortable list, a fold of your own above a list | The lists of a group take items when empty or folded; `collapsible` folds a list under its header (since 1.42.0). |
| A `keydown` listener that calls `requestSubmit()` on Enter in a `<glk-input>` | Not needed since 1.45.0: Enter sends the form as from a native field (3.12). |
| `close-label="Schließen"`, `prev-label`, `copy-label` … on every element of a German page | `setWords('de', { … })` once (since 1.45.0, section 2). |
| A `<glk-range>` for days, degrees or minutes that shows `%`, or its value hidden and written beside it | `unit="days"`, `unit=""`, or the property `format` (since 1.45.0). |
| `glk-button::part(button)` rules that draw the icons of primary buttons as lines | They are lines (GlassKit 1.45.0); a solid icon takes `class="glass-icon--fill"`. |
| A darker surface of your own under the chosen row or tab so that it can be read in the dark theme | GlassKit 1.45.0's `--gl-selected-bg` does it; set that token for another look. |
| `document.activeElement.blur()` before `field.focus()`, or a timeout around it in a listener of `glk-select` | Not needed since 1.45.1: `focus()` goes straight to the field, and a menu leaves the focus where a listener puts it (3.12, 3.33). |
| A key listener of your own that carries an item to the next column of a board with ArrowRight and ArrowLeft | Not needed since 1.46.1: the lists of a group do it, by their place on the screen (3.37). |
| Data held back while a list is open, arrays compared before they are set, `pointerdown` in place of an element's event, so that no click is lost | Not needed since 1.47.0: what stays keeps its node, and a press outlives the render (section 2). |
| `selectable` on a `<glk-table>`, or a class set after every render, to mark the row whose detail is open | `current="<data-key>"` (since 1.47.0, 3.36). |
| `disabled` on a `<glk-toggle>`, a `<glk-checkbox>`, a `<glk-select>` … while it saves, and `focus()` afterwards | `busy` (since 1.49.0, 3.18). |
| A frame waited between new actions and `modal.open = true`, or a `focus()` after it, so that the right button has the focus | Not needed since 1.49.0: `autofocus` on the button (3.19). |
| `glk-status::part(message) { overflow-wrap: anywhere; }` and the like for addresses that run out | Not needed since GlassKit 1.49.0 (3.8). |
| `disabled` on a button while a request runs, `focus()` on it afterwards, a spinner of your own in its slot | `busy` (since 1.47.0, 3.10); on a dialog's action `aria-busy="true"` (3.19). |
| A drop zone of your own for several files, or a `<glk-file-picker>` for each | `multiple` on one (since 1.47.0, 3.39). |
| A timer or a `pointermove` listener that scrolls a board while a card is dragged; `user-select: none` on sortable rows for the iPhone | Not needed since 1.47.0 (3.37). |
| `position: relative` around `<glk-toggle>`, `<glk-checkbox>` and `<glk-radio>` in a box that scrolls | Not needed since GlassKit 1.45.0: they hold their invisible input themselves. |
| `pointer-events: auto` on a `<glk-menu>`, `<glk-popover>` or `<glk-tooltip>` in `slot="actions"`, `prefix` or `suffix` | Not needed since 1.45.0. Only a control inside a wrapper of your own, a `<span>`, needs it. |
| A darker or opaque background of your own under or in `<glk-tab-bar>`, `<glk-popover>`, `<glk-menu>` or `<glk-toast>`, so that they read over a picture or a document | Take it out: the glass dims what lies under it (GlassKit 1.46.0) and keeps the page's colours. Covered up it is no glass. |
| A scrim or a darker ground of your own under or around `<glk-card>`, `<glk-list>` or a field so that its text reads in the dark theme; muted text, placeholders or error texts in lighter tones of your own | Take them out: the glass dims the page (GlassKit 1.48.0) and keeps its colours. Over a photo `--gl-pane-dim: var(--gl-float-dim-deep)` (3.6, The glass at rest). |
| A tab bar or a modeless sheet without glass, its white text on a white page | Something around it has an opacity below 1, a filter, a mask or a `backdrop-filter`: move that off it (3.3, Over any content). |
| In Chrome glass keeps square corners in a rounded box that lies in another rounded box: a sidebar in a preview, an app in a device frame | Of two boxes that are both rounded and clip, Chrome cuts what glass shows by the outer one alone. Round the glass itself, `glk-tab-bar::part(nav) { border-start-start-radius: 20px; border-end-start-radius: 20px; }`, or, where all it has to show lies in the inner box, give that box `will-change: opacity`. |
| A light capsule behind the active tab, its accent label hard to read | `--gl-tab-bar-active-bg: var(--gl-tab-bar-selected-bg)` (GlassKit 1.46.0). |
| A swipe of your own on list rows, with `touch-action`, thresholds and timers | `<glk-swipe-action>` in the `<glk-list-item>`, or `<glk-swipe>` around the row (since 1.51.0, 3.46). |
| `<glk-swipe>` between a `<glk-list>` and its `<glk-list-item>` | The list no longer finds its items. Put the actions into the item (3.46). |
| `row.remove()` on `glk-swipe`, and the row is gone before it has left | On `glk-swiped`; `glk-swipe` is there to say no (3.46). |
| `--gl-sheet-side-inset-block-start: max(16px, env(safe-area-inset-top))`, or a margin of your own that keeps a menu below the status bar | Not needed since 1.51.0. |
| With `transition('resize')` every part of the layout shines bright for a moment, in Safari, Firefox and some versions of Chrome | Update both packages to 1.52.1. |
| An app on the home screen ends above an empty strip, or its page scrolls by the height of the status bar | Update both packages to 1.52.1 and give the app a manifest with `"display": "standalone"`; a `height: 100vh` of your own for it can go (0, On the home screen). |
| `.glass-bg` shows no background, `transition()` changes the page without its look | `glasskit.min.css` is missing on the page. |

---

## 7. Quick Reference

| Tag | Category | Key attributes | Key slots | Key events |
|---|---|---|---|---|
| `<glk-nav>` | Navigation | — | default | — |
| `<glk-pill>` | Navigation | `label`, `disabled` | default (icon) | `glk-click` |
| `<glk-tab-bar>` | Navigation | `static`, `floating`, `droplet`, `orientation`, `rail` (or `rail="labels"`), `dock`, `placement`, `label` | default, `leading`, `trailing` | `glk-tab-change` |
| `<glk-tab-item>` | Navigation | `label`, `active`, `badge`, `badge-label`, `badge-dot`, `href` | `icon`; an unslotted `<svg>` is copied | `glk-tab-select` (cancelable) |
| `<glk-tab-dock>` | Navigation | `accessory-left`, `orientation`, `dock` | default | — |
| `<glk-breadcrumbs>` | Navigation | `label`, `collapse`, `drop-target`, `group`, `more-label`, `more-label-one` | default (`<glk-breadcrumb>`) | `glk-navigate` (cancelable) |
| `<glk-pager>` | Navigation | `page`, `page-size`, `total`, `total-approx`, `page-sizes`, `jump`, `numbers`, `label`, `locale`, `size`, `narrow-below` | — | `glk-page-change`, `glk-page-size-change` (cancelable) |
| `<glk-breadcrumb>` | Navigation | `href`, `value`, `current` | default (text) | — |
| `<glk-tab-accessory>` | Navigation | `label`, `variant`, `disabled`, `show-label` | default (icon) | `glk-click` |
| `<glk-avatar>` | Content | `size`, `src`, `alt` | default (initials) | — |
| `<glk-badge>` | Content | `variant`, `interactive`, `selected`, `size`, `tone` | default | `glk-click` (only when interactive) |
| `<glk-empty>` | Content | `title`, `text` | default (icon), `action` | — |
| `<glk-code>` | Content | `caption`, `copy`, `copy-label`, `copied-label`, `wrap`, `max-height`, `inline`, `language` | default (the text, or a `<pre>`) | `glk-copy`, `glk-error` |
| `<glk-distribution>` | Content | `parts`, `label`, `colored`, `max-parts`, `other-label`, `variant`, `interactive`, `part-label`, `size`, `locale` | — | `glk-part` |
| `<glk-meter>` | Content | `value`, `min`, `max`, `label`, `value-text`, `tone`, `size`, `locale` | — | — |
| `<glk-columns>` | Content | `values`, `current`, `period-labels`, `max`, `axis`, `interactive`, `label`, `current-label`, `column-label`, `locale` | — | `glk-column` |
| `<glk-segmented>` | Forms | `options`, `value`, `full`, `overflow` (`menu` since 1.43.0), `more-label`, `more-badge`, `inherited`, `droplet`, `icon-only`, `icon-style`, `tooltip-placement`, `size`, `busy`, `label`, `name` | `icon-<value>` | `glk-change` |
| `<glk-steps>` | Navigation | `steps` (JSON with states since 1.35.0), `current`, `label`, `done-label` | — | — |
| `<glk-sheet>` | Feedback | `open`, `inline`, `title`, `label`, `dismissible`, `close-label`, `placement`, `modeless`, `contained`, `initial-focus` | default, `actions`, `eyebrow`, `leading`, `trailing` | `glk-open`, `glk-close`, `glk-closed` (not bubbling since 1.35.0) |
| `<glk-date-strip>` | Navigation | `start`, `days`, `value`, `today`, `marks`, `locale`, `label` | — | `glk-change` |
| `<glk-calendar>` | Forms | `month`, `value`, `today`, `min`, `max`, `marks`, `locale`, `week-start`, `label`, `name`, `range`, `presets`, `preset-labels` | `presets` | `glk-change`, `glk-month` |
| `<glk-image-picker>` | Forms | `src`, `label`, `hint`, `round`, `max`, `type`, `quality`, `accept` | — | `glk-change`, `glk-error` |
| `<glk-file-picker>` | Forms | `label`, `hint`, `accept`, `multiple`, `state`, `message`, `progress`, `choose-label`, `retry-label`, `files-label`, `skipped-label`, `disabled`, `locale` | `icon`, `message` | `glk-change`, `glk-reject` |
| `<glk-chip-field>` | Forms | `label`, `name`, `value`, `options`, `kind`, `multiple`, `free`, `fold`, `max-rows`, `filter`, `loading`, `placeholder`, `hint`, `error`, `required`, `readonly`, `disabled` | `icon`, `empty`, `footer`, `label-end` | `glk-input`, `glk-change`, `glk-chip` |
| `<glk-card>` | Content | `glow`, `fill`, `nested` | default | — |
| `<glk-divider>` | Content | — | — | — |
| `<glk-status>` | Content | `message`, `tone`, `size` | default (message, since 1.35.0), `icon`, `action` | — |
| `<glk-title>` | Content | — | default | — |
| `<glk-button>` | Buttons | `variant`, `size`, `disabled`, `busy`, `type` | default | `glk-click` |
| `<glk-theme-toggle>` | Buttons | `mode`, `label`, `light-label`, `dark-label`, `auto-label`, `storage-key`, `disabled` | — | `glk-change` |
| `<glk-checkbox>` | Forms | `label`, `checked`, `disabled`, `busy`, `name`, `value`, `required`, `label-hidden`, `label-position`, `indeterminate`, `inherited`, `state`, `on-media` | — | `glk-change` |
| `<glk-input>` | Forms | `label`, `type`, `placeholder`, `hint`, `error`, `disabled`, `readonly`, `required`, `name`, `value`, `min`, `max`, `step`, `minlength`, `maxlength`, `pattern`, `autocomplete`, `inputmode`, `reveal`, `copy`, `mask`, `locked` | `prefix`, `suffix`, `label-end`, `reason` | `glk-input`, `glk-change`, `glk-reveal`, `glk-copy` |
| `<glk-radio>` | Forms | `label`, `name`, `value`, `checked`, `disabled`, `busy`, `required`, `label-hidden`, `label-position`, `on-media` | — | `glk-change` |
| `<glk-range>` | Forms | `label`, `min`, `max`, `value`, `step`, `unit`, `name`, `disabled`, `busy` | — | `glk-input`, `glk-change` |
| `<glk-search>` | Forms | `placeholder`, `label`, `value`, `name`, `disabled` | — | `glk-input`, `glk-change` |
| `<glk-select>` | Forms | `label`, `name`, `value`, `placeholder`, `disabled`, `busy`, `required` | default (`<option>`), `label-end` | `glk-change` |
| `<glk-textarea>` | Forms | `label`, `rows`, `placeholder`, `hint`, `name`, `value`, `disabled`, `readonly`, `required`, `counter` | `label-end`, `actions`, `hint`, `reference` | `glk-input`, `glk-change` |
| `<glk-toggle>` | Forms | `label`, `checked`, `disabled`, `busy`, `name`, `value`, `required`, `label-hidden`, `label-position` | — | `glk-change` |
| `<glk-modal>` | Feedback | `open`, `title`, `variant`, `close-label` | default, `actions`, `meta`, `head-actions` | `glk-open`, `glk-close`, `glk-closed` |
| `<glk-popover>` | Feedback | `open`, `placement` | `trigger`, default | `glk-open`, `glk-close`, `glk-closed` |
| `<glk-tooltip>` | Feedback | `for`, `placement`, `show-delay`, `as-label` | default (text), `trigger` | — |
| `<glk-menu>` | Feedback | `open`, `placement`, `columns` | `trigger`, default (items) | `glk-select` (cancelable), `glk-open`, `glk-close`, `glk-closed` |
| `<glk-menu-item>` | Feedback | `value`, `type`, `checked`, `disabled`, `variant`, `tile` | default (label), `icon`, `trailing` | — |
| `<glk-menu-separator>` | Feedback | — | — | — |
| `<glk-menu-group>` | Feedback | `label` | default (items) | — |
| `<glk-progress>` | Feedback | `value`, `max`, `value-text`, `label`, `variant`, `size`, `tinted` | — | — |
| `<glk-toast>` | Feedback | `message`, `variant`, `placement`, `duration`, `visible`, `action-label`, `action-value`, `dismissible`, `close-label` | `icon` | `glk-action`, `glk-close`, `glk-dismiss`, `glk-closed` |
| `<glk-accordion>` | Containers | — | default | — |
| `<glk-accordion-item>` | Containers | `title`, `open` | default | `glk-toggle` |
| `<glk-list>` | Containers | `header`, `flush`, `bare`, `pill`, `grid`, `cards`, `stack-below`, `sortable`, `group`, `handle`, `drop`, `drop-label`, `collapsible`, `collapsed`, `count`, `mouse`, `actions`, `menu` | default | `glk-sort-start`, `glk-sort-over`, `glk-sort`, `glk-sort-cancel` (when sortable), `glk-toggle` (when collapsible) |
| `<glk-list-item>` | Containers | `title`, `subtitle`, `interactive`, `selected`, `center`, `leading-lg`, `wrap`, `detail`, `variant`, `container`, `no-drag`, `handle`, `mouse`, `actions`, `menu` | `leading`, `trailing`, `handle`, `title-trailing`, `extra`, `start`, `end` (`<glk-swipe-action>`) | `glk-click` (when interactive), `glk-swipe` (cancelable), `glk-swiped` (with an action) |
| `<glk-swipe>` | Containers | `mouse`, `actions`, `menu`, `disabled` | default (the row), `start`, `end` (`<glk-swipe-action>`) | `glk-swipe` (cancelable), `glk-swiped` |
| `<glk-swipe-action>` | Containers | `slot`, `value`, `label`, `tone`, `stays`, `disabled` | default (icon) | — |
| `<glk-tree>` | Containers | `label`, `selection`, `sortable`, `group` | default (`<glk-tree-item>`) | `glk-tree-toggle`, `glk-tree-select`, `glk-tree-load`, `glk-sort-*` |
| `<glk-tree-item>` | Containers | `label`, `value`, `expanded`, `selected`, `disabled`, `has-children`, `load-error`, `container`, `no-drag` | default (child items), `icon`, `trailing`, `handle` | — |
| `<glk-table>` | Containers | `sort` (a list since 1.43.0), `direction`, `sticky-header`, `sticky-footer`, `list-below`, `sticky-first`, `selectable`, `select-label`, `select-all-label`, `rank-label`, `current` | default (`<table>`), `empty` | `glk-table-sort` (cancelable), `glk-table-select` |
| `<glk-month>` | Containers | `month`, `view`, `today`, `items`, `max-items`, `locale`, `week-start`, `label`, `labels`, `list-below`, `switch-hidden`, `bare` | `meta`, `head-actions`, `foot`, `empty`, `YYYY-MM-DD` | `glk-day`, `glk-item`, `glk-more`, `glk-month`, `glk-view` |
| `<glk-split>` | Containers | `rail-below`, `aside-below`, `aside-bottom-below`, `aside-narrow-below`, `cap`, `rail-label`, `aside-label`, `close-label`, `aside-open` | `rail`, `rail-foot`, `rail-button-label`, `head`, default, `aside-head`, `aside`, `aside-foot` | `glk-split-layout`, `glk-split-aside` |

---

## 8. Framework Integration

GlassKit Elements are standards-compliant Custom Elements. They work in every major framework:

**Properties set early are kept (since 1.22.0).** Frameworks bind values as properties right after creating an element — before it is connected, and sometimes before the bundle has even defined it. A property set before the element rendered waits for it (`value`, `checked` and the rest no longer throw), and one set before the class was defined, which lands on the instance and hides the setter, is taken over through the setter on first connect.

### Vanilla HTML / JS

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@jungherz-de/glasskit-elements/dist/glasskit-elements.esm.js"></script>
<glk-button variant="primary" onclick="alert('clicked')">Click</glk-button>
```

### React

```jsx
import '@jungherz-de/glasskit-elements';

function App() {
  return (
    <glk-input
      label="Name"
      value={name}
      onGlkInput={(e) => setName(e.detail.value)}
    />
  );
}
```

For React 18, custom-event listeners use the lowercase `onglkchange` form, or attach manually via `ref` + `addEventListener`. React 19 supports `onGlkChange`-style camelCase directly.

### Vue 3

```vue
<template>
  <glk-input
    label="Name"
    :value="name"
    @glk-input="e => name = e.detail.value"
  />
</template>

<script setup>
import '@jungherz-de/glasskit-elements';
import { ref } from 'vue';
const name = ref('');
</script>
```

### Svelte

```svelte
<script>
  import '@jungherz-de/glasskit-elements';
  let name = '';
</script>

<glk-input
  label="Name"
  value={name}
  on:glk-input={e => name = e.detail.value}
/>
```

### Hybrids — our recommendation for applications

Section 0 has it all: `moving.js`, a whole application to start from, the router. In short:

```js
import { define, html } from 'hybrids';
import '@jungherz-de/glasskit-elements';
import { move, moving } from './moving.js';

define({
  tag: 'my-app',
  open: '',
  render: { shadow: false, value: (host) => html`<div class="glass-bg"><main>${host.open ? detail(host) : list(host)}</main></div>`.use(moving) },
});
// in a handler: move('open', { area: main, card: row, then: main }); host.open = id;
```

Events of the elements go into templates as they are named: `onglk-change="${save}"`, `onglk-swiped="${gone}"`. Key the rows of a list, `.key(id)`. An attribute that may be missing takes `null`.

### lit-html

```js
import { html } from 'lit-html';
import '@jungherz-de/glasskit-elements';

const template = (items) => html`
  <glk-list>
    ${items.map(item => html`
      <glk-list-item title=${item.title} subtitle=${item.subtitle} ?interactive=${true}>
        ${item.icon ? html`<svg slot="leading">...</svg>` : ''}
      </glk-list-item>
    `)}
  </glk-list>
`;
```

Framework-safe note: `<glk-list>` and `<glk-list-item>` use pure slot projection — no child cloning — so lit-html parts, Hybrids templates, and React virtual-DOM bindings stay intact across re-renders.

### SSR

GlassKit Elements are currently **client-side only** — they rely on `document.documentElement`, `adoptedStyleSheets`, and `ElementInternals` which are unavailable during server-side rendering. In SSR frameworks (Next.js, Nuxt, SvelteKit, Astro), use client-only directives or dynamic imports to defer hydration.

---

## 9. Custom Theming

Theming works identically to GlassKit CSS — define custom-property overrides in your global stylesheet; they pass through shadow boundaries automatically:

```css
:root {
  --gl-color-primary:      #007AFF;
  --gl-color-primary-dark: #0055CC;
  --gl-color-primary-mid:  #0066E0;

  --gl-border-warm:        rgba(0, 122, 255, 0.35);

  --gl-shadow-btn-primary: 0 6px 24px rgba(0, 100, 220, 0.35),
                            0 2px 8px rgba(0, 0, 0, 0.15);
}
```

**Focus marks (GlassKit 1.40.0).** Every element shows where the keyboard is, in one solid colour, `--gl-focus-ring`; GlassKit's orange reads 3:1 or more on the page and on glass. It follows the brand, so a rebrand needs nothing here, unless a darker brand falls short on the brightest glass, a glow card in the middle of the page in dark mode: measure it there. `<glk-button>`, `<glk-pill>` and the actions of `<glk-modal>` draw an outline, the other elements a 2px ring. A colour of your own goes into `--gl-focus-ring`, solid, set for each theme: `:root` matches the light theme too. Never put a tint into `--gl-border-focus` or `--gl-shadow-focus`: it stays what it is and falls below 3:1. A rule of the page does not reach these marks in the shadow roots, so an outline of its own for `:focus-visible` does nothing on the elements. In forced colors every element shows an outline in the text colour.

**Controls on glass (GlassKit 1.42.0).** Each pane of glass adds white over what lies below it, and in dark mode the controls on a card on a card fell to 2.0 to 2.7:1. A card now gives the controls on it what a modal and a sheet give theirs: the segmented track and the tertiary button in `--gl-dialog-well`, the neutral badge and (since GlassKit 1.48.0) the fields in the well too, the tinted badges on `--gl-dialog-scrim` (black 40 %), no blur of their own. Glass on glass — a card in a card, a modal or a sheet, a `glow` card, a card marked `nested` (3.6) — takes deeper values: `--gl-nested-well` (black 28 %), the chosen segmented option on `--gl-nested-raised`, the tinted badges on `--gl-nested-scrim`, the labels in `--gl-nested-control-text`. Everywhere the labels of segmented options that are not chosen, of tertiary buttons and of a list header that folds take `--gl-color-control-text`, the text at 85 % in dark mode. Light mode changes only the scrims, white 50 %. GlassKit sets these values on its cards, modals and sheets through hooks, which a pane of the page's own glass can set for the controls on it: `--gl-ctx-segmented-bg`, `--gl-ctx-segmented-active-bg`, `--gl-ctx-btn-tertiary-bg`, `--gl-ctx-badge-bg`, `--gl-ctx-state-scrim`, `--gl-ctx-control-text`, `--gl-ctx-control-backdrop`, since GlassKit 1.48.0 `--gl-ctx-field-bg`, `--gl-ctx-primary-text` and `--gl-ctx-error-text`; a card on such a pane takes `nested`. Never lighten these controls by hand on a card; mark the card. Since GlassKit 1.42.1 an accordion's item, a list and its tiles, the rows of a table as cards, a popover, a menu and a text area's box give their controls the same values, and each glass surface marks what lies in it with `--gl-in-glass-*`, so that glass within takes the nested ones, through slots and shadow roots. What floats dims the page under it instead (3.3, Over any content).

See the class-based [GlassKit CSS `SKILL.md`](https://github.com/JUNGHERZ/GlassKit/blob/main/SKILL.md) Section 2 for the complete list of design tokens (colors, surfaces, borders, blur, radii, spacing, shadows, typography).

GlassKit 1.32.0's tokens reach the elements by inheritance as well: `--gl-btn-primary-bg` (the background of `<glk-button variant="primary">`) and `--gl-color-primary-fill` (the chosen day of `<glk-date-strip>` and `<glk-calendar>`, the current step of `<glk-steps>`) darken the accent fills for white text with AA without touching the brand colour, and the dot of `<glk-radio>` follows `--gl-color-on-primary`; the drop's `--gl-droplet-*` timing; `--gl-tab-bar-rail-width`, `--gl-tab-bar-badge-room`; `--gl-tooltip-max-width`, `-bg`, `-color`, `-offset`; `--gl-tree-indent`, `--gl-tree-row-height`; `--gl-flash-color` (the flash of `highlight()`); `--gl-breadcrumbs-crumb-width`; `--gl-sort-duration`, `--gl-sort-easing`; `--gl-table-cell-padding`, `-header-padding`, `-max-height`, `-header-bg`. The recipe for the accent fills, with the measured ratios, is in GlassKit's SKILL.md, section 2.

GlassKit 1.33.0 adds, by inheritance as well: `--gl-tab-bar-icon-size`, `--gl-tab-bar-item-radius`, `--gl-tab-bar-active-weight`, `--gl-tab-bar-rail-item-height`, `--gl-tab-bar-floating-inset`, `--gl-tab-bar-rail-radius` (the tab bar and its rail), `--gl-badge-md-height` (`<glk-badge size="md">`).

GlassKit 1.42.0 adds, by inheritance as well: `--gl-pill-size` (`<glk-pill>` and `<glk-theme-toggle>`, 46px, 40px compact); `--gl-segmented-padding`, `--gl-segmented-item-padding`, `--gl-segmented-icon-item-size` (`<glk-segmented>`, set smaller by `size="sm"` and the compact density); `--gl-badge-tone` (`<glk-badge tone>`); `--gl-menu-max-width`, `--gl-menu-icon-size`, `--gl-menu-icon-tile-size`, `--gl-menu-item-tone` and `--gl-tone-lift`, which lifts a tone towards white in dark mode (`<glk-menu columns>`, `tile`); `--gl-table-sticky-bg`, `--gl-table-select-width`, `--gl-table-selected-bg` (`<glk-table sticky-first selectable>`); `--gl-sort-empty-min-height` (an empty list of a group while a drag is on); `--gl-toast-ground`, `--gl-toast-bg` (`<glk-toast>`); and the values of controls on glass above.

GlassKit 1.45.0 adds, by inheritance as well: `--gl-float-ground`, a ground of your own under the glass of everything that floats, on the page or on one element, and `--gl-tab-bar-ground` for the bar alone (unset there is none since 1.46.0); `--gl-selected-bg` and `--gl-selected-shadow`, the surface and the rim of what is chosen in the dark theme — the selected `<glk-list-item>` and `<glk-tree-item>`, the active row of a sidebar `<glk-tab-bar>`; `[data-theme="dark"] { --gl-selected-bg: initial; --gl-selected-shadow: initial; }` brings back the raised glass of before —, `--gl-color-text-muted-on-glass`, the muted text of list and tree rows on glass, `--gl-ground-opacity` (how opaque a table's sticky parts are) and `--gl-droplet-saturate`.

GlassKit 1.48.0 adds, by inheritance as well: `--gl-pane-dim` and `--gl-pane-dim-deep`, what the glass at rest does to the page behind it in the dark theme (3.6); since 1.48.1 `--gl-pane-edge`, the light along the edge of that glass and the shade around it, two layers of its `box-shadow`, and `--gl-card-glow-edge`, the light along the upper edge of a `glow` card; `--gl-nested-white`, `--gl-nested-shade`, `--gl-nested-dim` and, since 1.48.1, `--gl-nested-shadow`, a pane on other glass; `--gl-color-error-on-glass`, red as text in the dark theme (`<glk-list-item variant="danger">`, the error below a field, a counter past its limit, the red action of a `<glk-modal>`), unset in the light one. `--gl-color-primary-on-glass`, the accent as text, has 55 % white and stands on the page too; `--gl-placeholder` is the muted text; `--gl-sheet-glow-top` is where the glow of a `<glk-sheet inline>` starts, `--gl-segmented-raised` the chosen option of a `<glk-segmented>` right on the page, both in the dark theme alone; `--gl-split-scrim` is unset, a ground of your own under the panes of a `<glk-split>`.

GlassKit 1.50.0 adds, by inheritance as well: `--gl-placeholder-on-glass` and `--gl-nested-placeholder`, the paler placeholder of a field on glass in the dark theme — each `<glk-card>`, `<glk-sheet>` and other glass sets `--gl-placeholder` to it for what lies in it; `--gl-btn-danger-tint`, `-tint-hover`, `-border` and `-color` (`<glk-button variant="danger">`); `--gl-busy-delay` (150ms); `--gl-gloss-segmented`, the light in the drop of a `<glk-segmented droplet>` in the dark theme; `--gl-selected-light` and the tokens of a chosen table row (3.36).

---

## 10. Architecture Notes

| Concept | Location |
|---|---|
| Base class | `src/base.js` → `GlkElement`, `GlkFormElement` |
| Theme sync | Single module-level `MutationObserver` in `base.js` |
| Adopted stylesheets | `componentsSheet` (from `@jungherz-de/glasskit/glasskit-styles.js`) + module-level `hostSheet` / `inlineHostSheet` (they also set `color-scheme` per theme) + an element's own `hostStyles` |
| Per-component structure | One `.js` file per element in `src/components/{category}/glk-{name}.js` |
| Barrel | `src/index.js` — exports and registers all 58 elements, and exports `GlkElement` / `GlkFormElement` (since 1.14.0), `setWords` (since 1.45.0), `transition` and `setHaptics` (since 1.52.0) |
| Words and language | `src/words.js` — the English words, `setWords()` and the language of an element (since 1.45.0); an entry of its own, `@jungherz-de/glasskit-elements/words.js` |
| Views that move | `src/transition.js` — `transition()` and `prepare()`; the look is section 35i of GlassKit. `src/haptics.js` — `setHaptics()`. Entries of their own, `@jungherz-de/glasskit-elements/transition.js` and `/haptics.js`; every copy of the library on a page shares one state (since 1.52.0) |
| Shared behaviour | `src/overlay.js` — panels in the top layer, their placement and the tooltip's behaviour (`<glk-popover>`, `<glk-tooltip>`, `<glk-menu>`, the rail's labels, the "…" crumb); `src/top-dialog.js` — which modal dialog is on top, for what has to work above it (`<glk-toast>`, since 1.50.0); `src/sortable.js` — drag and drop for `<glk-list>`, `<glk-tree>` and `<glk-breadcrumbs>` (since 1.32.0); `src/swipe.js` — the gesture of a swiped row (`<glk-swipe>`, `<glk-list-item>`; since 1.51.0) |
| Build | Rollup → IIFE (`glasskit-elements.js`), minified IIFE, ESM (`glasskit-elements.esm.js`), and per-element ESM in `dist/components/` with `base.js`, `words.js`, `transition.js` and `haptics.js` as stable entries and the shared modules in `dist/components/shared/` |

Each element is a subclass of `GlkElement` (or `GlkFormElement` for form controls) and follows a consistent lifecycle:

1. `constructor()` — attach open shadow (`delegatesFocus` for elements built around one field or button), adopt GlassKit stylesheet + host display sheet
2. `connectedCallback()` — create theme wrapper, call `render()`, call `setupEvents()`, register for global theme sync
3. `render()` — build shadow DOM tree (override per component)
4. `setupEvents()` — attach DOM listeners (override per component)
5. `attributeChangedCallback()` — call `onAttributeChanged()` (override per component)
6. `disconnectedCallback()` — unregister, call `teardownEvents()`

The `GlkFormElement` subclass adds `ElementInternals` for native form participation via `this.setFormValue(value)`, plus `formResetCallback` → `resetValue()` and `formStateRestoreCallback` → `restoreValue()`. Since 1.20.0 it mirrors the validity of the native field returned by `get _validityField()` onto the host (`syncValidity()`, run after every `setFormValue()` and attribute change); `<glk-radio>` overrides it with the group's verdict.

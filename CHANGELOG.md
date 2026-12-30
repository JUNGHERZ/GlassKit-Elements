# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.52.1] – 2026-12-30

Versions stay aligned with GlassKit at 1.52.1, which this release is built against (peer dependency `>=1.52.1`). An application that uses `transition('resize')` takes both updates.

### Fixed

- **`transition('resize')` no longer lights up the parts of a layout (GlassKit 1.52.1).** While a sidebar folded or a pane came and went, each part shone about twice as bright in Safari, in Firefox and in some versions of Chrome, for as long as it moved: 205 of 255 where 94 is right, on an iPhone with iOS 27. One picture fades into the other now, in every browser.
- **The title grows beside a list that is only hidden, too.** `transition('open')` and `transition('close')` read the size of the title off the first `data-glk-part="title"` they found, also where that one was not in sight. A page that keeps its list with `display: none` beside the open mail had its title change size in one step. It is read off the title that travels now, the first in sight, as the names are.
- **An app on the home screen of an iPhone or iPad is as high as the screen (GlassKit 1.52.1).** Under a translucent status bar an app shell of `height: 100dvh`, whose content a script draws, ended 62px above the lower edge on an iPhone 17 and 32px on an iPad mini, and a `<glk-tab-dock>` stood that much too high. A `height: 100vh` of a page's own for `@media (display-mode: standalone)` can go.
- **The example application in `SKILL.md` is complete.** It came without its page: GlassKit's stylesheet and the few lines of layout were missing, so `.glass-bg` had no look and the sidebar no column. The minimal template loads the stylesheet as well.

### Documentation

- **On the home screen:** what an application needs in its head, what GlassKit does by itself, and the room a header needs under the blur of iOS 27.
- **A card that grows,** as a message in a conversation does: `resize` with the cards one by one as `parts`, and those below move along.

Two more tests in the browser, in each of Chromium, WebKit and Firefox: one for the title, one for the two pictures of a part, which fails with GlassKit 1.52.0.

## [1.52.0] – 2026-12-30

Versions stay aligned with GlassKit at 1.52.0, which this release is built against (peer dependency `>=1.52.0`).

### Added

- **`transition()`, views that move, in one line and whatever draws the page.** `transition(kind, update, options)` changes a view with the browser's View Transitions: `rise` for another area, `forward` and `back` for in and out again, `open` and `close` for a row that grows into what it opens and folds back into its place, `resize` for a layout whose parts change, a sidebar that folds, a pane that comes and goes, `fade` for another theme. What carries the same `data-glk-part` in both views, an avatar, a heading, travels along, and the title of a `<glk-list-item>` does so by itself. `area` takes several at once, a list and the letter beside it. An entry of its own, `@jungherz-de/glasskit-elements/transition.js`, 6 KB packed and without an element; in the bundles it is `transition`. ([#135](https://github.com/JUNGHERZ/GlassKit-Elements/issues/135))
  - **It takes care of what goes wrong with the plain call.** Only what moves becomes a picture, so the rest of the page stands still and takes clicks. Whoever is faster than the motion gets the next view at once, and the last word stays the last. A finger that lands while the list comes back ends the motion, and the tap hits. The motion is held until the browser has painted both views, 50 to 150ms on a phone, else it has lost its beginning. Where a row is gone by then or out of sight, the view leaves sideways. Nothing stays behind, no name, no style, no attribute.
  - **The glass stays glass.** In the pictures of a transition glass sees only what is in the picture with it, and turned clear for a third of a second. What moves takes the ground of the page along now, `.glass-bg` around it with its colours or its photo, and layers with the class `glass-ground`.
  - **`prepare()` is its first half,** for a framework that starts the transition itself. With the router of Hybrids the way in and the way back need no line at all, only the class `glass-view`; for rows that grow and sidebars that fold the docs have the twenty lines that connect the two.
  - **Without View Transitions** (before Chrome 111, Safari 18 and Firefox 144), with `prefers-reduced-motion` and in a tab nobody sees the page changes at once.
- **`menu.showAt(where, { label, first })` opens a `<glk-menu>` at a point,** at an event, an `{ x, y }` of the window or an element: a context menu. It grows from there, stays in the window, goes along when the page scrolls, and gives the focus back to what had it. `menu.source` is what it was opened at. Such a menu needs no button.
- **`menu="<id>"` on a `<glk-list>`, a `<glk-list-item>` or a `<glk-swipe>`** opens a menu of the page's own for a row: on a right click, on the context menu key and under a finger that rests on it, beside swipe actions or without them.
- **A row gives way under a finger that rests on it,** comes up again with its menu, and the rows beside it step back. Until now nothing told whoever rested on a row that something was coming. `<glk-swipe>` carries `data-lifted` meanwhile, for a page that lets its other rows step back.
- **`setHaptics()`: what a finger feels.** A long press that takes hold and a swipe that counts from now on give a tick, on Android, where the browser can. A page in a container hands in the phone's own haptics, on an iPhone too. An entry of its own, `/haptics.js`.
- **`glk-closed` on `<glk-menu>`, `<glk-popover>` and `<glk-toast>`,** once one has faded out, however it was closed, as `<glk-modal>` and `<glk-sheet>` have it: a page that draws from its state takes it away then, without a timer.
- **`<glk-toast placement="bottom">`,** for a page whose tools lie at the top, where a toast with an action covered them. `--gl-toast-bottom` is the distance.
- **`<glk-theme-toggle>` blends the page over** from one theme to the other. `glk-change` comes once `data-theme` has changed, as before, now in the next frame.
- **A new website:** the start page plays one app on every device, has a workbench with seven example apps, their code and their events, and a page to try all 58 elements. The docs read in the light theme as in the dark one, have a search (<kbd>⌘K</kbd>) and a section on motion to try. `SKILL.md` begins with how to build an application: with Hybrids, and with views that move, and has a whole one to start from.
- **Tests in the browser** for all of this, `test/views.spec.js`, 40 in each of Chromium, WebKit and Firefox.

### Changed

- **A click into an `<iframe>` closes an open `<glk-menu>`, a `<glk-popover>` and the "+2" list of a `<glk-month>`,** as a click elsewhere on the page does. The page never hears of such a click, and a menu stayed open over a preview or a mail.

### Fixed

- **A menu or a popover that comes into the page already open is in its place with the first frame.** It was placed before it had its size, and stood wrong for a moment.
- **The shadow of an avatar in a list row is round.** The large leading box cut it off square.
- **After a long press the click of the finger that lets go chooses nothing** in the menu that has just opened under it.

### Compatibility

- **`<glk-theme-toggle>` changes `data-theme` in the next frame,** no longer within the click. A test that reads it right after waits for `glk-change`, or asks for less motion.
- **In a test that emulates `prefers-reduced-motion` every view changes at once.** With motion, wait until `<html>` has no `data-glass-view`.
- **Where a project has view transitions of its own,** `transition()` leaves them alone and changes the page at once while one runs.
- **No element looks different** in any state it had before.

## [1.51.0] – 2026-12-30

Versions stay aligned with GlassKit at 1.51.0, which this release is built against (peer dependency `>=1.51.0`).

### Added

- **A list row uncovers an action when it is swiped, as in mail and task lists.** `<glk-swipe-action slot="start">` and `slot="end"` go right into a `<glk-list-item>`, or into a `<glk-swipe>` around any other row, with an icon, a `label`, a `value` and a `tone`. Beside the row a field of tinted glass comes out; from the point on where letting go does it, it takes its full colour. `glk-swipe` `{ side, value }` is cancelable and comes before anything leaves, `glk-swiped` once the row is out of sight and its place has closed: there the page takes the row out, the element removes no node. With `stays` the row springs back. ([#134](https://github.com/JUNGHERZ/GlassKit-Elements/issues/134))
  - **The gesture:** settled in the first 10px, so a finger that moves along scrolls the page. It counts from 30 % of the row's width on, 84px at least and 132px at most, by distance alone. The first 24px at the screen's edge stay the browser's way back, letting go clicks nothing, a second finger is ignored, and a slider or a text field in the row keeps the finger. While the page is zoomed in the finger pans it, and nothing is swiped.
  - **No action is lost:** every motion ends by the clock as well, so it counts in a tab nobody sees, and also when a render moves the row's node on its way out.
  - **`actions="menu"`** puts the same actions in a menu too, on a right click, on the context menu key and under a finger that rests on the row: a gesture must not be the only way (WCAG 2.5.1 and 2.5.7). `swipe(side)` does what a swipe does, for a button of the page's own.
  - **`mouse`** lets a mouse swipe as well, on a row or on the `<glk-list>` for all of them. In a `sortable` list the mouse goes on sorting, and a resting finger lifts the row; a swipe before that swipes.
  - **A thousand list rows with two actions each** are built and laid out in 70, 122 and 142ms in Chromium, WebKit and Firefox, 9 to 18ms more than without: the actions have no shadow root until they show, and what a swipe takes is made for a row once somebody touches it.
- **`setWords()` knows `actions`,** the name of that menu.
- **Tokens of GlassKit 1.51.0 that reach the elements by inheritance:** `--gl-swipe-gap`, `-radius`, `-inset-block`, `-inset-inline`, `-icon-size`, `-label-width`, the full colours `--gl-swipe-primary`, `-success`, `-warning`, `-error`, `-info`, and `--gl-gloss-swipe`. `--gl-swipe-duration` and `--gl-swipe-easing` time the motion.

### Fixed

- **What opens at the window's edge keeps clear of the safe areas.** In a web app on the home screen, with `viewport-fit=cover`, the head of a `<glk-sheet>` at a side lay under the status bar, and so did the title of a `<glk-modal>` taller than the window and the upper edge of a `<glk-toast>` (GlassKit 1.51.0). A `<glk-menu>`, a `<glk-popover>`, a `<glk-tooltip>` and the folded levels of `<glk-breadcrumbs>` kept 8px from the window's edges and nothing more: a long menu that opened upwards had its first items under the clock. Now the larger of the two counts at each edge. ([GlassKit #69](https://github.com/JUNGHERZ/GlassKit/issues/69))
- **A menu or a popover that fits neither above nor below its button stays in the window** and lies over the button instead; its end was cut off, 62px of a menu with fourteen items in a window of 874px.

### Compatibility

- **`<glk-swipe>` does not go between a `<glk-list>` and its items:** the list looks for `<glk-list-item>` children, and the item takes the actions itself.
- **Key the rows by their record,** as with every list whose rows move. A row that is still there 150ms after `glk-swiped` comes back into view.
- **Workarounds can go:** a swipe of your own on list rows, `--gl-sheet-side-inset-block-start: max(16px, env(safe-area-inset-top))`.
- **Nothing changes in a list without a `<glk-swipe-action>`,** nor in a window without a safe area.

## [1.50.0] – 2026-12-27

Versions stay aligned with GlassKit at 1.50.0, which this release is built against (peer dependency `>=1.50.0`).

### Added

- **`<glk-button variant="danger">`** for what deletes, GlassKit 1.50.0's `.glass-btn--danger`: glass tinted in the error colour. A `<glk-list-item>` and a `<glk-menu-item>` had it, a button did not. ([#131](https://github.com/JUNGHERZ/GlassKit-Elements/issues/131))
- **`pill` on `<glk-list>`** gives hover, press and the keyboard's ring the shape of the chosen row also in a list without one. A navigation with headings is a list per group, and only the group that held the chosen row had that shape. ([#133](https://github.com/JUNGHERZ/GlassKit-Elements/issues/133))
- **Tokens of GlassKit 1.50.0 that reach the elements by inheritance:** `--gl-btn-danger-*`, `--gl-busy-delay`, `--gl-placeholder-on-glass`, `--gl-nested-placeholder`, `--gl-gloss-segmented` and `--gl-table-selected-border`, `-inset`, `-radius`.

### Changed

- **A `<glk-button>` with a `variant` it does not know says so in the console,** once for each name. It stays plain, as before. ([#131](https://github.com/JUNGHERZ/GlassKit-Elements/issues/131))
- **The chosen row of a `<glk-table>` is glass (GlassKit 1.50.0),** `selected` and `current` alike: smoked in the dark theme, raised in the light one, as in a `<glk-list>` and a `<glk-tree>`. It was tinted in the accent from edge to edge. ([GlassKit #62](https://github.com/JUNGHERZ/GlassKit/issues/62))
- **In the dark theme an empty field on a card no longer looks filled in (GlassKit 1.50.0):** its placeholder is a step paler there. ([GlassKit #67](https://github.com/JUNGHERZ/GlassKit/issues/67))
- **The ring of a busy `<glk-button>` waits 150ms,** the one of an icon in it too, and so do those of a `<glk-modal>`'s actions and of a `<glk-segmented>`: an answer that comes sooner moves no label. ([GlassKit #66](https://github.com/JUNGHERZ/GlassKit/issues/66))

### Fixed

- **A `<glk-toast>` works above an open `<glk-sheet>` or `<glk-modal>`.** All that lies outside a modal dialog is inert, in the top layer too: no screen reader heard "That name is taken", the action and the × took neither a click nor Tab, and the click went through to the overlay, which closed the sheet and took what had been typed along. The toast shows in the dialog now, in the one on top, a `<dialog>` of the page's own included, and goes back when it closes, without being gone for a frame. The element itself stays where the page put it, so a framework finds its node in place. Escape on the toast closes the toast and not the dialog. ([#130](https://github.com/JUNGHERZ/GlassKit-Elements/issues/130))
- **A `<glk-toast>` with an action and a `duration` goes away in Safari as well** once its action was clicked. It asked for `:hover`, which is still true there when the pointer leaves a toast that has just been hidden, and waited for good; no later message went away either, and `glk-dismiss` never came. The pointer and the focus are two marks now, set by their events. ([#132](https://github.com/JUNGHERZ/GlassKit-Elements/issues/132))
- **Labels that fell below 4.5:1 in the dark theme (GlassKit 1.50.0):** the chosen option of a `<glk-segmented droplet>`, the initials of a `<glk-avatar>` and the weekday of a `<glk-date-strip>` on a `<glk-card>`, the red item of a `<glk-menu>` with `data-surface="solid"`. ([GlassKit #59](https://github.com/JUNGHERZ/GlassKit/issues/59), [#60](https://github.com/JUNGHERZ/GlassKit/issues/60), [#61](https://github.com/JUNGHERZ/GlassKit/issues/61), [#63](https://github.com/JUNGHERZ/GlassKit/issues/63))
- **The wheel and the finger move the page over a `<glk-split>`, a `<glk-table sticky-header>`, a sidebar and a `<glk-chip-field>` with nothing to scroll (GlassKit 1.50.0).** Since Chrome 144 they stopped there. ([GlassKit #65](https://github.com/JUNGHERZ/GlassKit/issues/65))
- **A `<glk-modal>` taller than the window begins at its top (GlassKit 1.50.0).** Centred all the same, its title stood above the edge on a phone held sideways, where nothing scrolls. ([GlassKit #68](https://github.com/JUNGHERZ/GlassKit/issues/68))
- **A long option of a `<glk-select>` ends in an ellipsis (GlassKit 1.50.0),** but in Safari. ([GlassKit #64](https://github.com/JUNGHERZ/GlassKit/issues/64))

### Compatibility

- **What can go:** moving the toast into a sheet and back by hand, a timer of your own for a toast with an action; `variant="tertiary"` with `--gl-ctx-btn-tertiary-bg` and `--gl-ctx-control-text` in the error colour; `glk-table::part(wrap) { overscroll-behavior-y: auto; }`; `glk-modal::part(overlay) { align-items: safe center; }`; a tint and round corners of your own for the chosen row of a table.
- **While a dialog is open, the panel of a toast outside of it is not in the toast's shadow root.** A script that reaches in for `.glass-toast` keeps the node it got before. An icon in `slot="icon"` goes along as a copy where it needs no styles or ids of the page; a font's glyph or a sprite's `<use>` gives way to the built-in icon there.
- **The `::after` of the cells is GlassKit's in a table with a chosen row.**

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **The toast:** above a sheet, a modal and a native dialog, by mouse and by keyboard, shown before the dialog and in it, in a modal above a sheet, with the dialog removed and with the toast removed, 82 checks, all pass in each engine. With 1.49.0 31 of them failed in Chromium and in WebKit, 33 in Firefox.

---

## [1.49.0] – 2026-12-24

Versions stay aligned with GlassKit at 1.49.0, which this release is built against (peer dependency `>=1.49.0`).

### Added

- **`busy` on `<glk-toggle>`, `<glk-checkbox>`, `<glk-radio>`, `<glk-select>`, `<glk-range>` and `<glk-segmented>`,** as `<glk-button>` has it since 1.47.0, for a control that saves as soon as it is moved. A press, a key or `click()` changes nothing and there is no `glk-change`, so no second request goes out before the first one is through, and the control keeps the focus: from a `disabled` one the browser takes it for good. It keeps its colours too, and a small ring turns in the part that shows the value: in the thumb, around the tick, the dash or the dot, in place of a select's chevron, on the chosen option of a segmented row. It takes no room there, so nothing moves, and a box in a table shows it without a label. The native control says `aria-busy` and `aria-disabled`. The page may set the value in the meantime, back to what it was where saving failed; the form gets it as before, and Enter still sends the form. `disabled` wins where both are set. ([#127](https://github.com/JUNGHERZ/GlassKit-Elements/issues/127))
- **What rests with it:** one busy `<glk-radio>` rests its whole group, which has one value, and in a `<glk-segmented overflow="menu">` the "more" button rests with the options. A `<glk-select>` does not open; a list that is open already cannot be closed by a script, so a choice in it is taken back.
- **A token of GlassKit 1.49.0 that reaches the elements by inheritance:** `--gl-toggle-thumb-ring`, the colour of the ring in the thumb of a toggle.

### Fixed

- **A `<glk-modal>` whose actions change in the same step as `open` has the focus on the right one,** whether the page sets the actions first or `open`. It settled the focus among the actions of the question before: on "Delete" instead of the "Cancel" that was marked `autofocus`, or nowhere. One dialog can ask all the questions of a page now, without a frame to wait in between. Where the page has moved the focus itself by then it stays there, a disabled action marked `autofocus` is passed over, and a dialog that is opened again while it still fades out settles the focus as well. ([#126](https://github.com/JUNGHERZ/GlassKit-Elements/issues/126))
- **A long word breaks in more places (GlassKit 1.49.0):** in a `<glk-status>`, in the title of a `<glk-accordion-item>`, in a `<glk-empty>`, and in the label of a `<glk-toggle>`, a `<glk-checkbox>` and a `<glk-radio>`. An address or the name of a host ran out of them, and in a `<glk-sheet>` it cut off the text around it and made the sheet scroll sideways. ([GlassKit #58](https://github.com/JUNGHERZ/GlassKit/issues/58))
- **`overflow-wrap` on a `<glk-sheet>` or a `<glk-modal>` decides for its content again.** Since 1.47.0 the `break-word` of the panel stood in its way. ([GlassKit #58](https://github.com/JUNGHERZ/GlassKit/issues/58))
- **A `<glk-input>` that has shown a hint is as high without it as before.** The empty hint stayed in the field, with 8px above it. ([#128](https://github.com/JUNGHERZ/GlassKit-Elements/issues/128))
- **No more images without a name for a screen reader:** the magnifier of `<glk-search>`, the tick of `<glk-checkbox>` and the chevron of `<glk-accordion-item>` are `aria-hidden`, as the icons of the other elements are. ([#129](https://github.com/JUNGHERZ/GlassKit-Elements/issues/129))
- **The dash of a mixed `<glk-checkbox>` and the cross of a denied one stand in the middle of the box (GlassKit 1.49.0).** They stood 6px beside it.
- **Under forced colors a `<glk-toggle>` shows its thumb (GlassKit 1.49.0),** which had vanished there.

### Compatibility

- **What can go:** `disabled` on such a control for the time of a request, with the `focus()` after it, and a spinner of your own beside it; a frame waited between new actions and `modal.open = true`; `glk-status::part(message) { overflow-wrap: anywhere; }` and its siblings.
- **No box moves where every word fits.** Where one did not, the text has a line more now instead of running out. In a grid column of `1fr` or `auto` a word still counts in full: `minmax(0, 1fr)` lets it break.
- **The actions of a `<glk-modal>` are copied before it opens.** What the page has changed in them before it sets `open` is in the dialog when `glk-open` comes; it came a moment later.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **The focus of a dialog:** six changes from one question to the next, each with the actions set first and with `open` first, after the dialog had closed and while it was still fading out, and a dialog that is added open, 28 cases: with 1.48.1 the focus was on the wrong action or nowhere in every one, now it is on the right one in all.
- **Busy controls:** the six controls and a mixed box, with the mouse on the control and on its label, with every key that moves one, by dragging the slider and by `click()`: no value changes, no event comes, and the focus is where it was. On an iPhone 17 with iOS 26.3, in the simulator, a tap on a busy select or on its label opens no list.
- **Long words:** an address of 71 characters in a box of 320px ran up to 270px past its edge, in a card up to 295px; now it stays within it. A short text keeps to one line beside a long one, in a row and in a table.
- **Unchanged:** the elements' own checks for structure and behaviour pass in each engine, and on the docs, the showcase and the landing pages in both languages, at 1440×900 and at 390×844, every element keeps its box, but for the tick and the dot in the new busy examples and the hidden tick of a mixed and a denied box.

---

## [1.48.1] – 2026-12-24

Versions stay aligned with GlassKit at 1.48.1, which this release is built against (peer dependency `>=1.48.1`).

### Fixed

- **What rests on the page stands out from it again in the dark theme (GlassKit 1.48.1).** With 1.48.0 a `<glk-card>`, a `<glk-list>`, a `<glk-accordion-item>`, a `<glk-status>`, the rows of a `<glk-table>` as cards and the fields were as bright as the page beside them, and little more than an outline was left of them. They are lighter than the page now wherever their text leaves room for that, and where the page is brightest the light along their edge shows them, with a shade around it. How far they stand out, on average over `.glass-bg`, in CIEDE2000: a card 8.6, where it was 2.8 (8.4 in 1.47), one with `glow` 11.1 (2.3, 13.9), a list 6.0 (1.0, 5.3), an item of an accordion and a field 7.1 (1.4, 6.4), a status 5.8 (0.9, 5.2). ([GlassKit #57](https://github.com/JUNGHERZ/GlassKit/issues/57))
- **Text reads as in 1.48.0, 4.5:1 or more over the whole of `.glass-bg`, and the page's colours come through stronger than in 1.47:** 100 % of them under a `<glk-card>` and 97 % under one with `glow`, where 1.47 let 90 and 73 % through and 1.48.0 let 92 and 82.
- **Glass on glass is a tray in the dark theme:** a `<glk-list>` in a `<glk-card>`, a card in a card, a modal or a sheet lies a little darker in the glass around it, where it was as bright as that glass and could not be told from it.
- **A `<glk-card glow>` glows again in the dark theme,** by a light along its upper edge, which has faded where the text begins.
- **Under forced colors no glass is grey.** 1.48.0 turned the system's white grey under a card, a list or a field of the dark theme.

### Added

- **Tokens of GlassKit 1.48.1 that reach the elements by inheritance:** `--gl-pane-edge`, the light along the edge of the glass at rest and the shade around it, `--gl-card-glow-edge`, the light along the upper edge of a `glow` card, and `--gl-nested-shadow`, the shadow of glass on glass, which has none.
- **`npm run check:glass` has a third limit, how far a pane at rest stands out** from the page or from the glass it lies on, the same script as in GlassKit. With 1.48.0 it fails.

### Compatibility

- **All of it is the dark theme.** The light theme looks as it did, no box moves, and no element has a new attribute or behaves differently. The controls on glass lie in a slightly darker well, 13 % black instead of 10, on the solid and the tinted surfaces of the dark theme too.
- **A pane of a page's own,** built from `--gl-surface-1` or `-2` and `var(--gl-pane-dim)`, comes along by itself. For the light at the edge its `box-shadow` takes one more layer: `var(--gl-pane-edge, 0 0 transparent)`.
- **On a page darker than `.glass-bg` the panes are lighter than before,** on black 47 of 255 instead of 26. `[data-theme="dark"] { --gl-pane-dim: brightness(0.74) saturate(1.38); }` takes that back.
- **Over strong colours of a page's own,** brighter than `.glass-bg` is anywhere, text on a card reads a little less than in 1.48.0 on red, blue and violet (white 4.2:1 on `#e8362d`, where it was 4.8), and a little more on yellow and white; on each of them more than in 1.47. Such a page gives its cards the glass of what floats, as before: `[data-theme="dark"] { --gl-pane-dim: var(--gl-float-dim-deep); --gl-pane-dim-deep: var(--gl-float-dim-deep); }`.
- **The glass of 1.47:** the line for it has three tokens more than in the notes of 1.48.0. GlassKit's changelog has it, the figures and the rest.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **How far the panes stand out:** 18 kinds of them, twelve of each, by their pixels in Chromium at 1440×900 and at 390×844: on average within 0.5 of GlassKit's own figures.
- **Unchanged:** the elements' own checks for structure and behaviour pass in each engine, and on the docs, the showcase and the landing pages in both languages, at 1440×900 and at 390×844, every element keeps its box.

---

## [1.48.0] – 2026-12-23

Versions stay aligned with GlassKit at 1.48.0, which this release is built against (peer dependency `>=1.48.0`).

### Changed

- **The glass of what rests on the page dims it, in the dark theme (GlassKit 1.48.0).** `<glk-card>`, `<glk-list>` with its tiles and cards, `<glk-accordion-item>`, the rows of a `<glk-table>` as cards, `<glk-status>`, the fields, the panes of a `<glk-split>`, a sidebar and a rail of the `<glk-tab-bar>` that do not float, a `<glk-sheet inline>`, and a tertiary `<glk-button>` and a neutral `<glk-badge>` right on the page were white over a blurred page, so brighter than the page, and where that is brightest the text on them fell far below 4.5:1. The glass dims what lies under it now, as the glass of what floats has done since 1.46.0. Text reads 4.5:1 or more over the whole of `.glass-bg`, and nothing dark lies under the glass, so the page's colours stay: 92 % of them come through a card and 82 % one with `glow`, where it was 90 and 73 %. ([GlassKit #54](https://github.com/JUNGHERZ/GlassKit/issues/54))
- **Text in the dark theme is lighter:** muted text is white at 80 %, where it was 65; the accent as text, `<glk-list-item variant="accent">`, the value of a `<glk-range>`, a trigger, has 55 % white, on the page too; red as text, `<glk-list-item variant="danger">`, the error below a field, a counter past its limit, the red action of a `<glk-modal>`, is a light red, where it read 1.0 to 2.7:1.
- **Glass on glass is a thinner pane in the dark theme:** a `<glk-list>` in a `<glk-card>`, a card in a card. Each laid its white over the page's colour once more; now it is as bright as the pane it lies on, at any depth, and more of the colour comes through. A `<glk-card glow>` shines less at its top. Modals and sheets keep their light.
- **Two more labels read in the dark theme:** the chosen option of a `<glk-segmented>` right on the page, 4.3 → 4.7:1, and the active row of a sidebar in a card, 2.6 → 4.7:1.

### Fixed

- **Placeholders can be read (GlassKit 1.48.0).** In `<glk-input>`, `<glk-textarea>`, `<glk-search>`, `<glk-select placeholder>` and `<glk-chip-field>` they are the muted text, in both themes, 4.5:1 or more. They read 1.6 to 1.9:1. ([GlassKit #55](https://github.com/JUNGHERZ/GlassKit/issues/55))
- **A field on a card is no longer the brightest spot of it in the dark theme.** It lies in a well, as the other controls on glass do since 1.42.0, with the focus too, which the ring and the edge show. ([GlassKit #55](https://github.com/JUNGHERZ/GlassKit/issues/55))

### Added

- **Tokens of GlassKit 1.48.0 that reach the elements by inheritance:** `--gl-pane-dim` and `-dim-deep`, what the glass at rest does to the page behind it, `--gl-nested-white`, `-shade` and `-dim` for glass on glass, `--gl-sheet-glow-top` and `--gl-segmented-raised` for a sheet and a chosen option right on the page, and `--gl-color-error-on-glass`, red as text.
- **`npm run check:glass` covers what rests on the page as well,** the same script as in GlassKit: the contrast of text, accent, red, icons and placeholders on each pane over the whole of `.glass-bg`, and how much of the page's colour comes through.

### Compatibility

- **The dark theme looks different** wherever cards, lists, accordions, fields, status notes, tables as cards, split surfaces, fixed sidebars and sheets in the page stand: darker panes, the page's colours as strong as before, brighter muted text. No box moves, and no element behaves differently. In the light theme the placeholders are all that changes; the accent and red as text stay below 4.5:1 there, as they were.
- **What a project did against pale text on cards can go:** a scrim or a ground under them, `--gl-split-scrim`, muted text, placeholders and error texts in tones of its own.
- **A `backdrop-filter` of your own on `glk-card::part(card)`** takes the place of the dimming; `--gl-blur` sets the strength of the blur.
- **A page that may be bright anywhere in the dark theme,** a photo of your own: `[data-theme="dark"] { --gl-pane-dim: var(--gl-float-dim-deep); --gl-pane-dim-deep: var(--gl-float-dim-deep); }` gives its cards the glass of what floats.
- **The glass of 1.47:** `[data-theme="dark"] { --gl-pane-dim: initial; --gl-pane-dim-deep: initial; --gl-nested-white: initial; --gl-nested-shade: initial; --gl-nested-dim: initial; --gl-sheet-glow-top: initial; --gl-segmented-raised: initial; }`. GlassKit's changelog has the figures and the rest.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **Contrast:** every text of the showcase in the dark theme, by its pixels in Chromium, on the brightest part of `.glass-bg`. Of 120 kinds 42 fell below 4.5:1, seven do now, all of them as they were: white on the full accent, on the primary button, the chosen day, today and the current step, and the pale days of the month beside.
- **On an iPhone 17 with iOS 26.3,** in the simulator, over a colourful page: the colours come through cards, lists, sheets and sidebars as strong as before, or stronger.
- **Unchanged:** on the docs, the showcase and the landing pages in both languages, at 1440×900 and at 390×844, every element keeps its box, in all three engines. No code of an element changed, only the styles they take from GlassKit.

---

## [1.47.0] – 2026-12-23

Versions stay aligned with GlassKit at 1.47.0, which this release is built against (peer dependency `>=1.47.0`).

### Added

- **`<glk-file-picker multiple>` takes several files,** dropped or chosen. Every one is checked against `accept`, and those that pass are taken together, in one `glk-change`: its detail has `files` and `rejected` beside the first file, which stands there as before, and the property `files` holds them. The zone shows the name and the size of one file, "3 files" and their size together from two on, and below that the names of those it did not take. `files-label` and `skipped-label` word the two lines, and the word list has them, with "Drop files here" and its siblings for several. ([#118](https://github.com/JUNGHERZ/GlassKit-Elements/issues/118))
- **`<glk-table current="spring">` marks the row whose detail stands beside the table,** by its `data-key`, with the tint of a chosen row and `aria-current="true"`, as `selected` does on a `<glk-list-item>`. No column of checkboxes comes with it, it stands beside `selectable` as well, on a card too, and holds when the rows are rendered again. ([#117](https://github.com/JUNGHERZ/GlassKit-Elements/issues/117))
- **`<glk-button busy>` says that its work is under way.** A ring turns beside the label, or in place of a `<svg>`, at the same width and undimmed. Clicks, Enter and Space do nothing, `type="submit"` does not send the form a second time, not by Enter in a field either, and the button keeps the focus: from a `disabled` one the browser takes it for good. The native button inside says `aria-busy` and `aria-disabled`; `disabled` wins where both are set. An action of a `<glk-modal>` does the same with `aria-busy="true"`. ([#125](https://github.com/JUNGHERZ/GlassKit-Elements/issues/125))
- **The part `drop-label` of `<glk-list>`:** the words of a list that takes a drop as a whole.

### Fixed

- **A render takes no click away and no focus.** A page that draws from its state sets the same data again and again, and each time the elements made the nodes for it anew. When that fell between press and release, the pressed row was gone and the browser gave the click to nobody: no `glk-change`, no word. In Safari a text written once more was enough. A part whose entry is still there keeps its node now, by its value, its `id`, its day or its label, and only what differs is written. It was reported for `<glk-chip-field>` and `<glk-segmented>` and is the same in `<glk-month>`, `<glk-calendar>`, `<glk-date-strip>`, `<glk-pager>`, `<glk-tab-item>`, `<glk-list-item>`, `<glk-tree-item>`, `<glk-accordion-item>`, `<glk-image-picker>` and `<glk-modal>`. The open "+3" of a day in `<glk-month>` stays open, too. ([#123](https://github.com/JUNGHERZ/GlassKit-Elements/issues/123))
- **One entry more or less leaves the others alone.** A `<glk-segmented>` that got an option, or lost one, made every button anew: the focus fell to the top of the page, and a click under way was lost. Every value that is still there keeps its button. If the option that has the focus goes, the chosen one has it; if it folds away with `overflow="menu"`, the "more" button has it, and in the open menu it stays on its item. The same holds for the actions of a `<glk-modal>`, the levels of `<glk-breadcrumbs>`, the columns of `<glk-columns>` and the parts of `<glk-distribution>`. ([#124](https://github.com/JUNGHERZ/GlassKit-Elements/issues/124))
- **Dragging to an edge scrolls what the pointer is over.** It scrolled the box around the list the item came from, and up and down only: in a board the wrong column moved, and the columns outside the window could not be reached. On each axis it is the innermost box now that has room that way, the column up and down and the board sideways, both at once in a corner, at the same speed on a screen of 60 and of 120 Hz. A box with scroll snap scrolls along too. ([#122](https://github.com/JUNGHERZ/GlassKit-Elements/issues/122))
- **An item the keyboard carries is put down when something else happens.** Enter drops it, as Space does, where it clicked the item and left it picked up. When the focus leaves it, by a click elsewhere or by a script, the carrying ends and says so, as with Tab, and a press with the mouse ends it and starts a drag of its own; until then nothing could be dragged in that list any more. ([#121](https://github.com/JUNGHERZ/GlassKit-Elements/issues/121))
- **A press that became a drag clicks nothing.** After Escape had cancelled a drag, letting go of the button clicked the item. The same where the page ends the drag. ([#120](https://github.com/JUNGHERZ/GlassKit-Elements/issues/120))
- **On an iPhone the long press lifts the row.** Safari marked the row's text instead, showed its menu for it and took the drag away.
- **Of several files dropped on a `<glk-file-picker>` without `multiple`** the first one that passes `accept` is taken, and the others are named: a line in the zone, and a `glk-reject` with `reason: "count"` for each. It looked at the first file alone, whatever that was, and the rest was gone without a word. ([#118](https://github.com/JUNGHERZ/GlassKit-Elements/issues/118))
- **A class `is-selected` the page puts on a row** stays in a `<glk-table>` that is not `selectable`. The table took it away at every look. ([#117](https://github.com/JUNGHERZ/GlassKit-Elements/issues/117))
- **`<glk-card fill>` is as high as its content needs after a change of width in Safari.** After turning an iPhone, or with the window, it kept the height of the width before, and the last button could be cut off. ([#116](https://github.com/JUNGHERZ/GlassKit-Elements/issues/116))
- **`<glk-table>` with `list-below`** no longer makes a browser report a "ResizeObserver loop" when it becomes narrow. In Safari `<glk-breadcrumbs>` did the same in a flex row, where its levels fold, and now and then while the page was loading. ([#119](https://github.com/JUNGHERZ/GlassKit-Elements/issues/119))
- **What a drop onto a whole list does can be read (GlassKit 1.47.0).** `drop-label` stands right under the header, at the top of what is in sight of the list while it scrolls, and on a second line where it has to. The dragged item makes way for it. ([GlassKit #53](https://github.com/JUNGHERZ/GlassKit/issues/53))
- **The drop of a `droplet` stays on its item (GlassKit 1.47.0)** when a `<glk-segmented>` gets its options in another order, or a `<glk-tab-bar>` its items. It stood where the item had been until the next size change.
- **Beside a `selected` item, hover, press and the keyboard's ring have its shape (GlassKit 1.47.0):** the pill instead of a square bar across the row. ([GlassKit #49](https://github.com/JUNGHERZ/GlassKit/issues/49))
- **Long words and long labels (GlassKit 1.47.0):** the title and the body of a `<glk-sheet>` and a `<glk-modal>` break a word that is wider than the panel, the actions of a `<glk-modal>` grow with a label of three lines, and an option longer than its `<glk-select>` no longer makes the sheet around it scroll sideways in Safari. ([GlassKit #50](https://github.com/JUNGHERZ/GlassKit/issues/50), [GlassKit #56](https://github.com/JUNGHERZ/GlassKit/issues/56), [GlassKit #51](https://github.com/JUNGHERZ/GlassKit/issues/51))

### Compatibility

- **What can go:** data held back while a list is open or a button is held, a comparison before `options` or `value` is set, `pointerdown` in place of an element's event, a focus put back by hand after `options` changed; a timer that scrolled a board during a drag, `user-select: none` on sortable rows for the iPhone, a class set after every render to mark a table's row, a zone of your own for several files, and a spinner of your own in a button, with the `focus()` after its `disabled`.
- **`glk-reject` of a `<glk-file-picker>` may come more than once,** one for each file that was not taken, and with `reason: "count"`. A page that shows one message for it shows the last one; `rejected` in `glk-change` has them all.
- **In another language than English** a file picker has new words to be given with `setWords()`: `skipped` ("Not taken: {names}") shows without `multiple` too, once somebody drops several files.
- **Enter drops an item the keyboard carries.** It clicked it before, with `interactive`.
- **An entry without a `value`,** a level of `<glk-breadcrumbs>` or a part of `<glk-distribution>`, is known by its label: under a new label it is a new one.
- **`data-drop-label` is no longer on the list inside `<glk-list>`,** which has an element for the words. Nothing outside could reach it but `::part(list)::after`; `::part(drop-label)` does now.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **Clicks and the focus:** 40 presses on 15 elements, with their data set once more or changed between press and release: 18 reached the page in Chromium, 10 in WebKit and 19 in Firefox, all 40 do now. 120 cases of one entry more, one less or another order, with the focus on an entry or a press under way: 24, 20 and 25 went well, all 120 do now.
- **Busy buttons:** 97 of them, with a label, an icon before or after it, two icons, an icon of 16 or 28px, and an icon alone, in a page with and without a CSS reset: each is as wide and as high with the ring as without it, and none of five ways to press it gets through.
- **As if drawn anew:** seven elements went through 60 random changes of their data each, and after every one had the same tree as a fresh element with that data.
- **Dragging:** eight drags within a list, between lists and in a tree have the events and the result of 1.46.1. 17 layouts of boxes that scroll, from the board of the issue to a sheet over a long page: what is under the pointer moves, and nothing else. On an iPhone 17 with iOS 26.3, in the simulator, the long press lifts the row, and the board scrolls along.
- **Unchanged:** on the docs, the showcase and the landing pages in both languages, at 1440×900 and at 390×844, every element keeps its box, but for two lines of a sheet's head in the docs at 390px, as in GlassKit's.

---

## [1.46.1] – 2026-12-22

Versions stay aligned with GlassKit at 1.46.1, which this release is built against (peer dependency `>=1.46.1`).

### Fixed

- **ArrowRight and ArrowLeft carry an item into the list beside.** With lists side by side, the columns of a board, the two keys did nothing while an item of a `<glk-list sortable>` was carried by keyboard, and said nothing: the next column could be reached with ArrowDown only, past every card on the way. They lead into the list of the group on that side of the screen now. Where the lists stand decides, not their order in the document, so it holds right to left and with two lists one below the other in a column as well. The item keeps its place in the column, or goes to the end of a shorter one and has its place back in the next one that is long enough. A level comes first, as before: into an item that takes others, out of it, onto the crumb above. Where no list stands on that side, the place is said again, as at the ends with ArrowUp and ArrowDown; lists that only stand below each other stay with those two, and trees keep their keys. ([#115](https://github.com/JUNGHERZ/GlassKit-Elements/issues/115))
- **The place the keys lead to scrolls into view.** The focus stays on the item that is carried, so nothing scrolled along: in a board wider than the screen the next column, and in a long list the line, was out of sight. Escape and Tab lead back to the item.
- **An upright, floating `<glk-tab-bar droplet>` shows one selection (GlassKit 1.46.1).** The tab just tapped had a dark disc of its own, ahead of the drop and then under it. The drop is the only surface now, on the way and at rest. ([GlassKit #47](https://github.com/JUNGHERZ/GlassKit/issues/47))
- **`<glk-tab-dock>` and `<glk-tab-bar>` stay clear of Android's three buttons (GlassKit 1.46.1).** The floating bar rests on top of a bottom safe area of more than 34px, where its lower 13px lay under the buttons, and the bar at the window's edge grows until icons and labels are clear of them. ([GlassKit #48](https://github.com/JUNGHERZ/GlassKit/issues/48))
- **A `<glk-list>` of cards or tiles that takes a drop as a whole lights up with round corners (GlassKit 1.46.1),** the ring 4px off the cards, where a square box showed behind them; an empty one and a `bare` list have round corners as well. ([GlassKit #46](https://github.com/JUNGHERZ/GlassKit/issues/46))

### Changed

- **Among tiles ArrowRight and ArrowLeft go from tile to tile** while an item of a `<glk-list grid sortable>` is carried, as ArrowDown and ArrowUp do, and past the last or first one into the list on that side. They did nothing there before.
- **The floating bar keeps 21px over every line (GlassKit 1.46.1).** An iPhone's distances are unchanged. Over the gestures of Android and on an iPad the bar was at 16px in portrait and on the whole safe area in landscape.

### Compatibility

- **What can go:** a key listener of your own that carried an item to the next column, and what GlassKit's changelog names for the bar and the lit list.
- **The events are the same.** `glk-sort-over` goes out for the list beside as for any other, so a page that refuses a target there refuses it for these keys too, and `glk-sort` says the place as ever.
- **A column that scrolls and has no padding of its own** cuts the ring around the cards off: 6px show it.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **Carrying by keyboard:** 141 key presses in 26 layouts, among them boards with folded, empty and hidden columns, `drop="list"`, two lists in one column, right to left, tiles, items that take others, breadcrumbs, shadow roots, and boards and lists that scroll: the target, what is said and where the item lands are as described above. In trees and in lists below each other every target is the one of 1.46.0.
- **Dragging by mouse:** eight drags through lists, cards, `drop="list"` and trees give the events, the order and the scroll position of 1.46.0.
- **The bar and the lit list:** the figures are in GlassKit 1.46.1's changelog.
- **Unchanged:** the elements' own checks for structure and behaviour pass in each engine, and on the docs, the showcase and the landing pages in both languages, at 1440×900 and at 390×844, every element keeps its box.

---

## [1.46.0] – 2026-12-22

Versions are aligned with GlassKit again at 1.46.0, which this release is built against (peer dependency `>=1.46.0`).

### Changed

- **The glass shows again (GlassKit 1.46.0).** GlassKit is called GlassKit because it is glass: what lies under a tab bar, a menu or a toast shines through, blurred and in its own colours. 1.45.0 had laid a ground of 92 % under everything that floats, so that its text reads over any content. It read, and of the page's colour 7 % were left at best: a `<glk-menu>` over a colourful page was a flat dark pane. The glass dims what lies under it instead, as Apple's Liquid Glass does. In the dark theme 62 % of the page's colour come through now, in the light one 36 %, and text still reads 4.5:1 or more over a white document, a black page, strong colours and photos.
- **All that floats is the same glass:** `<glk-tab-bar>` and `<glk-tab-accessory>`, `<glk-menu>`, `<glk-popover>`, `<glk-toast>`, a `modeless` `<glk-sheet>` and the row a drag carries; `<glk-tooltip>`, the list of a day in `<glk-month>` and the suggestions of `<glk-chip-field>`, which had grounds of their own, are too. A sidebar and a rail that do not float stand beside the content and keep the clear glass. Muted text, icons, "Delete" in a menu and the icon of a toast take tones for this glass by themselves.
- **The focused item of a `<glk-menu>` is darker with a light edge,** as the one under the pointer, in the light theme on a grey tint. The element lit it in a lighter surface, which this glass does not carry: its text would read 3.9:1. A level that a drag is over stands on a darker row for the same reason.
- **The floating bar stands where Apple's does (GlassKit 1.46.0).** On an iPhone `<glk-tab-dock>` is 21px above the edge in portrait and 20px in landscape, as the bars of iOS 26 are, where it was 30 and 26px. `--gl-tab-bar-floating-sink` is 29px and 16px unset. Without a safe area nothing changes: 16px.

### Added

- **`npm run check:glass`,** the rule as a check, the same script as in GlassKit: it works out from the bundle how text and icons read on the glass and how much of the page's colour comes through. It fails when either slips, when a part that floats gets a ground of its own, and when a row of a menu is lit in a surface the glass does not carry. It runs before every deploy and every release. `CLAUDE.md` holds the rule in words.
- **Tokens of GlassKit 1.46.0 that reach the elements by inheritance:** `--gl-float-dim` and `-dim-deep`, what the glass does to the page behind it, `--gl-tab-bar-selected-bg`, the disc below the active tab of a floating bar, and `--gl-tab-bar-spotlight-strength`. `--gl-float-ground` and `--gl-tab-bar-ground` stay, for a ground of your own; unset there is none.

### Compatibility

- **What floats looks different,** in both themes. `:root { --gl-float-ground: color-mix(in srgb, var(--gl-color-bg-dark) 92%, transparent); }` brings the ground of 1.45 back, a smaller share gives a denser glass.
- **What can go:** a `--gl-float-ground` or `--gl-tab-bar-ground` that was there because 1.45 had turned the glass into a pane, `transparent` first of all, and a background of your own in `::part(menu)`, `::part(popover)` or `::part(toast)`: an opaque one covers the glass. A `--gl-tab-bar-floating-sink` that only moved the bar down can go too; one that stays keeps its value.
- **Look at a surface of your own behind the active tab.** A light capsule (`--gl-tab-bar-active-bg` as a tint of the text colour) reads less on this glass: `var(--gl-tab-bar-selected-bg)` is the one that carries an accent label.
- **Nothing around a tab bar or a modeless sheet may cut them off from the page.** An opacity below 1, a `filter`, a `mask`, a `clip-path`, a `mix-blend-mode` or a `backdrop-filter` on something around them does, and then the glass has nothing to dim, where there was a ground to read on in 1.45. Menus, popovers, toasts and tooltips open in the top layer and see the page from anywhere.
- **Text in your accent keeps your accent.** GlassKit's own orange reads 1.9 to 2.6:1 in the light theme, over a black page a little less in a popover and in the bar at the window's edge than on the ground of 1.45. `--gl-color-primary-text: var(--gl-color-primary-on-surface)` reads.
- **`data-surface="solid"` and `"tint"` and reduced transparency** keep their opaque panes. GlassKit's changelog has the details.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **The rows of a `<glk-menu>`,** their text against the pixels beside it, in Chromium over white, black, grey, five strong colours and GlassKit's own background; the lowest of each, 1.45.2 and 1.46.0:

  | Row | Dark theme | Light theme |
  |---|---|---|
  | At rest, shortcut | 4.5 → 4.8 | 5.0 → 5.6 |
  | Focused, label | 6.2 → 6.3 | 14.2 → 7.9 |
  | Focused, shortcut | 3.7 → 6.0 | 5.1 → 5.1 |
  | "Delete" | 4.1 → 5.0 | 5.7 → 5.3 |
  | "Delete", focused or under the pointer | 3.1 → 6.2 | 6.0 → 4.5 |
  | Under a drag, second text | 3.7 → 5.8 | 4.6 → 6.0 |

  The tables for everything else that floats are in GlassKit 1.46.0's changelog.
- **The page shows through in any place:** a menu on the page and in a `<glk-card>`, a popover and a toast in a wrapper with an opacity of its own, a modeless sheet, over a red, a blue and a white page, in both themes.
- **Behaviour is unchanged:** the elements' own checks for structure, focus, menus, breadcrumbs and markup put in by `innerHTML` pass in each engine.
- **Unchanged:** on the docs, the showcase and the landing pages in both languages, at 1440×900 and at 390×844, every one of the 34,588 elements (34,680 on the phone) keeps its box in each engine.

---

## [1.45.2] – 2026-12-22

GlassKit is unchanged; the peer dependency stays `>=1.45.1`.

### Fixed

- **`<glk-breadcrumbs>` put in by `innerHTML` shows its path.** A page that draws its path anew from a string got empty crumbs without links, and the last one as the current level whatever `current` said, in every browser. `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `setHTMLUnsafe`, nodes from a `DOMParser` and the clone of a template's content upgrade the breadcrumbs before their children, so the crumbs had no label, `href` or `current` yet when the path was drawn, and nothing changed afterwards that would have drawn it again. The breadcrumbs upgrade their crumbs before they read them now. The page's own markup, `document.importNode()` and elements created one by one were not affected.
- **A `<glk-menu open>` put in that way lines up its items.** Beside a checkbox or radio item the other items keep the room of the mark free. In a menu that came in open they did not, for the same reason, and their labels stood 26 px further to the start.

### Compatibility

- **`refresh()` on the breadcrumbs after `innerHTML`,** the way around the empty path, can go. It does no harm.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **Eight ways to put markup into a page:** 34 pieces of markup with elements that read their children, each compared with the same piece built outside the page, shadow trees and boxes: 12 of them differed in 1.45.1, nine paths and three menus; now none.
- **The path afterwards:** what a click and a folded level say, narrow and wide, later changes of the text, `href`, `current` and `hidden`, crumbs added and taken away, the element moved, and the page's own markup with the script before it and after it: 189 checks, 63 of them failed in 1.45.1, now none.
- **All markup of the docs and the showcase,** 267 pieces, gives the same shadow tree by `innerHTML` as built outside the page.
- **Unchanged:** every element of the docs, the showcase and the landing pages in both languages keeps its box, at 1440×900 and at 390×844.

---

## [1.45.1] – 2026-12-22

Versions stay aligned with GlassKit at 1.45.1, which this release is built against (peer dependency `>=1.45.1`).

### Fixed

- **`focus()` reaches the field while the focus is on a control inside it.** A "Mention", an emoji or a "Clear" button in the box of `<glk-textarea>` or `<glk-input>` changes the text and hands the focus back with `field.focus()`. In Chromium and Firefox that did nothing, and what was typed next went nowhere: with `delegatesFocus` the platform has nothing to delegate while the focus is in the element already, on a control in `actions`, `reference`, `prefix` or `suffix`, a link in the label row or the hint. From the field's own reveal and copy buttons it did nothing in WebKit either. The form elements with one native field (`<glk-input>`, `<glk-textarea>`, `<glk-select>`, `<glk-search>`, `<glk-range>`, `<glk-checkbox>`, `<glk-radio>`, `<glk-toggle>`) have a `focus(options)` of their own now that goes straight to it, as the issue suggested. ([#114](https://github.com/JUNGHERZ/GlassKit-Elements/issues/114))
- **A `<glk-menu>` leaves the focus where a listener puts it.** It gave the focus back to its button after `glk-select` and `glk-close`, and so took it away from the field, the input or the sheet a listener had just given it to, in every browser: `focus()` alone would not have helped the issue's usual case, a menu in the field. The button has the focus before these events go out now. A dialog a menu item opens gives it back to the button when it closes, where it was lost before, and a modeless sheet opened that way takes it, so Escape closes the sheet. The same holds for a folded option of `<glk-segmented overflow="menu">`: the chosen option takes the focus unless a listener of `glk-change` put it elsewhere. ([#114](https://github.com/JUNGHERZ/GlassKit-Elements/issues/114))
- **`<glk-segmented overflow="menu">` no longer gets wider by folding.** Where not even the chosen option and "1 more" fit, the row folded all the same, and "1 more" is often wider than the one option it holds: "Felder | 1 weitere" needs 180 px, "Felder | Regeln" 147. It shows the row that needs the least room now.
- **The dots of `<glk-month>` show in the light theme, and the sheet of a narrow `<glk-split>` stays within the panes' corners.** The items of a month had a gap where their dot belongs since 1.44.0, and the shadow of the sheet showed as a faint square in the corners the rounded panes leave free (GlassKit 1.45.1).

### Compatibility

- **`focus()` keeps the caret where it was,** in Chromium too. Delegated, `focus()` from outside selected all the text of `<glk-input>` and `<glk-search>` there; WebKit and Firefox never did, nor does a native field. A page that counted on it, for a name to overwrite, selects the text itself: `field.shadowRoot.querySelector('input').select()`. The Tab key selects it as before.
- **In a listener of `glk-select` the focus is on the menu's button,** no longer on the item, which is in `event.detail.item` as ever. Checkbox and radio items, which leave the menu open, keep the focus.
- **`document.activeElement.blur()` before `focus()`,** the workaround of the issue, can go, and so can a timeout around a `focus()` in a menu's listener.
- **In a flex row `overflow="menu"` needs `min-width: 0` beside `flex: 1 1 auto`,** which the docs had left out: without it the element keeps the width of all its options and never folds. They say so now.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **The issue's cases:** `focus()` from a control in each slot of the field, from its own buttons and from outside, by mouse and by keyboard, with a menu and a popover in the field, disabled fields, the caret and `preventScroll` beside a native field: 147 checks, 62 of them failed in 1.45.0, now none. Text inserted by a button at the caret and typed on after it reads "Hello @Ada and world" in all three.
- **What a menu opens:** a modal, a native dialog and a modeless sheet, by mouse and by keyboard: after Escape the focus was on the page's body, or the sheet stayed open; now the sheet closes and the focus is on the menu's button in all 18 cases. An input the listener shows and focuses keeps the focus. A choice without a listener ends on the button and a cancelled one on the item, as before; the menus in `<glk-breadcrumbs>` and `<glk-pager>` keep theirs as well.
- **Folding:** seven sets of options in German and English at 91 widths each, with and without `full`: 276 to 284 of 2,548 rows stuck out although a narrower state was there; now none.
- **The dots and the corners:** each dot reads 3.8:1 or more against its item in the light theme, on glass, `solid` and `tint`; outside the panes' corners the sheet changed up to 164 pixels by up to 15 of 255, now none, in both themes, at the end and from below, right to left and beside a rail.
- **Unchanged:** on the docs, the showcase and the landing pages of both libraries in both languages, at 1440×900 and at 390×844, every element keeps its box in each engine, shadow roots included.

---

## [1.45.0] – 2026-12-22

Versions stay aligned with GlassKit at 1.45.0, which this release is built against (peer dependency `>=1.45.0`).

### Added

- **The elements' own words in the page's language, stated once: `setWords()`.** Dates and figures followed the page's language, but the words the elements bring along were English until an attribute replaced each of them, on every element: "KW 50 (current)" beside "1.000" on a German page, "Close" on every sheet, heard and never seen. `setWords('de', { close: 'Schließen', pager: { range: '{from}–{to} von {total}' } })` sets them once for all elements.
  - One map of 83 words, those of one element in a group of their own (`calendar`, `presets`, `month`, `pager`, `sort` …). SKILL.md and the docs list every key with its English text.
  - The language is found as for dates and figures: an element's `locale`, the `lang` around it, the browser's. Words for `de` serve `de-AT` too, those for `de-AT` come before them.
  - An attribute on the element still wins, and a word nobody set is English, so a page that sets nothing keeps every text, the line of `<glk-columns>` below aside.
  - Words can come at any time and in steps, and `null` takes one back. A key that does not exist is named in the console and left out.
  - `@jungherz-de/glasskit-elements/words.js` exports `setWords` and defines no element: imported first, the words are there in the first rendering.

  ([#111](https://github.com/JUNGHERZ/GlassKit-Elements/issues/111))
- **`unit` and the property `format` on `<glk-range>`.** The value had a percent sign after it, whatever the range measures. `unit="days"` writes "30 days", `unit=""` the bare number; without the attribute it stays "30%". `format` gets the number and returns the whole text, for what a unit cannot say: "1 h 30 min", "off" at 0, a decimal comma. The slider says the same text to a screen reader (`aria-valuetext`), which heard the number alone. ([#110](https://github.com/JUNGHERZ/GlassKit-Elements/issues/110))
- **The elements follow `<html lang>`.** When a page switches its language, words, dates and figures on it change with it; before, each element did so at its next change. The calendar and the date strip keep the focus on its day.
- **`messages` on a sortable list or tree takes texts with places,** `'{label} is in its new place.'`, beside functions, and `setWords()` sets them for every list in its group `sort`. ([#111](https://github.com/JUNGHERZ/GlassKit-Elements/issues/111))
- **Property `disabled` on `<glk-pill>`,** as on the other controls.
- **Less transparency for readers who asked the system for it (GlassKit 1.45.0).** Under `prefers-reduced-transparency: reduce` the elements take the look of `data-surface="solid"` by themselves, shadow roots included, in both themes. `data-surface="glass"` on `<html>` keeps the glass, for a page that answers the setting itself. ([GlassKit #43](https://github.com/JUNGHERZ/GlassKit/issues/43))
- **Tokens of GlassKit 1.45.0 that reach the elements by inheritance:** `--gl-float-ground` and `--gl-tab-bar-ground`, what the glass of everything that floats lies on, `--gl-selected-bg` and `--gl-selected-shadow`, the look of what is chosen in the dark theme, and `--gl-color-text-muted-on-glass`.

### Fixed

- **Enter in a field sends the form.** Nothing happened, since the field lies in the shadow root and has no form of its own. Enter in `<glk-input>`, `<glk-search>`, `<glk-checkbox>`, `<glk-radio>` and `<glk-toggle>` does now what it does in a native field: it clicks the form's first submit button, a `<glk-button type="submit">` or a native one, which the `submit` event names as its `submitter`, and does nothing while that button is disabled. A form without a submit button is sent if the field is its only line of text. The value is in the form by then, and `glk-change` has come. `preventDefault()` on the `keydown` keeps the form from being sent, and the Enter that ends an IME's composition does not send it. `<glk-select>` and `<glk-range>` do not send: the browsers do not agree there. ([#112](https://github.com/JUNGHERZ/GlassKit-Elements/issues/112))
- **A menu, a popover and a tooltip work inside a field.** In the `actions` and the `reference` of `<glk-textarea>` and in the `prefix` and `suffix` of `<glk-input>` a click on their button landed in the field, and the menu never opened. The three take the pointer now, as the issue suggested, and so do `<glk-pill>` and an interactive `<glk-badge>`, which had the same fault. A text area that is disabled or read-only disables the buttons inside them as well. A control in a wrapper of the page's own, a `<span>`, still needs `pointer-events: auto`; the docs say so for the text area too. ([#113](https://github.com/JUNGHERZ/GlassKit-Elements/issues/113))
- **The button beside a reference stands at the end of its text,** as documented since 1.43.0. It took a line of its own below the text: the reference of one line is 56 px high instead of 95 px.
- **`<glk-range>` starts at the value it is given.** With a fractional `step`, `value="7.5" step="0.1"` started at 8, since the value arrived before the step. When `min`, `max` or `step` change and the browser moves the value, its text and the form's value follow.
- **`<glk-columns>` leaves "(current)" out below its axis where nobody translated it.** On a page in another language, without `current-label` or a word of the page's, the colour alone marks the column there; the accessible name keeps the word. ([#111](https://github.com/JUNGHERZ/GlassKit-Elements/issues/111))
- **What floats can be read over any content (GlassKit 1.45.0).** `<glk-tab-bar>`, `<glk-tab-accessory>`, `<glk-popover>`, `<glk-menu>`, a `modeless` `<glk-sheet>` and the row a drag carries lie on a ground, `--gl-color-bg-dark` at 92 %, and `<glk-toast>` too, whose ground was 80 %. Over a white document in the dark theme the inactive labels of a tab bar read 1.0:1, now 6.6:1 or more. The inactive tabs are stronger for it, on the page as well. ([GlassKit #45](https://github.com/JUNGHERZ/GlassKit/issues/45))
- **What is chosen can be read in the dark theme (GlassKit 1.45.0).** The selected `<glk-list-item>` and `<glk-tree-item>`, the active row of a sidebar and the drop of a tab bar lie on smoked glass with a rim. The accent label on the drop read 1.9:1, the second line of a chosen row 2.7:1; both read above 4.5:1. ([GlassKit #44](https://github.com/JUNGHERZ/GlassKit/issues/44))
- **Icons in `<glk-button variant="primary">` are lines (GlassKit 1.45.0),** as in the other variants. They were filled: a plus was not there, an arrow a small triangle. A solid icon takes `class="glass-icon--fill"` on its svg. ([GlassKit #42](https://github.com/JUNGHERZ/GlassKit/issues/42))
- **The invisible inputs of `<glk-toggle>`, `<glk-checkbox>` and `<glk-radio>` scroll with their control (GlassKit 1.45.0),** in a table that scrolls sideways, in a `<glk-split>` and in any other box that scrolls. They stayed behind and took the clicks on what had moved there. ([GlassKit #41](https://github.com/JUNGHERZ/GlassKit/issues/41))

### Compatibility

- **Enter sends forms now.** Check the forms where it did nothing so far, also those with a single `<glk-input>` or `<glk-search>` and no submit button: without a `submit` listener that calls `preventDefault()` the browser loads the page anew. A page that uses Enter for something else in a field calls `preventDefault()` on the `keydown`. A `keydown` listener that sends the form itself, the workaround of #112, can go; until then the form is still sent once.
- **`pointer-events: auto` on a menu, a popover or a tooltip in a field,** the workaround of #113, can go. A click on one of them no longer reaches the field.
- **GlassKit's own markup in place of `<glk-range>`,** the workaround of #110, can go, and so can `current-label`, `close-label` and the like, repeated for the page's language on every element.
- **What floats and what is chosen looks different.** In the dark theme tab bars, popovers, menus and modeless sheets are smoked glass and let less of the content through; the inactive tabs are stronger in both themes. `--gl-float-ground: transparent` and `--gl-tab-bar-color: var(--gl-icon-muted)` bring the old look back, `initial` for `--gl-selected-bg` and `--gl-selected-shadow` that of the selection. Where the page has a background of its own, set `--gl-color-bg-dark` and `--gl-color-bg-mid` to its colours. GlassKit's changelog has the details.
- **Check solid icons in primary buttons.** A closed shape without the class or a `fill` attribute on the svg shows as an outline now.
- **`::part(button)` rules** that turned the icons of primary buttons into lines, and `position: relative` around toggles, checkboxes and radios in a box that scrolls, can go.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **The issue's page (#112):** Enter in each of its forms with a `<glk-input>` gives one `submit` event, as in the native ones, with the button as its `submitter`. Beyond it, 225 forms in each engine against the same form with native fields: every type of field with native submit buttons and with `<glk-button>`, disabled ones and none, alone and beside a second field. In WebKit none differs. In Chromium 12 do, where a date, a time or a month field, a checkbox and a radio pass over a disabled first button to the second; in Firefox 10, where a date or a time field, a checkbox and a radio send a form without a button although a text field stands beside them. There the elements do what the other two browsers do. A composition in an IME, a prevented `keydown`, Enter with Ctrl and a page that sends the form itself give no second and no unwanted `submit`.
- **The issue's cases (#113):** 35 combinations of slot and control: 11 took the pointer in 1.44.5, now 31. The other four are the wrapper of the page's own, as described. A click beside the button lands in the field. In all four slots the menu opens and chooses with pointer, Enter and Space, gives the focus back to its button, and Enter in it does not send the form around the field.
- **The issue's case (#110):** "30 days" in the label row and as `aria-valuetext`; pages without `unit` read "30%" as before.
- **The issue's case (#111):** on a German page without words the line reads "KW 50", with `current: 'aktuell'` "KW 50 (aktuell)". On a page with every element that has words of its own the 383 texts and names (381 in WebKit) are the same as in 1.44.5 as long as it sets nothing, that line aside; with the German list of the docs no English word is left.
- **Contrast** of tab bars, panels, selection and list rows: the tables in GlassKit 1.45.0's changelog.
- **Unchanged:** on the docs, the showcase and the landing pages in both languages, at 1440×900 and at 390×844, every one of the 31,549 elements (31,641 on the phone) keeps its box in each engine, icons in primary buttons and the slot of a reference aside.

---

## [1.44.5] – 2026-12-17

Versions stay aligned with GlassKit at 1.44.5, which this release is built against (peer dependency `>=1.44.5`).

### Fixed

- **`<glk-segmented overflow="scroll">` scrolls in a flex or grid row.** The element kept a flex item's automatic minimum width, the width of all its options side by side: beside a label in a row 360 px wide, seven options made it 604 px wide, and it ran past its container and never scrolled. With `overflow="scroll"` the element is `min-width: 0; max-width: 100%` now, as the issue suggested: it takes the room that is left and scrolls in it, fades its edges and centres the chosen option. ([#108](https://github.com/JUNGHERZ/GlassKit-Elements/issues/108))
- **A row with `overflow="scroll"` that fits shows the shadow under its chosen option (GlassKit 1.44.5).** While every option fits, the row carries `data-fits`, measured by the options' own boxes, and GlassKit lets it clip nothing: the shadow under the chosen option and under the drop no longer ends at the row's lower edge. When the options stop fitting, the attribute goes, and the row scrolls again with the chosen option centred. ([GlassKit #39](https://github.com/JUNGHERZ/GlassKit/issues/39))
- **An interactive `<glk-badge>` takes its name and its description from the element.** Its button is a native `<button>` in the shadow root, and `aria-label` and `title` on the element never reached it: assistive technology read the chip by its text alone. `aria-label`, `aria-labelledby`, `aria-describedby` and `title` on the element name and describe the button now, as on `<glk-button>`; they follow changes, and an id parsed after the badge is found a frame later. ([#109](https://github.com/JUNGHERZ/GlassKit-Elements/issues/109))

### Added

- **`action` on `<glk-badge>`:** an interactive badge that does something — opens a run, a record — instead of being chosen. Its button is a plain button without `aria-pressed`; `selected` only marks it then. Property `action`. Without it an interactive badge stays a toggle as before, and a filter chip that is not selected is still announced as not pressed. The issue suggested the opposite, `aria-pressed` only with `selected` or with a `toggle` attribute; either would have turned the filter chips of existing pages into plain buttons. ([#109](https://github.com/JUNGHERZ/GlassKit-Elements/issues/109))

### Compatibility

- **A `min-width: 0` of your own on `<glk-segmented overflow="scroll">`,** the workaround of #108, can go.
- **`aria-label` and `title` on an interactive badge reach its button.** A page that set them on a chip for another reason now has them read on the chip; hidden text inside a badge to name it, the workaround of #109, can go.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **The issue's case (#108):** in a flex row 360 px wide, beside a label, seven options: the element was 604 px wide and did not move when scrolled; now 319 px, it scrolls, fades at both edges and shows the chosen option in the middle. The same in a grid column of `1fr`.
- **The issue's case (#109):** the issue's badge, with `aria-label="Run #42, failed"` and `title="failed"`: Chromium's accessibility tree read its button by the text, pressed false, without a description; now "Run #42, failed", described "failed". With `action` the button has no pressed state. `aria-labelledby` and `aria-describedby` reach the button by element reflection in each engine, from an id parsed after the badge too, and `<glk-tooltip as-label>` still names it. Filter chips keep `aria-pressed`, `true` and `false`.
- **The row that fits (GlassKit #39):** three options in a row 600 px wide, with and without `droplet`, `full`, right to left and inside `transform: scale(.5)`: `data-fits`, and nothing clipped. Too narrow, the edges, the scroll positions and the chosen option in view match 1.44.4 at every width from 150 to 900 px; `overflow="menu"` is untouched.
- **Unchanged:** on the docs, the showcase and the landing pages in both languages, at 1440×900 and at 390×844, every one of the 31,469 elements (31,561 on the phone) keeps its box in each engine.

---

## [1.44.4] – 2026-12-14

Versions stay aligned with GlassKit at 1.44.4, which this release is built against (peer dependency `>=1.44.4`).

### Fixed

- **`<glk-sheet>` and `<glk-modal>` no longer scroll their panel past the body (GlassKit 1.44.4).** `<glk-input>`, `<glk-code>`, `<glk-segmented>`, `<glk-checkbox>`, `<glk-chip-field>` and `<glk-calendar>` keep a visually hidden text in their shadow root, absolutely positioned, and nothing in the element is positioned. In a sheet the panel was the nearest containing block, not the scrolling body, so each hidden text stood against the panel at its place in the body's content. Far down a long form they gave the panel a scroll range of its own: past the body's end a wheel or a swipe moved the title and the first fields out of view. GlassKit makes the bodies of sheet and modal `position: relative`, which also holds a field's name with `label-hidden` and the inputs over the boxes of checkbox, radio and toggle. ([#107](https://github.com/JUNGHERZ/GlassKit-Elements/issues/107))
- **The hidden status texts stand at the start corner of what holds them,** not at their place in the flow, and so does the live region of a sortable list or tree. Wherever an element stands, they cannot stretch a scroll range. A positioned box around each, as #107 suggested, would have made every one of these elements positioned. That changes the paint order: an overlay of a page's own without a `z-index`, placed before the element and overlapping it, would then lie under it. ([#107](https://github.com/JUNGHERZ/GlassKit-Elements/issues/107))

### Compatibility

- **`glk-sheet::part(body), glk-modal::part(body) { position: relative; }`,** the workaround of #107, can go.
- **A scrolling pane of your own around a form** wants `position: relative` as well. The inputs over the boxes of checkbox, radio and toggle and a name with `label-hidden` stay at their place in the flow, absolutely positioned, and a static pane does not hold them.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **The issue's case:** a side sheet, a sheet from below and a modal whose body scrolls, each with ten `<glk-input>`, a `<glk-segmented>` and a `<glk-checkbox>`, at 1440×700. The panels had a scroll range of their own of 401, 461 and 668 px (403, 463 and 668 in Firefox); now none. Scrolled to the body's end and on with the wheel, the title stays where it was, and the body still scrolls to its end.
- **A positioned pane of a page's own,** scrolling through a static inner area with eight fields, a segmented control, a checkbox, a chip field, a calendar, a code block and a sortable list: the pane's own scroll range drops from 1,823 to 413 px (1,825 to 415 in Firefox). The rest is the checkbox's input; with the scrolling area `position: relative` it is none, before and after.
- **Unchanged:** on the docs, the showcase and the landing pages in both languages, every one of the 31,323 elements outside the hidden texts keeps its box in each engine.

---

## [1.44.3] – 2026-12-14

Versions stay aligned with GlassKit at 1.44.3, which this release is built against (peer dependency `>=1.44.3`).

### Fixed

- **`<glk-button variant="secondary">` reads 4.5:1 in the dark theme (GlassKit 1.44.3).** Its milk glass is a light plate in both themes with a dark label, `#1a3a4a`; in the dark theme the gradient's lower stop lies over a dark ground, and the label read 3.9 to 4.41:1 there — on a glass pane, in a list, in a `<glk-sheet>` and in one over its dimmed ground. GlassKit's ink for it, `--gl-color-text-on-light`, and the button's icons are `#0e2530` in the dark theme now; the light theme keeps `#1a3a4a`. ([GlassKit #38](https://github.com/JUNGHERZ/GlassKit/issues/38))

### Compatibility

- **`glk-button::part(button) { color: … }` for plain secondary buttons,** the workaround of GlassKit #38, can go.

Measured in Chromium 153, WebKit 26.6 and Firefox 151, the label against the lower stop of the button's gradient over what lies behind it, on a `<glk-card>`, in a `<glk-list-item>`, in an inline `<glk-sheet>` and in a modal one over its dimmed ground, each on GlassKit's aurora, a plain dark ground and black: from 4.02 to 6.16:1 before, from 5.3 to 8.13:1 now; the light theme stays at 12:1. The bundles differ from 1.44.2 in nothing but these two values of the dark theme.

---

## [1.44.2] – 2026-12-10

Versions stay aligned with GlassKit at 1.44.2, which this release is built against (peer dependency `>=1.44.2`).

### Fixed

- **`<glk-file-picker>` writes the file's size in the page's language.** It wrote it with `toFixed`, so always with a point: a German page showed "5.3 KB" where "5,3 KB" belongs. The figure now follows the element's language — the `lang` around it, across shadow roots, else the browser's — through `Intl.NumberFormat`, with one decimal below 10 as before; the units stay B, KB, MB and GB. A new attribute, `locale`, sets the language, as on `<glk-distribution>`, `<glk-meter>`, `<glk-columns>` and `<glk-pager>`, and a change to it rewrites the size shown. ([#105](https://github.com/JUNGHERZ/GlassKit-Elements/issues/105))
- **The floating tab bar on a phone (GlassKit 1.44.2).** `<glk-tab-dock>` stood the bar 50 px above an iPhone's edge in portrait, the whole bottom safe area on top of 16 px, and a bar wider than the dock ran out on the right only. The dock is now as wide as the window and centres the bar, clear of the edges and the side safe areas, and the bar reaches part of the way into a bottom safe area: 30 px above the edge in portrait, 27 px in landscape. `--gl-tab-bar-item-padding-x` narrows the items of `<glk-tab-item>` too: with `var(--gl-space-xs)` five items with long German labels fit a phone 360 px wide. A `static` dock keeps none of the room at the window's edges and stays as wide as its place. ([GlassKit #37](https://github.com/JUNGHERZ/GlassKit/issues/37))
- **`<glk-distribution variant="list">`: a row at 0 keeps its count and share in their columns (GlassKit 1.44.2).** The element hides a zero row's bar, and the row's figures moved one column to the left, under the bars of the other rows. GlassKit now places each part in its column; the bar stays hidden. ([#106](https://github.com/JUNGHERZ/GlassKit-Elements/issues/106))

### Compatibility

- **A size from 1,000 to 1,023 bytes has a group separator:** "1,023 B" in English, "1.023 B" in German, where it read "1023 B".
- **`<glk-tab-dock>` follows GlassKit 1.44.2's dock.** Over a bottom safe area the bar stands lower. A page that moved the dock with a `translateX(-50%)` of its own drops it: the dock inside is as wide as the window. A fixed host of the page's own around `<glk-tab-dock static>` still keeps the bar in its middle and can go.
- **`::part(count)` and `::part(share)` with `grid-column`,** the workaround of #106, put the figures where they now stand anyway and can go.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **File sizes:** for 0, 900, 1,023, 5,427, 15,000, 2,150,000, 13,002,342 and 1,288,490,189 bytes a German page reads "0 B", "900 B", "1.023 B", "5,3 KB", "15 KB", "2,1 MB", "12 MB" and "1,2 GB", a part of it with `lang="en"` "5.3 KB" and so on, and `locale="fr"` "5,3 KB"; an empty `lang` takes the browser's language, and `locale` set later rewrites the size shown. Before, every one of them read "5.3 KB".
- **The tab dock:** with the markup of #37 the bar stands in the middle at every width, as GlassKit's does, and with the token it is 334 px in Chromium and fits from 360 px; over an emulated safe area it stands 30 px above the edge in portrait and 27 px in landscape, where it stood 50 and 37 px. A `static` dock in a host 390 px wide is as wide as the host, with the bar in its middle. The upright dock at either edge is unchanged, left to right and right to left.
- **The list:** in "succeeded 12 · escalated 0 · failed 3" the three rows end their counts at one x and their shares at another; before, the zero row's count stood in the bar's column, 33 px further left, and its share in the count's.
- **Unchanged:** the docs of 1.44.1, in both languages, look the same in all three engines, the previews of `<glk-tab-dock static>` and the list of `<glk-distribution>` among them; on the showcase and the landing page the floating bar stands within a quarter of a pixel of where it stood. No hidden part shows in the shadow roots.

---

## [1.44.1] – 2026-12-09

Versions stay aligned with GlassKit at 1.44.1, which this release is built against (peer dependency `>=1.44.1`).

### Fixed

- **`<glk-tooltip as-label>` keeps the name it gives.** On an icon-only `<glk-button>` the tooltip set the name on the native button inside, and one frame later the button took it away again: it names its control once more after it connects, for an `aria-labelledby` parsed after it, found no name on the host and removed the attribute. The fields did the same. Now the tooltip gives the name through the element's own naming, on `<glk-button>`, `<glk-input>`, `<glk-textarea>`, `<glk-select>`, `<glk-toggle>`, `<glk-checkbox>`, `<glk-radio>` and `<glk-chip-field>`: it goes before an `aria-label` of the element and stays while the element names its control again, and when the tooltip goes, the element's own name comes back. Any other control keeps the attribute as before, and what it said before comes back when the tooltip goes. A tooltip whose `for` stands before its control, both created at once, waits a frame for the control instead of writing the element's own `aria-label` meanwhile; an `aria-label` the page sets later stays when the tooltip goes, where it was removed with it. ([#103](https://github.com/JUNGHERZ/GlassKit-Elements/issues/103))
- **A tooltip on `<glk-chip-field>` describes or names its text field.** It went to the first focusable element inside, the × of the first chip, and with `as-label` that button said "Tags" instead of "Remove Alpha". A `<glk-popover>` or `<glk-menu>` with a chip field as its trigger now opens at the text field and gives the focus back to it: it took the same ×, which shows only while the field has the focus, so it opened in the top left corner of the window, and Escape left the focus on the page. Found while testing #103.
- **`<glk-empty>` shows its plain circle while no icon is given.** The circle was the default slot's fallback, and a slot shows its fallback only while nothing is assigned to it: the line break before the action button is a text node, it was assigned, and the plate stayed empty. The circle now stands beside the slot and shows while no element and no text but white space is slotted. Text such as an emoji still counts as the icon. ([#104](https://github.com/JUNGHERZ/GlassKit-Elements/issues/104))
- **`<glk-empty>` without an action keeps no room for one.** The row for the action stayed, 16 px below the text with nothing in it; it goes now while the `action` slot is empty, and the element is as high as GlassKit's own empty state. Needs GlassKit 1.44.1, whose `hidden` takes the row out.
- **Built on GlassKit 1.44.1:** `hidden` hides every part of the kit, whatever `display` its class sets. ([GlassKit #36](https://github.com/JUNGHERZ/GlassKit/issues/36))

### Compatibility

- **With `as-label`, the tooltip's text names a `<glk-button>` or a field over an `aria-label` of the element.** Until now the order in which they connected decided which name stayed. A page that repeated the tooltip's text in an `aria-label`, the workaround of #103, keeps the same name and can drop the attribute.
- **`<glk-empty>` without an action is 16 px lower.**

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **Tooltip names:** with the markup of #103, the native control of `<glk-button>`, `<glk-input>`, `<glk-textarea>`, `<glk-select>`, `<glk-toggle>`, `<glk-checkbox>` and `<glk-radio>` had no name a frame after it connected and now has the tooltip's text; in Chromium's accessibility tree a button, two text boxes, a combo box, a switch, a checkbox and a radio button that had no name are named so. The name stays for a tooltip created by script with its control, for an `aria-label` set and removed on the element while the tooltip is bound, and for a tooltip whose `for` stands before its control. `<glk-chip-field>`'s text field reads "Tags", where the × of its first chip did, and the × keeps "Remove Alpha".
- **A chip field as a trigger:** a `<glk-popover>` around one opened at the window's top left corner and now opens below the text field, at its start with `placement="start"`; Escape inside it gives the focus back to the text field, where it went to the page.
- **Empty states:** the markup of #104, white space alone and an empty state created by script show the circle, where the plate stayed empty; an `<svg>` or an emoji hides it. Without an action an empty state is 164 px high in Chromium and WebKit and 166 px in Firefox, as GlassKit's own, where it was 180 and 182.
- **Unchanged:** the docs, the showcase and the landing pages of 1.44.0, in both languages, look the same with this release in all three engines, but for the empty table in the example of `<glk-table>`, 16 px lower without an action; below it the pages match pixel for pixel once shifted by those 16 px. All hidden parts in their shadow roots are hidden, one more on each docs page: the empty action row.

---

## [1.44.0] – 2026-12-03

Versions stay aligned with GlassKit at 1.44.0, which this release is built against (peer dependency `>=1.44.0`).

### Added

- **A new element: `<glk-code>`, a code block with a copy button.** Text to read and to copy — what a webhook sends, the names of its signature headers, a command — had no place of its own: `.glass-prose pre` has no caption, no copy, no wrap and no keyboard access to a block that scrolls. GlassKit 1.44.0's `.glass-code`: a `<figure>` named by its `caption`, the text in the fixed-width font in a well.
  - The text is the element's own, whitespace kept, the line break after the opening tag and the indent before the closing one left out; or a `<pre>` the page highlighted itself, slotted with its markup and colours. `language` is passed on as `data-lang` on the `pre` part; the element highlights nothing.
  - Long lines scroll sideways inside the block, never the page; `wrap` breaks them and keeps their indent. Above `max-height` the block scrolls down and its last 16 px fade. A block that scrolls is a tab stop, a group named by the caption, and the arrow keys move it.
  - `copy` adds a button at the caption's end, "Copy: Example payload": a check, and "Copied" in its name and in a polite live region for two seconds (`copy-label`, `copied-label`). `glk-copy { copied, text }` after every press; where the browser refuses the clipboard also `glk-error { name, message }`.
  - `inline` is one value on a row: the caption above it, the value in a small well, the button at the row's end.

  ([#98](https://github.com/JUNGHERZ/GlassKit-Elements/issues/98))
- **One copy behaviour for `<glk-input copy>` and `<glk-code copy>`: `src/clipboard.js`.** The clipboard, the check, the name and the live region are one module now; `<glk-input>` keeps its behaviour, events and texts, the same in all three engines as in 1.43.0. ([#98](https://github.com/JUNGHERZ/GlassKit-Elements/issues/98))
- **A new element: `<glk-pager>`, the foot of a long list or table.** Tables of thousands of rows had no way to say where the user is and move them on. GlassKit 1.44.0's `.glass-pager`, a `<nav>` landmark named by `label`. The page loads the rows; the pager shows the state and reports the user's wish.
  - At its start the range, "1–50 of 1,238" (`range-label`), a polite status: a new page is said once. `total-approx` makes the total a lower bound, "more than 10,000" (`approx-label`): no last page, next stays on.
  - Previous, the page numbers and next: at most `numbers` slots (7), the gaps counted, and once there are more pages always that many — "1 2 3 4 5 … 25", "1 … 11 12 13 … 25" — so the row keeps its width and next stays under the pointer while paging. The current page carries `aria-current="page"`; previous and next stay in the tab order at the ends, with `aria-disabled`. Numbers follow `locale`, else the `lang` around the element.
  - `jump` adds "Go to page" and a field — from that many pages on, when it holds a number: Enter goes, Escape restores the current page, a number out of range goes to the first or the last page, and the field selects its content when it takes the focus. `page-sizes` adds "50 per page", a button that opens a `<glk-menu>` of the sizes.
  - `glk-page-change { page, via }` and `glk-page-size-change { pageSize, page }` come first and are cancelable: not cancelled, the element sets `page` itself; cancelled, the page loads the rows and then sets it. A smaller total that leaves the page beyond the last one sends `glk-page-change` with `via: "total"`.
  - Below `narrow-below` (600 px) of its own width it keeps the range, previous and next, measured on a probe without height, so its own height never starts a ResizeObserver loop. `size="lg"` makes the buttons 44 px, as a coarse pointer does.

  ([#101](https://github.com/JUNGHERZ/GlassKit-Elements/issues/101))
- **Three new elements for small figures: `<glk-distribution>`, `<glk-meter>` and `<glk-columns>`.** A summary row under a table, a list of groups or a tile needed marks for what the records add up to, drawn by hand or with a chart library. GlassKit 1.44.0's `.glass-distribution`, `.glass-meter` and `.glass-columns`, marks without text beside the figure in GlassKit's `.glass-figure-line`; each element is the mark, named from its data in the page's language.
  - `<glk-distribution>`: a bar split into `parts` (`{ label, value, tone? }`) in proportion to their counts, an image named "Status of 1,238 records: Open 980, Pending 221, Done 37". The first three take GlassKit's categorical palette by their place in the list, never their rank, further ones the grey (`colored`); a part at zero draws nothing and the others keep their colours; past `max-parts` (20) the rest is one part "Other" (`other-label`). `variant="list"` shows the detail rows: the name in a tinted badge, a bar as long as the share of the largest, the count and the share in tabular figures.
  - `<glk-meter>`: one share against its whole, `role="meter"` with `aria-valuenow`, `-min`, `-max` and `-valuetext` (`value-text`, else the percentage); a fill in `--gl-palette-1` or a `tone` — `success`, `warning`, `error`, `info`, `neutral`, a colour — in a track tinted in it; `size="sm"`.
  - `<glk-columns>`: one column per period (`values`, `period-labels`), the current one in colour (`current`, negative from the end), an image named "Records per week: W38 84, …, W49 41 (current)"; `axis` adds the scale, 0, the half and a round top (94 → 100), and the first and the last period.
  - `interactive` turns parts, rows and columns into buttons with GlassKit's focus ring, named by `part-label` and `column-label` ("Open, 980 records, filter"): `glk-part { index, label, value, share }` and `glk-column { index, period, value, current }`. Without it the marks take no focus.

  ([#97](https://github.com/JUNGHERZ/GlassKit-Elements/issues/97))
- **A new element: `<glk-month>`, records per day in a month.** A page that shows tickets by due date or orders by the day they ship had a picker, `<glk-calendar>`, and no place for the records themselves. GlassKit 1.44.0's `.glass-month`: a view, not a picker, with the same `month`, `locale`, `week-start` and `today` as the calendar, and the same date code.
  - `items` takes the records by day, `{"2026-11-05": [{ id, label, tone, href }]}`, or as an array with a `date` each. An item with `href` is a link, else a button; `tone` is a GlassKit tone or any CSS colour. A day shows `max-items` of them, 2 unless set, then a button "+2", named "2 more on 5 November", that opens all of them in a popover; `glk-more` can stop it. Children with `slot="2026-11-05"` are a day's own markup.
  - The days are a `role="grid"` with one tab stop: the arrows by a day or a week, Home and End, PageUp and PageDown; each day a gridcell named "Thursday 5 November, 4 items", today with `aria-current="date"`. Enter moves into a day's items, Escape goes back. `glk-day { date }` for a day's free space, `glk-item { date, id, item }`, cancelable, for an item; `glk-month { month, from, to }` when the user moves to another month, with the six weeks to load.
  - The head has the arrows, "Today", `slot="meta"` for a line such as "by due date", `slot="head-actions"`, and a switch between month and week (`view`, `glk-view`; `switch-hidden`). `view="week"` shows a week with all its items. Narrower than `list-below`, 640 px of its own width unless set, the days stand one below the other. `slot="empty"` holds a `<glk-empty>` in place of the grid. `labels` words it in the page's language.

  ([#99](https://github.com/JUNGHERZ/GlassKit-Elements/issues/99))
- **A new element: `<glk-split>`, a surface for wide tools that gives way by its own width.** Wide admin editors — sections, a form, the chosen field — sat in a layout that asked the window, and folded too late when a pane opened beside them. GlassKit 1.44.0's `.glass-split`: a rail of navigation, the work area and a column of details on three panes of glass. The element measures its own width, never the window's, and its parts give way in a fixed order.
  - Below `rail-below` (1460 px) the rail folds into a button, first in the work area's head (`slot="head"`). It names where the user is, `rail-label` and `slot="rail-button-label"`: "Sections: Projects", and opens the rail in a `<glk-popover>`; a link or a button chosen there closes it.
  - Below `aside-below` (1040 px) the details become a modeless `<glk-sheet>` inside the element, over the end of the work area, which keeps its width; below `aside-bottom-below` (900 px) a sheet from below, 12 px from the sides and the foot. `aside-open` is the sheet's state; Escape or its close button closes it, and `glk-split-aside { open: false }` tells the page to clear the choice.
  - From `cap` (2240 px) on the surface is capped and centred, and the columns take their wide widths; below `aside-narrow-below` (1160 px) the details take their narrow one.
  - The content moves, not a copy: only the element's own slots change places. A focus in the rail when it folds goes to the button; when the rail comes back while its popover is open, the popover closes and the focus stays on the same row. A focus in the details stays where it is, the caret too, when the column becomes a sheet — the sheet opens for it — and when it becomes a column again. A change of layout swaps column and sheet in place, without a slide.
  - The rail is a navigation landmark named by `rail-label`, the details a complementary region and, as a sheet, a modeless dialog named by `aside-label`. `layout` is `{ rail, aside, width }`; `glk-split-layout` goes out once measured and after each change of layout, not on every resize. Slots `rail`, `rail-foot`, `head`, `aside-head`, `aside`, `aside-foot` and the default one for the work area.

  ([#100](https://github.com/JUNGHERZ/GlassKit-Elements/issues/100))
- **A new element: `<glk-chip-field>`, chosen values as chips inside a field.** A record that links to several others, a choice that allows several values, tags: `<glk-input>` holds one text, `<glk-select>` one choice. GlassKit 1.44.0's `.glass-chip-field`, with a list of suggestions while typing.
  - The input is an ARIA 1.2 combobox, `aria-expanded`, `aria-controls`, `aria-autocomplete="list"` and `aria-activedescendant` into a `role="listbox"`: Down and Up move through the list, Enter adds, Escape closes the list and then clears the text. A chosen value shows a check and stays in the list; with `multiple`, choosing it again removes it. No match is a row of its own (`empty-label`, `slot="empty"`), and `loading` shows two skeleton rows while the page fetches.
  - Typing emits `glk-input { query }`. The element filters `options` by label and detail; with `filter="none"` the page filters or fetches them. `options` are `{ value, label, detail?, tone?, href?, icon?, disabled? }`, and `selected` gives the labels of chosen values that are not among them.
  - The chips are a list named "Linked orders, 3 chosen". Left at the start of the input moves onto the last chip, Left and Right move between them, Backspace or Delete removes the focused chip and moves to its neighbour, and Backspace in the empty input removes the last one. The × of each chip, "Remove Order 2988", shows while the field has the focus, on a 24 px target. Additions and removals are said politely.
  - `kind="link"` draws records that follow their `href` and emit `glk-chip { value, option }`, cancelable; `kind="choice"` pills in each value's tone, as `<glk-badge tone>` draws them; `tag`, the default, plain pills. `free` makes typed text a value, with a row "Create “…”"; `slot="footer"` holds rows of the page's own, reached by Tab.
  - `fold` folds the chips past the first line into "+n" while the field has no focus, a button named "2 more" that opens it. The element measures once per change of its width, its chips or its state, through a probe of no height, so a fold starts no ResizeObserver loop. `max-rows` caps the rows of a focused field.
  - The list opens in the top layer, as wide as the field, below it or above it where the window leaves no room: a card with `overflow: hidden` and a `<glk-sheet>` do not cut it off, and in a sheet Escape closes the list before the sheet.
  - Form-associated, with one entry per value under `name`. `required` reports `valueMissing` and, after a submit or once the last chip goes, shows the field's error edge and "Choose at least one" (`required-label`); `readonly` keeps the chips and their links without × and input; `disabled` and a disabled fieldset stop everything. A page that marks changed fields uses `::part(field)` and `slot="label-end"`.

  ([#102](https://github.com/JUNGHERZ/GlassKit-Elements/issues/102))

### Fixed

- **`--gl-list-trailing-shrink: 1` on a `<glk-list>` works (#91), with GlassKit 1.44.0.** The trailing slot gives way before the title does, as far as it can: text in it wraps, while a badge or a button keeps its width. In 1.43.0 the token had no effect. A list at 360 px with a title that needs 163 px and a trailing text of 265 px: the title kept 41 px; now it has all 163, and the text wraps over two lines.
- **`<glk-badge>` and `<glk-button size="… auto">` keep their text on one line, with GlassKit 1.44.0.** In a row that gave way, they broke it over two or three lines.
- **A contained sheet opened in WebKit no longer scrolls the page.** `<glk-sheet modeless contained>` restored the page's scroll position after `show()`, but WebKit then scrolled a frame later to the first focus inside the sheet, which was still waiting to slide in. On the page of [#95](https://github.com/JUNGHERZ/GlassKit-Elements/issues/95) the page moved by its pane's offset of 120 px. The element now restores the position once more before the frame is drawn. Chromium and Firefox did not scroll.

### Compatibility

- **`<glk-badge>` and `<glk-button size="… auto">` no longer break their text,** with GlassKit 1.44.0: a long label in a narrow place runs out of its pill instead.
- **`<glk-input copy>` takes its copy from `src/clipboard.js` now,** shared with `<glk-code>`. Its events, texts and timing are those of 1.43.0: the same steps print the same lines with both bundles.

Measured in Chromium 153, WebKit 26.6 and Firefox 151 with the issues' own pages and the elements themselves. Each behaviour above works in all three engines: the copy and its confirmation, a block that scrolls by the keyboard; the pager's buttons, its jump field and its menu of sizes by keyboard and pointer, its narrow row; the marks' names and the meter's values, interactive parts by Tab, Enter and Space; the month's grid by the arrows, Home, End, PageUp and PageDown, into a day's items and back, "+n" and its list; the split's folding at its thresholds with the focus kept, its sheet at the end and from below; the chip field's combobox, its chips by the arrows, Backspace and Delete, folding, the form, and its list in the top layer inside a card, a modal and a side sheet. No console errors and no ResizeObserver loop errors.
**Unchanged:** the regression pages of 1.35 to 1.43 print the same lines, but for the timing of animation frames; the pages of 1.43.0 look the same with this release, but for the text smoothing of a few badges in Chromium, a pixel at most.

---

## [1.43.0] – 2026-12-03

Versions stay aligned with GlassKit at 1.43.0, which this release is built against (peer dependency `>=1.43.0`).

### Added

- **A new element: `<glk-file-picker>`, a place to drop a file or to choose one.** The first step of an import needed a zone of its own, with its own drop handlers, states and styles. GlassKit 1.43.0's `.glass-dropzone`: an icon, a line (`label`), one of help (`hint`) and a button that opens the file dialog, behind a dashed edge.
  - A file dragged over it lights it up. Dropped or chosen, it is checked against `accept`, file name endings, MIME types and whole kinds such as `image/*`, as the dialog reads them; the user can switch the dialog's filter off.
  - A file that passes is taken: `glk-change { file, name, size, type }`, and the zone shows its name and size (`state="ready"`). Nothing is decoded or resized; the page gets the `File`.
  - One that does not: `glk-reject { file, name, size, type, reason: "type" }`, and the zone turns to the error tone with its message (`state="wrong"`) and a button to choose another. A listener words the message for the file it got, `message` or `slot="message"`: "This is an Excel file. Save it as CSV first."
  - `state="busy"` while the page reads the file shows its name and a progress bar, `progress` from 0 to 1, running while it is unset. `reset()` returns to the start.

  ([#86](https://github.com/JUNGHERZ/GlassKit-Elements/issues/86))
- **`<glk-image-picker>` takes a dropped file, and checks its kind.** A file dragged onto it is taken as one chosen in the dialog, under a dashed frame while it is over the picker; until 1.43.0 the browser opened it in place of the page. `accept` is checked for every file before decoding: one of another kind ends in `glk-error { reason: "type" }`, an undecodable one in `reason: "decode"`. ([#86](https://github.com/JUNGHERZ/GlassKit-Elements/issues/86))
- **A span of days in `<glk-calendar>`: `range` and `presets`.** A filter by date needs a span; a second click replaced the first.
  - The first click, Enter or Space sets one end, the second the other, in either order; the days between lie on a band, and while the second end waits the pointer previews the span. Shift with an arrow key extends the span from the day the focus left, Escape lets go of a first end.
  - `value` is an ISO 8601 interval, `"2026-11-01/2026-11-30"`, the properties `from` and `to` its ends; `glk-change { value, from, to }` once both are set. The ends are pressed, and the span is said in a live region.
  - `presets="today,last-7,this-month,last-month"` puts chips above the month that choose their span and show its month: `today`, `yesterday`, `last-7`, `last-30`, `last-90`, `this-week`, `last-week`, `this-month`, `last-month`, `this-year`, `last-year`. `preset-labels` names them, a JSON object by key; the chosen one stays marked while the span is its own, and `glk-change` names it (`preset`). `slot="presets"` takes chips of the page's own in the same row.

  ([#81](https://github.com/JUNGHERZ/GlassKit-Elements/issues/81))
- **`<glk-table>` sorted by several columns, with an action beside a header.**
  - `sort` takes a list of keys, `"status due"`, and `direction` a list to match. From two keys on each sorted header shows its rank after the arrow. ARIA allows `aria-sort` on one header only, the first key's; each sorted button is described by `rank-label`, "sort key 2, descending" unless set. A click sorts by that column alone, Shift+click adds it as the next key, turns it round and takes it out again. `glk-table-sort` carries `keys: [{ key, direction }]` beside `key` and `direction`, cancelable as before, and `sortKeys` gets and sets the list.
  - Children of a header cell that are controls, a `<glk-menu>` for the column, a button, a link, or that carry `slot="header-action"` or `data-header-action` stay out of the sort button, beside it at the cell's end. Until 1.43.0 they were moved into the button, a button in a button, which assistive technology read as one control. Content of a sortable header that arrives later joins its button, so the result no longer depends on how the page renders.

  ([#82](https://github.com/JUNGHERZ/GlassKit-Elements/issues/82))
- **`<glk-table>` keeps its foot in view: `sticky-footer`.** A row that sums up the columns scrolled away with the body. The rows of `<tfoot>` now stick to the bottom of the wrap while the body scrolls, on the header's ground; the first cell stays with `sticky-first`. A summary row in `<thead>` carries `data-summary`, so that the column names come from the row above it. As cards, the foot is a card of its own with the names of the columns. ([#83](https://github.com/JUNGHERZ/GlassKit-Elements/issues/83))
- **A last option that holds the rest: `<glk-segmented overflow="menu">`.** A row of saved views had room for one line, and the options that did not fit ran past its edge. The element measures itself and folds what does not fit into a last option that opens a `<glk-menu>` of them, the chosen option never among them: it takes the place of the last one shown. A choice in the menu emits `glk-change { value }` as one in the row, and the focus goes to the chosen option. `more-label` words the option, `"{count} more"` unless set; the counts of the folded options show on it as their sum, or as a dot (`more-badge="dot"`, or where one is no number). ([#80](https://github.com/JUNGHERZ/GlassKit-Elements/issues/80))
- **`<glk-segmented overflow="scroll">` shows where more options wait.** While the row can scroll towards its start or its end it carries `data-more-start` or `data-more-end`, and GlassKit fades it out over 24 px there, right to left too. ([#96](https://github.com/JUNGHERZ/GlassKit-Elements/issues/96))
- **An inherited value and a denial: `inherited`, `state="denied"` and `indeterminate` on `<glk-checkbox>`, `inherited` on `<glk-segmented>`.** For a matrix of rights where most cells take a general rule's answer.
  - `inherited` shows `checked` as the value that applies from elsewhere: a dashed edge, a muted fill for "yes", described as "inherited" (`inherited-label`). On `<glk-segmented>` a dashed frame and the option outlined.
  - `state="denied"`: a cross on the error colour, unticked, described as "denied" (`denied-label`).
  - `indeterminate`, as a property and an attribute, reaches the inner checkbox now and is read as mixed; a click makes it whole.
  - A click on either emits `glk-change { checked, inherited, state }`; the page decides what follows and removes the attribute when it sets the value here.

  ([#89](https://github.com/JUNGHERZ/GlassKit-Elements/issues/89))
- **A checkbox and a radio on a picture: `on-media`.** The unticked box took the colours of the photo below it and could hardly be seen on a light one. With `on-media` it lies on an opaque plate with a white edge, ticked or not, in both themes, with a larger target. ([#93](https://github.com/JUNGHERZ/GlassKit-Elements/issues/93))
- **`<glk-list cards>`: rows as separate cards.** Every row a pane of glass of its own with a gap between, keeping the row's layout, where tiles in one column put the icon above the title; a chosen row wears a ring in the accent colour. ([#90](https://github.com/JUNGHERZ/GlassKit-Elements/issues/90))
- **`<glk-list stack-below="400px">`: the trailing content under the title in a narrow row.** Measured on the list itself; below that width every row puts its trailing content under its text, where two buttons kept their width and cut the title to nothing. ([#91](https://github.com/JUNGHERZ/GlassKit-Elements/issues/91))
- **`<glk-list drop="list">`: a list that takes a dragged item as a whole.** A column of a board whose order the page keeps lights up wherever the item is over it, with no line between rows; `glk-sort` says `to: { container, index: null }` and `target: null`. Not cancelled, the item goes to the list's end and the page puts it where its order says; its own items cannot land in it again, and the keyboard passes such a list in one step. `drop-label` words what the drop does, "Set to Done", in the lit list. ([#94](https://github.com/JUNGHERZ/GlassKit-Elements/issues/94))
- **A secret in `<glk-input>`: `reveal`, `copy`, `mask="last4"` and `locked`.** `reveal` on a password field adds a button that shows and hides the value, `aria-pressed`, the focus and the caret staying in the field, and emits `glk-reveal { shown }`. `copy` puts the whole value on the clipboard, `glk-copy { copied }`, and says "Copied" for a moment. `mask="last4"` shows a read-only value as dots and its last four characters, while `value`, the form and the copy keep the whole of it. `locked` shows dots only, no buttons, and `slot="reason"` in their place. ([#88](https://github.com/JUNGHERZ/GlassKit-Elements/issues/88))
- **A reference above the text of `<glk-textarea>`: `slot="reference"`.** The message being replied to, inside the field's box at its top, up to two lines with an ellipsis, a bar in the accent colour at its start and a button of the page's at its end. The field keeps its height free, measured, and it describes the field. ([#85](https://github.com/JUNGHERZ/GlassKit-Elements/issues/85))
- **The whole window for a picture: `<glk-modal variant="media">`.** The window less its safe areas, a dark scrim in both themes, no card: a head bar with the title, `slot="meta"` and `slot="head-actions"`, a close button that is always there (`close-label`), and a body that centres a picture and fits it whole. Escape closes as before; the arrow keys stay the page's, for a gallery. `slot="meta"` works on the card as well. ([#87](https://github.com/JUNGHERZ/GlassKit-Elements/issues/87))
- **Tones and a small size for `<glk-status>`: `tone`, `size="sm"` and `slot="action"`.** `tone` is `info`, `success`, `warning` or `error`, with an icon of its own where none is slotted; `size="sm"` a one-line hint inside a card or a list row; `slot="action"` one small button at the end, which wraps below the text where the line is too narrow. ([#92](https://github.com/JUNGHERZ/GlassKit-Elements/issues/92))
- **More tones for `<glk-progress>`, and a tinted track: `variant="warning"`, `"neutral"`, `"primary"` and `tinted`.** A property `variant` too. ([#84](https://github.com/JUNGHERZ/GlassKit-Elements/issues/84))

### Fixed

- **A sheet from below keeps its head and actions in view.** Through GlassKit 1.43.0 its body scrolls between them, as a side sheet's does since 1.42.0, also with `contained`. ([#95](https://github.com/JUNGHERZ/GlassKit-Elements/issues/95))
- **A second header row under `sticky-header` sticks below the first.** Both stuck at the top, and the second covered the column names; the element measures the rows now and sets their offset. ([#83](https://github.com/JUNGHERZ/GlassKit-Elements/issues/83))
- **A `<glk-status>` without an icon starts its text at its padding.** The empty place of the icon kept a gap of 12 px before the message.
- **A segmented row reports none of its menu's events to the page:** a choice in the menu of folded options is a `glk-change`, not a `glk-select`.

### Compatibility

- **`sort` on `<glk-table>` is a list now, separated by spaces.** A key with a space in it, `data-sort="due date"`, reads as two keys; give such keys a word of their own.
- **Controls put into a sortable header stay beside its sort button.** A page that relied on their place inside the button, or moved them out itself, finds them beside it.
- **A sheet from below is a column now:** its body scrolls, not the panel. Content with margins at its top and bottom stands a little further from the head and the actions.
- **`<glk-status>` without an icon:** its text starts 12 px further at the start.

Measured in Chromium 153, WebKit 26.6 and Firefox 151 with the issues' own pages and the elements themselves. Each behaviour above works in all three engines: the menu of folded options with the keyboard and the pointer, the edges of a row that scrolls, right to left too, the span of days by pointer, keyboard and preset, the drops of the file and the image picker, a whole list as a drop target, the stacked row at 300 px, the caret kept in a password field while its value shows, and the sticky foot and second header row. The contrast of the new parts is in GlassKit 1.43.0's changelog. The landing pages render as in 1.42.1; in the docs and the showcase a status without an icon starts its text at its padding, and the segmented rows that scroll fade out where more options wait.

---

## [1.42.1] – 2026-12-03

Versions stay aligned with GlassKit at 1.42.1, which this release is built against (peer dependency `>=1.42.1`).

### Fixed

- **Controls on the other glass read as on a card.** 1.42.0 gave the controls on a `<glk-card>` the values of a dialog, but a list, an accordion's item, a popover and the others are glass as well, and in dark mode the chosen option of a `<glk-segmented>` read 3.4:1 on an accordion item in a card, a tertiary `<glk-button>` 2.8:1 on an open accordion item and 2.9:1 in a popover. GlassKit 1.42.1 gives the controls on that glass a card's values, and on other glass the deeper ones:
  - the controls in a `<glk-list>` and on its tiles, in a `<glk-accordion-item>`, a `<glk-popover>`, a `<glk-menu>`, in the rows of a `<glk-table>` as cards and among the actions of a `<glk-textarea>`;
  - a list or an accordion in a `<glk-card>`, a popover over one, a card in an accordion's item take the deeper ones. Each glass surface marks what lies in it, through slots and shadow roots, so none of these elements needs an attribute or code of its own;
  - a `bare` and a `grid` list have no glass of their own and take what lies around them, and a `<glk-modal>` or `<glk-sheet>` keeps the dialog's values wherever it stands in the document.

  ([GlassKit #34](https://github.com/JUNGHERZ/GlassKit/issues/34))

### Compatibility

- **Lists, accordions, popovers, menus, tables as cards and text areas with actions look a little different in dark mode,** as cards did in 1.42.0: the segmented track, the tertiary buttons and the neutral badges in them lie in a well, the tinted badges on a darker scrim.

Measured in Chromium 153, WebKit 26.6 and Firefox 151 with the elements themselves, each glass once on the page and once in a `<glk-card>`: the controls in a list, on a tile, in an accordion item, a popover, a table's row as a card and among a text area's actions take a card's values on the page and the deeper ones in the card, in all three engines. A `bare` list in a card keeps the card's values, a `<glk-card>` in an accordion item takes the deeper ones, and a `<glk-modal>` that stands in a card keeps the dialog's. For the contrast, GlassKit 1.42.1's changelog has the figures. The landing pages and the showcase render as in 1.42.0; in the docs the tinted badge in a list row and the one on a tile lie on the darker scrim.

---

## [1.42.0] – 2026-12-03

Versions stay aligned with GlassKit at 1.42.0, which this release is built against (peer dependency `>=1.42.0`).

### Added

- **Rows to choose in `<glk-table>`: `selectable`.** A list of records that the page acts on in bulk, to archive, export or assign, needed its own checkbox column, and a table rendered again lost what was ticked.
  - `selectable` adds a first cell with a checkbox to each row of the body, GlassKit 1.42.0's `.glass-table__select`, and one to the header that chooses all rows of the body, mixed while some are and disabled while there are none. A cell in the foot stays empty.
  - A row is known by its `data-key`, else by its place in the body. Give rows that are sorted or paged a `data-key`.
  - A click toggles a row, Shift+click the range from the last row clicked, without selecting the text between them, and Space on a focused box toggles it as on any checkbox. Each change by the user emits `glk-table-select { keys, via }`, with `via` `"row"`, `"range"` or `"all"`.
  - The property `selected` holds the keys, also of rows not shown: another page of results, or rows that come back after the page rendered them again. The page sets it too, without an event.
  - A chosen row has the class `is-selected`, tinted by `--gl-table-selected-bg`; the box is what assistive technology reads. Each box is named after the first cell of its row, "Select Spring opening": `select-label` words it, with `{row}` where the name goes, and `select-all-label` the header's, "Select all rows". As cards the box stands at the card's start, without a label.
  - The issue's sketch, with the two labels added.

  ([#72](https://github.com/JUNGHERZ/GlassKit-Elements/issues/72))
- **A fixed first column in `<glk-table>`: `sticky-first`.** The cells that name the rows stay at the inline start while a wide table scrolls sideways, GlassKit 1.42.0's `.glass-table--sticky-first`. Once the table scrolls they lie on a ground of their own, with a shade at their end edge where the other columns pass under them, and the frame draws no shade at its start. With `sticky-header` the corner lies above both, and the column of checkboxes stays with the first one. As cards nothing changes.
  - The ground is `--gl-table-sticky-bg`, else `--gl-table-header-bg`, as the issue proposed, and else the theme's middle background, solid. At the 94 % of the actions' ground the names of the columns passing under the first one showed through it.

  ([#71](https://github.com/JUNGHERZ/GlassKit-Elements/issues/71))
- **A list header that folds and counts: `collapsible`, `collapsed` and `count` on `<glk-list>`.** A long form or a board of sections had no way to fold one of them.
  - `collapsible` makes the header a button, GlassKit 1.42.0's `.glass-list__fold`: a chevron that turns, the name, and at its end the number of items, which stays while the list is folded. The button says `aria-expanded` and names the list it controls; its label is the control text, which reads 4.5:1 on glass where the muted header did not.
  - `count` sets a number of the page's own, for a list that loads its rows later, and `count=""` shows none. Items added, removed, hidden or shown change the count.
  - `collapsed` folds the list. A press on the header toggles it and emits `glk-toggle { collapsed }`, and so does a drag that opens it; set by the page, it emits nothing.
  - Folded, the items stay in the DOM, out of sight and out of the tab order. The focus in a list that folds goes to its header.
  - Parts `fold` and `count`.

  ([#75](https://github.com/JUNGHERZ/GlassKit-Elements/issues/75))
- **Empty and folded lists take a dragged item.** The lists of a sort `group` take an item where no item can.
  - An empty list takes it on its body and its header. While a drag is on, it is as high as GlassKit's `--gl-sort-empty-min-height`, 56 px, and lights up as a whole under the pointer.
  - A folded list takes it on its header, at its end, and opens when the pointer rests on it for 600 ms, the delay a tree's closed items have. The header of an open list takes the item before its first one.
  - The keyboard goes on from list to list: ArrowDown past the last place into the next list of the group, in the order of the page, ArrowUp before the first into the one before it, announced with the list's name. A folded list takes the item at its end, and the drop opens it, so the item keeps the focus.
  - For such a drop `glk-sort` has `target: null` and `to: { container: the list, index }`. `glk-sort-over` names the `container` the item would land in now, for every target.
  - The issue's first shape, one list per section, as it exists. It left open whether a keyboard drop opens a folded list; it does, so the focus stays on the item.

  ([#75](https://github.com/JUNGHERZ/GlassKit-Elements/issues/75))
- **Columns and tiles in `<glk-menu>`: `columns` and `tile`.** A palette of several groups, such as the field types of a form builder, scrolled in one narrow column although a wide screen had room for all of it.
  - `columns="2"` lays the items out in two columns, GlassKit 1.42.0's `.glass-menu--columns`, and lets the panel grow to `--gl-menu-max-width`, 640 px. The items of each `<glk-menu-group>` flow into the columns, the group's label and the separators span them. A window up to 480 px wide gets one column again.
  - The arrow keys follow the layout: Down and Up within a column and on into the next or the previous one at its end, Left and Right across a row, where they stop at its edge. Home, End and typed letters keep the order of the items.
  - `tile` on `<glk-menu-item>` puts the icon on a tinted tile, 26 px, in the item's `--gl-menu-item-tone`. In dark mode the icon takes GlassKit's `--gl-tone-lift`: a mid-tone such as `#7c3aed` read 1.2:1 on its tint, now 3.2:1. Part `icon` on the icon's box, and `--gl-menu-icon-size` (18 px) sizes it.

  ([#74](https://github.com/JUNGHERZ/GlassKit-Elements/issues/74))
- **A sheet inside a pane: `contained` on `<glk-sheet>`.** A modeless sheet beside a table covered the page's header and the panes beside it. `contained` places it against the nearest positioned element around it, GlassKit 1.42.0's `.glass-sheet-overlay--contained`: the side inset measures from that box, and a sheet from below rises no higher than 88 % of it. A modal sheet lies in the top layer, which no element holds, and there it changes nothing. ([#73](https://github.com/JUNGHERZ/GlassKit-Elements/issues/73))
- **Actions and a hint in `<glk-textarea>`: `slot="actions"`, `hint`.** A prompt or a message field had no place for its send button.
  - `slot="actions"` lies inside the field's box, at its bottom end corner, on GlassKit 1.42.0's `.glass-textarea-wrap`. The field keeps the height of the actions free at its bottom, measured, so the text never runs under them, and only what can be used takes the pointer: a click beside the button lands in the field.
  - While the field is disabled or read-only, the slotted controls are disabled too, and enabled again after; a control the page disabled itself stays so.
  - `slot="hint"`, or the `hint` attribute for plain text, is a line below the field and describes it, beside the counter.
  - A page sends from the button's `glk-click` and from Ctrl+Enter or Cmd+Enter with a `keydown` listener of its own, as the docs show. `glk-change` reports a value that is done, on those keys and also on leaving the field, and a click on the button leaves it.
  - Parts `field` (the text area), `box`, `actions` and `hint`.

  ([#79](https://github.com/JUNGHERZ/GlassKit-Elements/issues/79))
- **A square button for an icon alone: `size="icon"` on `<glk-button>`.** As wide as it is high, combined as `auto` is: 56, 44 (`sm icon`) or 64 px (`lg icon`), and 40, 32 or 48 px in the compact density. `aria-label` names it, or a `<glk-tooltip as-label>`. ([#76](https://github.com/JUNGHERZ/GlassKit-Elements/issues/76))
- **The pill's size and inner button: `--gl-pill-size` and part `button` on `<glk-pill>`.** 46 px as before, 40 px in the compact density; a toolbar sets its own. ([#76](https://github.com/JUNGHERZ/GlassKit-Elements/issues/76))
- **A small segmented control: `size="sm"` on `<glk-segmented>`.** A row of about 32 px beside small buttons in the head of a pane, for a view switch or a preview switch of icons alone, whose options are 26 px square. GlassKit's `--gl-segmented-padding`, `--gl-segmented-item-padding` and `--gl-segmented-icon-item-size` set another size. The issue asked for icon options of 28 to 32 px in the compact step; 26 px keeps the row at 32 px and stays above the 24 px of WCAG 2.5.8. ([#78](https://github.com/JUNGHERZ/GlassKit-Elements/issues/78))
- **A badge in a tone of the page's own: `tone` on `<glk-badge>`.** For the values of a choice that are no states: a shift that is early, late or at night, the kind of a record, a team. GlassKit 1.42.0's `.glass-badge--tone` gives it a tint of the colour, a stronger border, and a third of it in the theme's text colour as text, so any tone reads 4.5:1 in both themes, chosen or not. A colour as the value, `tone="#7c3aed"`, sets `--gl-badge-tone` on the badge; `tone` without one takes the token from the element around it, a cell or a column. The issue offered a free tint or a set of named tones; this is the free tint, since a mix with the text colour reaches every tone at once. ([#77](https://github.com/JUNGHERZ/GlassKit-Elements/issues/77))
- **Controls that read on a card, and on glass on glass: `nested` on `<glk-card>`.** In dark mode the controls on a card on a card fell to 2.0 to 2.7:1. GlassKit 1.42.0 gives the controls on a card the values a modal and a sheet give theirs, and glass on glass deeper ones. A `<glk-card>` finds the glass around it itself, on every connect: another `<glk-card>`, a `<glk-modal>` or a `<glk-sheet>`, or an element with `.glass-card`, `.glass-modal` or `.glass-sheet`, through slots and shadow roots. `nested` marks a pane of another kind. The controls of the elements on it, `<glk-segmented>`, a tertiary `<glk-button>` and `<glk-badge>`, follow on their own. ([GlassKit #34](https://github.com/JUNGHERZ/GlassKit/issues/34))

### Changed

- **A side sheet keeps its head and its actions in view** (GlassKit 1.42.0). The body scrolls between them; before, the whole panel scrolled, and with long content the actions were out of sight until its end, where the head was gone. The issue offered an attribute for it, should existing pages keep the old way; the panel that scrolls as a whole has no use that the pinned one lacks, so it is the default. ([#73](https://github.com/JUNGHERZ/GlassKit-Elements/issues/73))
- **The compact density reaches `<glk-pill>`, `<glk-theme-toggle>` and `<glk-segmented>`** (GlassKit 1.42.0): the pill and the theme toggle are 40 px instead of 46, the segmented control a row of about 32 px instead of 42 and 44. ([#76](https://github.com/JUNGHERZ/GlassKit-Elements/issues/76), [#78](https://github.com/JUNGHERZ/GlassKit-Elements/issues/78))

### Fixed

- **A popover's trigger ran over what came after it.** In a narrow row, a trigger with a one-line label that ends in an ellipsis kept the width of its text. GlassKit 1.42.0's `.glass-popover-anchor` is never wider than its place now, and the part `anchor` reaches it. ([#70](https://github.com/JUNGHERZ/GlassKit-Elements/issues/70))
- **Firefox scrolled the page to a modeless sheet that was still waiting to slide in.** The first focus that `show()` gives scrolled the page, or the pane of a contained sheet, to the panel outside its box. The sheet puts them back where they were. ([#73](https://github.com/JUNGHERZ/GlassKit-Elements/issues/73))
- **`<glk-textarea>` missed the same text sent twice.** After the page had set its value, the empty field after sending for instance, the same text typed again and sent with Ctrl+Enter or Cmd+Enter gave no `glk-change`, and leaving a field the page had cleared could report an empty value. A value the page sets, by property, attribute or form reset, is the start from which a change counts now. Since 1.35.0. ([#79](https://github.com/JUNGHERZ/GlassKit-Elements/issues/79))
- **The header of a numeric column in `<glk-table>` stood at the start** (GlassKit 1.42.0). It stands at the end now, above its figures, the sort arrow before the label, and the header row keeps its height. ([GlassKit #33](https://github.com/JUNGHERZ/GlassKit/issues/33))

Measured in Chromium 153, WebKit 26.6 and Firefox 151, the same in all three:
- **Table:** a click, a Shift+click on the third row after and before, the header's box twice and Space give the keys and `via` expected, with no text selected; the header's box mixed while some rows are chosen. Keys set by the page, one of them not in the table, survive the rows reversed and a row added; the names of the boxes follow the rows. As cards the box stands at the card's start. Scrolled sideways, the first column stays 44 px from the start, after the boxes, and no text shows through it.
- **Lists:** a drag into an empty list, onto the header of an empty one, onto a folded one (its count 3 after), a rest on a folded one (it opens and the item lands before its first), onto the header of an open one and into another group (cancelled) end as expected. The keyboard passes through five lists and back, with the announcements above; a keyboard drop into a folded list opens it with the focus on the item.
- **Menu:** two columns, Down from the end of the first column into the second, Left and Right across a row, Home, End and a typed letter in the order of the items; one column in a narrow window, where Down goes through all items.
- **Sheet:** a contained sheet stays in its pane, 16 px from its edges, and the page, scrolled 2030 px down, stays there in Firefox too; the body scrolls between head and actions.
- **Text area:** the actions stand 8 px from the end and the bottom; the last line of text ends where they begin; a click beside the button lands in the field.
- **Card:** a card in a card, in a modal, in a shadow root and in an element with `.glass-card` takes the nested values; a card on the page does not.
- **Pages:** docs, showcase and landing pages render as in 1.41.0, apart from the new sections and what GlassKit 1.42.0 changes. In dark mode segmented controls, tertiary buttons and badges lie in the well, their labels brighter, in the docs, on the showcase's cards and in the phone of the landing page. In light mode the header of the amount column stands flush with its figures, and a tinted badge on a card lies on the light scrim, one or two levels darker.

---

## [1.41.0] – 2026-11-19

Versions stay aligned with GlassKit at 1.41.0, which this release is built against (peer dependency `>=1.41.0`).

### Added

- **A theme toggle with light, dark and auto: `<glk-theme-toggle>`.** Pages built their own button for the theme, with two states and a script, and a page that follows the system's colour scheme could not offer that choice.
  - It is a round button, GlassKit 1.41.0's `.glass-theme-toggle`: the moon in the dark theme, the sun in the light one, and for auto the sun with an A. Auto follows the system's colour scheme, also when it changes while the page is open.
  - Each press moves on from auto to the theme the system does not show, then to the other one, and back to auto, so the first press always changes what one sees.
  - The choice goes on `<html>`: `data-theme` for the theme that is on, `data-theme-mode` for the choice itself, so every toggle of the page shows the same state. It is kept in `localStorage` under `storage-key` (`glk-theme`) and comes back on the next visit. An empty key keeps it for the page alone.
  - It is named by `label` and the state, "Theme: Auto", and `light-label`, `dark-label` and `auto-label` word the states. Property `mode`, `glk-change { mode, theme }` after a press, part `button`.
  - Until a choice was made, the page keeps its `data-theme`. `mode` names a start of its own, `mode="auto"` for a page that follows the system from the first visit.
- **The docs, the showcase and the landing pages use it** for their theme button, with a script in `<head>` that sets the stored choice before the page is drawn. The landing pages load the bundle for it now. The element count says 47 everywhere, where the landing pages' descriptions still said 29.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **Presses** on a page in the dark theme, with the system light: light, then auto (the page stays light), then dark, then light again. In auto the page turns dark at once when the system does, and the next press goes to light.
- **Two toggles and GlassKit's plain `.glass-theme-toggle`** show the same state after every press. The second toggle, named in German, reads "Darstellung: Automatisch".
- **Stored:** after a reload with auto stored and the system dark, the page comes up dark, in auto. With `storage-key=""` nothing is stored.
- **Keyboard:** Enter and Space move on, and the focus ring shows; WebKit's Tab does not reach buttons under Playwright. A `disabled` toggle does nothing.
- **Pages:** docs, showcase and landing pages render as in 1.40.0, apart from the theme button and the new section.

---

## [1.40.0] – 2026-11-04

Versions stay aligned with GlassKit at 1.40.0, which this release is built against (peer dependency `>=1.40.0`).

### Changed

- **A focus mark on every element, and one that can be seen: GlassKit 1.40.0's `--gl-focus-ring`.** It is one solid colour that follows the brand.
  - `<glk-button>`, `<glk-pill>` and the actions of `<glk-modal>` show an outline. They had no mark at all, and a page's own `:focus-visible` rule could not reach them in their shadow roots.
  - The rings of the other elements are solid and 2px wide. As tints they read 1.2 to 2.9:1, and GlassKit's orange reads 3:1 or more now. A darker brand can fall short on the brightest glass, a glow card in the middle of the page in dark mode, and sets the token.
  - In forced colors every element shows an outline in the text colour. `<glk-menu-item>` and `<glk-tree-item>` mark the focus on the host, so they have rules of their own for it.
  - A project that set `--gl-border-focus` or `--gl-shadow-focus` itself keeps its own ring until it drops them.
  - The rim of a folded level of `<glk-breadcrumbs>` as a drop target takes `--gl-color-primary`, as GlassKit's drop targets do now.

  ([GlassKit #32](https://github.com/JUNGHERZ/GlassKit/issues/32))

### Fixed

- **An open `<glk-sheet>` turned `modeless` held the page until it closed.** Set on an open sheet, `modeless` closes the dialog and shows it again without its modality. The dialog's `close` event comes late, finds it open again and left the lock of the modal sheet alone, so the page beside a side sheet did not scroll, by wheel or touch.
  - That hit a template that sets `open` before `modeless`, and a layout that switches a sheet at a breakpoint while it is open, such as turning a tablet.
  - The lock now follows the mode at the switch, as the issue proposed.
  - The issue's other idea, a counted API or a class on the root for pages with a lock of their own, is not part of this. `<glk-modal>` and `<glk-sheet>` already share one count, so one closing keeps the lock of the other.

  ([#69](https://github.com/JUNGHERZ/GlassKit-Elements/issues/69))
- **The docs' plain close button of a sheet lost its focus ring.** The example set `box-shadow: none` on `::part(close)`, which outranks the ring in the shadow root. It now brings the ring back on `::part(close):focus-visible`.

Measured in Chromium 153, WebKit 26.6 and Firefox 151, 1.39.0 against 1.40.0:
- **Focus:** a Tab through every example of the docs reaches 211 stops, and each shows a mark, at 5:1 or more on the docs' dark page. `<glk-button>` and `<glk-pill>` changed 0 pixels before.
- **Sheet, in a 1180 × 820 window:**
  - `open`, then `modeless`: the page scrolls by the wheel from 400 to 700, and `html` holds no `overflow`. Before, it stayed at 400 with `overflow: hidden`.
  - `modeless` removed again: the page is held, and let go on closing.
  - Switched four times in a row, it ends in the mode it was set to and lets go on closing.
  - With a `<glk-modal>` open too, the page stays held until the modal closes, and then scrolls. Before, it stayed held until the sheet closed.
  - An `overflow` of the page's own comes back at the switch.
- **Pages:** docs, showcase and landing pages render as in 1.39.0.

---

## [1.39.0] – 2026-11-01

Versions stay aligned with GlassKit at 1.39.0, which this release is built against (peer dependency `>=1.39.0`).

### Added

- **The switch at the row's end: `full` on `<glk-toggle>`, `<glk-checkbox>` and `<glk-radio>`.** With `label-position="start"` the switch stood right after its text. Nothing put it at the row's end outside a list row's `slot="trailing"`.
  - `full` spreads the control over its row. With `label-position="start"` the text stands at the row's start and the switch at its end, as in the settings of iOS, mirrored right to left.
  - The whole row is the label, so a click anywhere on it switches.
  - Without the elements, GlassKit 1.39.0's `--label-start` and `--full` do the same.
- **A summary in the accordion's head: `slot="summary"` on `<glk-accordion-item>`, and the part `summary`.** The fields of an entry stand in an accordion above its text, and closed, the head should show their values beside the title. A child with `slot="summary"` was not rendered at all, and the values in `title` took the title's size and wrapped it.
  - The slot stands after the title, inside the trigger, in GlassKit 1.39.0's `.glass-accordion__summary`: the room up to the chevron, one muted line with an ellipsis.
  - A click on it, Enter and Space open the item as on the title, and it is part of the trigger's name.
  - The issue's app shows the summary only while the item is closed. The element shows it while something is slotted, open or closed, and a page hides it while open with `glk-accordion-item[open] [slot="summary"] { display: none; }`.

  ([#67](https://github.com/JUNGHERZ/GlassKit-Elements/issues/67))
- **Tooltips for the options of `<glk-segmented>`, a `hint` per option, and `tooltip-placement`.** An option of an icon-only row was named only by a native `title`, which shows neither on keyboard focus nor on touch. A `<glk-tooltip>` could not reach an option in the shadow root, and around the whole row it stood at the first option.
  - An option of an icon-only row shows its label in a tooltip, as `<glk-tooltip>` does: on hover after a moment, at once on keyboard focus, on a long press, in the top layer. The native `title` is gone.
  - `hint` in `options` is the tooltip's second line, in GlassKit 1.39.0's `.glass-tooltip__hint`, and the button's `aria-description`. In a row with labels, an option with a hint shows the hint alone.
  - `tooltip-placement` (top, the default, bottom, start or end) says where the tooltips open, and the part `tooltip` reaches them.
  - The row keeps the drop, the form value, `glk-change` and the counts. The issue's other idea, a slot `hint-<value>`, is not part of it: a hint is text, and `options` carries it.

  ([#66](https://github.com/JUNGHERZ/GlassKit-Elements/issues/66))
- **A modal sheet that starts at its panel: `initial-focus="panel"` on `<glk-sheet>`.** `showModal()` puts the focus on the first thing the sheet holds. In a sheet to read, with an optional text field, Chromium focused the field, and on a phone its keyboard came up over the sheet.
  - With `initial-focus="panel"` the panel is the dialog's `autofocus`, so `showModal()` focuses it, on the first opening too. Tab goes on to the first field.
  - An `[autofocus]` inside the sheet still comes first. Unset, nothing changes. Property `initialFocus`.

  ([#65](https://github.com/JUNGHERZ/GlassKit-Elements/issues/65))
- **Toasts above an open sheet or modal: `<glk-toast>` in the top layer.** `<glk-sheet>` and `<glk-modal>` lie in the top layer as native dialogs, where no `z-index` reaches. A toast in the page stood under the open dialog and its blurred overlay and could not be read. That hit the common case of a form in a sheet that fails to save.
  - The toast is a `popover="manual"`, and every `show()` puts it into the top layer again, last and so above a dialog opened since, as the issue proposed.
  - It stays open while it is in the document, so its live region is in place before a message comes. Hidden, it is invisible and lets the pointer through.
  - The issue's wrapper was a popover over the whole window around the toast. The element makes the toast itself the popover, and GlassKit 1.39.0's `.glass-toast[popover]` undoes the popover's own box.
  - Beside a modal the toast can be seen, but like everything outside the dialog it cannot be used or announced. A toast shown before a dialog opens stays below it until its next `show()`. Without the popover API it stays in the page, as before.

  ([#64](https://github.com/JUNGHERZ/GlassKit-Elements/issues/64))

### Fixed

- **A sheet showed up at its place at once, or swung past it.** While the panel slid in, a focus inside it scrolled the overlay: `showModal()`'s, or a page's on a field right after opening. Both parts of the issue's proposal are in:
  - GlassKit 1.39.0's overlay clips with `overflow: clip`, which is no scroll container.
  - The sheet focuses `[autofocus]` and the panel with `preventScroll`, and sets the overlay's scroll back to 0 after its first focus.

  ([#68](https://github.com/JUNGHERZ/GlassKit-Elements/issues/68))
- **The accordion's trigger showed no ring for the keyboard.** GlassKit 1.39.0's inset ring shows on the trigger of `<glk-accordion-item>`. ([GlassKit #31](https://github.com/JUNGHERZ/GlassKit/issues/31))
- **The texts did not name what `--gl-label-hidden` needs.** It needs style queries on custom properties: Chrome 111, Safari 18 and Firefox 151. Without them the labels stay above their fields. The README, the docs and SKILL.md now name the versions and the fallback: `label-hidden` from a script, or the rules of a visually hidden label on `::part(label)` in the same query. ([GlassKit #30](https://github.com/JUNGHERZ/GlassKit/issues/30))

Measured in Chromium 153, WebKit 26.6 and Firefox 151, 1.38.0 against 1.39.0:
- **Switch:**
  - `<glk-toggle label-position="start" full>` in a 420px row: the text starts at the row's start and the switch ends at the row's end, 0px from it. Before, it ended 274px from it.
  - The same for `<glk-checkbox>`. Right to left the switch ends at the row's left edge.
  - A click in the row's middle switches it, where it did nothing before.
- **Accordion:**
  - A summary of 283 × 17px stands beside the title in a 50px head, as high as without it. Before, the slotted child was not rendered (0 × 0px).
  - A click on the summary opens the item. An item without a summary keeps its place hidden.
  - With the focus from Tab the trigger shows the ring in Chromium and Firefox. WebKit's Tab does not reach buttons in Playwright.
- **Segmented:**
  - Over an option with a hint, a tooltip of 240 × 71px opens 8px below the row with `tooltip-placement="bottom"`: "Instead of the preview", and below it "A wider editor, the fields stay in the middle".
  - Keyboard focus shows the tooltip at once.
  - The buttons carry no `title`, and the hint is their `aria-description`. Before, there was no tooltip, only the `title`.
- **Sheet:**
  - With `initial-focus="panel"`, the panel of a modal sheet with a text field takes the focus. Before, Chromium focused the field, and WebKit and Firefox the dialog.
  - A side sheet that a page focuses a field in right after opening slides from x 1440 to 984, and the overlay's scroll stays 0. Before, it stood at x 1000 from the first frame in Chromium and Firefox, with the overlay scrolled by 440px. In WebKit it swung to x 529 and back.
  - A bottom sheet slides up from y 900 to its place. Before, it stood at its place at once in Chromium.
- **Toast:**
  - Shown over an open sheet, the toast is in the top layer above the sheet and its overlay, and sharp. Before, it lay under the overlay's blur.
  - Hidden, it has opacity 0 and takes no pointer events: a click there reaches the page. It still fades in.
- **Pages:** docs, showcase and landing pages render as in 1.38.0.

---

## [1.38.0] – 2026-10-30

Versions stay aligned with GlassKit at 1.38.0, which this release is built against (peer dependency `>=1.38.0`).

### Added

- **A dot without a count on `<glk-tab-item>`: `badge-dot`, and the part `badge`.** "Something needs you here" at a tab, such as an open payment at the account tab, could only be the pill with "!" in it, and the badge had no part, so a page adopted a stylesheet into every item.
  - `badge-dot` shows GlassKit 1.38.0's dot: 10px with a 2px ring at the icon's corner, and at the row's end in a sidebar.
  - The dot says nothing to a screen reader, so `badge-label` gives the reason, and the item is named "Account, A payment is open".
  - The part `badge` reaches the count or the dot, and GlassKit's `--gl-tab-bar-badge-size`, `-top`, `-end`, `-ring-width` and `-ring-color` set both.

  ([#61](https://github.com/JUNGHERZ/GlassKit-Elements/issues/61), [GlassKit #29](https://github.com/JUNGHERZ/GlassKit/issues/29))
- **Labels hidden from a container query: GlassKit 1.38.0's `--gl-label-hidden: 1`.** `label-hidden` is an attribute, and a container or media query cannot set one. The token, set by a query on a container around the fields, hides the labels of `<glk-input>`, `<glk-select>` and `<glk-textarea>` as `label-hidden` does. The labels stay the fields' names. ([#62](https://github.com/JUNGHERZ/GlassKit-Elements/issues/62))

### Fixed

- **Focus in an app's shadow root.** `document.activeElement` is only the outermost host when the focus lies in a shadow root, and three elements asked it.
  - **`<glk-popover>`:** after Escape the focus went back to the trigger only in the document. In a shadow root it stayed behind in the hidden panel and fell to the body, so in a modeless sheet the next Escape no longer reached the sheet. The key's path now tells whether the focus was in the panel ([#63](https://github.com/JUNGHERZ/GlassKit-Elements/issues/63)).
  - **`<glk-menu>`:** the arrow keys lost their place and went back to the first item each time.
  - **`<glk-tree>` and `<glk-list>`:** the focus on an item in a level that closed fell to the body instead of going to the open item around it.

  The last two have the same cause as #63, and turned up while looking for it.

Measured in Chromium 153, WebKit 26.6 and Firefox 151, 1.37.0 against 1.38.0:
- **Dot:**
  - `badge-dot` with `badge-label="A payment is open"` gives a 10 × 10px dot, 2px above and 3px beyond the icon's corner, with a 2px ring and the part `badge`. The item is named "Account, A payment is open". The rail and the top bar place it the same way, and the sidebar 16px from the row's end.
  - The count keeps its 16px at -4/-8, and now carries the part.
- **Labels:** with `--gl-label-hidden: 1` from a container query at 560px, the label of a `<glk-input>` in a 700px container is 1 × 1px (before: 345 × 16px). In a 400px container it keeps 195 × 16px.
- **Shadow root:**
  - A popover in a modeless sheet inside a shadow root: the first Escape closes the popover and puts the focus on its trigger, and the second closes the sheet. Before, the focus fell to the body and the sheet stayed open.
  - A menu inside a shadow root: ArrowDown on the button opens it at "Rename", and the next ArrowDown keys go to "Duplicate" and "Delete". Before, they stayed on "Rename".
  - A tree inside a shadow root: with the focus on a child, closing its parent moves the focus to the parent. Before, it fell to the body.
- **Pages:** docs, showcase and landing pages render as in 1.37.0, the counts of the tab bars included.

---

## [1.37.0] – 2026-10-29

Versions stay aligned with GlassKit at 1.37.0, which this release is built against (peer dependency `>=1.37.0`).

### Added

- **Avatars that fit a list row: GlassKit 1.37.0's sizing in the leading box, and parts `avatar` and `image` on `<glk-avatar>`.** A contact list shows a 40px avatar per row. In the 40px box of `leading-lg` a 44px avatar was cut and a 32px one looked lost, and there was no token or part for the size.
  - An avatar in the leading box of a `<glk-list-item>` takes the box's size, whatever its `size`: 40px with `leading-lg`, and 28px without.
  - GlassKit's `--gl-avatar-size` sets any other size, on the element or around it, and `--gl-avatar-font-size` the initials' size.
  - The issue suggested a step `md` with 40px. Until now `md` was not a size and gave the default 44px, and the AI reference called it the default. A 40px `md` would have shrunk avatars that use it, so `md` stays 44px, and the box sets the size instead.
  - The part `leading` on the list item came with 1.36.0.

  ([#58](https://github.com/JUNGHERZ/GlassKit-Elements/issues/58))
- **A placeholder for `<glk-select>`: `placeholder`.** A record without a choice yet showed the first option as chosen, and picking it fired no `glk-change`, so the page could not tell "nothing chosen" from "the first one".
  - The attribute puts the native pattern in front of the options, an option with an empty value, `disabled` and `hidden`. It is shown while no value matches an option, in GlassKit 1.37.0's placeholder colour.
  - It cannot be picked, `required` keeps the form from submitting while it shows, and the form gets no value for it, as from a native select.
  - With a placeholder the empty value means "nothing chosen", unless an option of the page carries it.

  ([#59](https://github.com/JUNGHERZ/GlassKit-Elements/issues/59))
- **The field attributes and a counter for `<glk-textarea>`.**
  - `minlength`, `maxlength`, `autocomplete` and `inputmode` reach the inner field, as on `<glk-input>`. A text area took any number of characters.
  - `counter` shows the value's length at the end of the label row: "48/145" with `maxlength`, the length alone without. Past the limit, as a value set by script may be, it turns to the error colour.
  - The counter is part of the field's description, stands after a link in `slot="label-end"`, and is GlassKit 1.37.0's `.glass-input-group__counter`, with the part `counter`.
  - `<glk-input>` has `counter` too.

  ([#60](https://github.com/JUNGHERZ/GlassKit-Elements/issues/60))

Measured in Chromium 153, WebKit 26.6 and Firefox 151, 1.36.0 against 1.37.0:
- **Avatar:**
  - In a `leading-lg` box an avatar is 40px with 15px initials, with `size="sm"`, `md` or none (before: 44px cut to 40, or 32px).
  - In a plain leading box it is 28px with 13px initials (before: 44px).
  - With `--gl-avatar-size: 44px` on the avatar itself it stays 44px.
  - Outside lists `sm`, `md` and none give 32, 44 and 44px as before, and `--gl-avatar-size: 36px` on a container gives 36px.
- **Select:**
  - With `placeholder` and `value=""`, a value that names no option, or no value at all, the field shows the placeholder (disabled, hidden), its value is "", and its text is in the placeholder colour. Before, it showed "Facebook" with the value "a".
  - With `required` the field reports `valueMissing`, and the form data hold no entry for it (before: "a").
  - A value set as a property before the options arrive reads back and is chosen once they are there.
  - An option of the page with the empty value still wins over the placeholder.
- **Text area:**
  - With `maxlength="10"` twenty typed characters leave ten in the field (before: twenty), and `minlength`, `autocomplete` and `inputmode` are on the inner field.
  - The counter shows "10/10", and "12/10" in the error colour after a value of twelve set by script.
  - On `<glk-input>` it shows "0/12" after a slotted link. The counter is in the field's `aria-describedby`.
- **Pages:** docs, showcase and landing pages render as in 1.36.0.

---

## [1.36.0] – 2026-10-29

Versions stay aligned with GlassKit at 1.36.0, which this release is built against (peer dependency `>=1.36.0`).

### Added

- **A name without a visible label for fields: `label-hidden`, `aria-label` and `aria-labelledby` on `<glk-input>`, `<glk-select>` and `<glk-textarea>`.** Opening hours with the columns From, To, Break from and Break to for every day of the week make 28 time fields. Each needs its label as its name, but showing it in every cell repeats the header 28 times. A field either showed its label or had no name, and an `aria-label` on the element did not reach the field inside.
  - `label-hidden` keeps the label the field's name and takes it out of sight, with the rule of the switches.
  - `aria-label` and `aria-labelledby` on the element name the field instead of its label, as on the switches since 1.33.1.

  ([#51](https://github.com/JUNGHERZ/GlassKit-Elements/issues/51))
- **`glk-change` on `<glk-range>`.** It fires once a value is set: when the pointer lets go of the thumb, and on every key, as the native slider's `change`. A native `change` goes out with it. A project saved on every step, half a dozen requests for one drag, or used a number field instead of a slider. ([#52](https://github.com/JUNGHERZ/GlassKit-Elements/issues/52))
- **A name and a description for `<glk-button>`: `aria-label`, `aria-labelledby` and `aria-describedby`.** They stayed on the element, which has no role. So an icon-only button had no name, and "Restore" in every row of a list could not say "Restore Info page 55". They name and describe the native button now, `aria-labelledby` and `aria-describedby` through element reflection, as on the switches. ([#54](https://github.com/JUNGHERZ/GlassKit-Elements/issues/54))
- **Below the sheet title, and its close glyph: `slot="subtitle"` and the part `close-icon` on `<glk-sheet>`.** A badge in `trailing` stood beside the title and squeezed it, to 92px in a 390px sheet with a German badge; `subtitle` puts it below the title. `::part(close)` reached the close button but not its glyph. GlassKit 1.36.0's `--gl-sheet-close-size`, `--gl-sheet-close-icon-size` and `--gl-sheet-close-icon-stroke` size both, and `close-icon` reaches the glyph. ([#56](https://github.com/JUNGHERZ/GlassKit-Elements/issues/56))
- **Parts `leading` and `trailing` on `<glk-list-item>`**, with GlassKit 1.36.0's `--gl-list-leading-width` for a time and a chip before the text. ([GlassKit #28](https://github.com/JUNGHERZ/GlassKit/issues/28))

### Changed

- **The browser's `input` reaches `<glk-input>`, `<glk-textarea>`, `<glk-search>` and `<glk-range>` once.** The native event is composed and reached the element by itself. Each element sent one of its own on top, so a listener for `input` on it got every key or step twice. Only an `input` that is not composed is still handed on. `change` stays the element's own, since the native one does not leave the shadow root. A listener that counted two events per key gets one now. ([#53](https://github.com/JUNGHERZ/GlassKit-Elements/issues/53))
- **Escape closes an open `<glk-menu>` wherever the focus is,** and marks the key as handled. Opened by a click, the focus may lie outside the menu, since Safari does not focus a clicked button, and Escape did nothing then. In a modeless sheet the next point needs it: the sheet leaves the key to the open menu.

### Fixed

- **Escape in a modeless sheet closed the sheet before an open popover in it.** The sheet heard the key on its dialog, the popover only at the document. So the first Escape closed the sheet and left the popover open in the top layer.
  - A modeless sheet leaves Escape to a popover or menu still open in it, wherever the focus is: in the popover, on its trigger, on another field.
  - The first Escape closes the popover, the second the sheet, as in a modal sheet.

  ([#55](https://github.com/JUNGHERZ/GlassKit-Elements/issues/55))
- **From GlassKit 1.36.0:**
  - The status message has no paragraph margins, and the notice is 54px high instead of 82px ([#57](https://github.com/JUNGHERZ/GlassKit-Elements/issues/57)).
  - The head of a sheet without title, places and close button takes no room. The content started 8px lower than in 1.34.0 ([GlassKit #27](https://github.com/JUNGHERZ/GlassKit/issues/27)).
  - The title of a chosen list row takes the row's colour, so `--gl-list-item-selected-color` reaches it ([GlassKit #28](https://github.com/JUNGHERZ/GlassKit/issues/28)).
  - `--gl-sheet-side-inset-block-start` and `-block-end` set a side sheet's top and bottom on their own ([GlassKit #27](https://github.com/JUNGHERZ/GlassKit/issues/27)).

Measured in Chromium 153, WebKit 26.6 and Firefox 151, 1.35.0 against 1.36.0:
- **Fields:**
  - With `label-hidden` the label box is 1 × 1px, and the field starts at the element's top instead of 24px below it (23px in Firefox). The label stays the field's name.
  - `aria-label="Break to"` names the field "Break to", and `aria-labelledby` pointing at "Break from" names it "Break from", in Chromium's accessibility tree. In WebKit and Firefox the name and the reflected element are on the inner field.
- **Button:** in Chromium's accessibility tree an icon-only button with `aria-label="Close"` is named "Close" (before: no name). One with `aria-label="Restore Info page 55"` and the content "Restore" is named "Restore Info page 55" (before: "Restore"), and one with `aria-labelledby` and `aria-describedby` is named "Delete the draft" and described "This cannot be undone.". All three engines carry the references on the inner button.
- **Range:** ArrowRight three times gives three `glk-input`, three `glk-change` and three `input` on the element (before: 3, 0 and 6). A drag in six moves gives six `glk-input`, one `glk-change` and six `input` (before: 6, 0 and 12).
- **`input` once:** "ab" typed gives two `input` on `<glk-input>`, `<glk-textarea>` and `<glk-search>` (before: four), and "75" in a number field two (before: four).
- **Modeless sheet:**
  - With a popover open in it, and the focus in the popover, on its trigger or on another field, the first Escape closes the popover and the sheet stays open. The second closes the sheet. Before, the first closed the sheet and left the popover open.
  - With a menu opened by a click and the focus on the panel, the first Escape closes the menu, the second the sheet.
  - A modal sheet behaves as before.
- **Sheet head:**
  - A badge in `subtitle` stands below the title, which keeps 180px in a 390px sheet with a chip and a close button. Beside it, in `trailing`, the title kept 0px.
  - With the close tokens at 44px, 20px and 1.8, the button is 44px, the glyph 20px with a 1.8px stroke, and `::part(close-icon)` colours it.
  - A sheet named only by `label` starts its content 29px below the panel's top instead of 37px.
- **List:** `--gl-list-leading-width: 84px` widens a `leading-lg` box from 40 to 84px, the divider starts at 116px instead of 72px, and the parts are there. The chosen row's title is rgb(15, 31, 42) instead of rgb(26, 42, 54), and red with the token set to red.
- **Status:** a notice with `message` or with content is 54px high instead of 82px.
- **Pages:** the two status notices of the docs and the one of the showcase are 28px lower each, and the phone of the landing page shows the same showcase. With their margin set back for the comparison, docs and showcase render as in 1.35.0, apart from the title of the chosen list row in light mode.

---

## [1.35.0] – 2026-10-29

Versions stay aligned with GlassKit at 1.35.0, which this release is built against (peer dependency `>=1.35.0`).

### Added

- **A sheet at a side, and a modeless one: `placement` and `modeless` on `<glk-sheet>`, part `grip`.** On a desktop a sheet is a panel at the right edge, for restoring a version, or a side sheet beside a list that stays usable, for editing an entry while its row stays marked. The sheet only came from the bottom. A project placed it through a stylesheet in the shadow root and built the modeless one from `inline`, a fixed host and its own Escape handling.
  - `placement="end"` or `"start"` puts the panel at that side, through GlassKit 1.35.0's `--start` / `--end`. It is full height less 16px at both ends, 440px wide, slides in from the side (mirrored right to left), and has no grip and its actions side by side.
  - `modeless` opens it with `show()` instead of `showModal()`. There is no scrim, the page stays usable, and a modal opened later lies above it.
  - Escape inside a modeless sheet closes it; a click outside does not. The focus moves into the panel, or to what carries `autofocus`, and goes back where it came from on closing.

  ([#44](https://github.com/JUNGHERZ/GlassKit-Elements/issues/44))
- **A head with a close button, and a name without a title: `dismissible`, `close-label`, slots `eyebrow`, `leading`, `trailing`, and `label` on `<glk-sheet>`.** A history sheet shows a 56px icon chip, a line "RESTORE" above the title, a badge after it, and a × at the end. The sheet rendered its title only, and without a title the dialog had no name at all, so a project kept a hidden title just for that.
  - Each place of the head shows while it holds something.
  - The close button closes the sheet like a click outside, with `glk-close`.
  - `label` names the dialog where there is no visible title.
  - The parts are `head`, `eyebrow`, `leading`, `trailing` and `close`.

  ([#43](https://github.com/JUNGHERZ/GlassKit-Elements/issues/43))
- **Room beside the title and below the subtitle: slots `title-trailing` and `extra` on `<glk-list-item>`, parts `title` and `subtitle`.** History rows show a badge "AI" beside the title and an "Undo" link below the subtitle, at 64px with a 13px subtitle, and the chosen row should be a flat tint. A project drew the rows itself or adopted stylesheets.
  - `title-trailing` moves under the title where the row is too narrow, and the title keeps its ellipsis.
  - GlassKit 1.35.0's `--gl-list-title-size`, `-weight` and `--gl-list-subtitle-size` set the type.
  - `--gl-list-item-selected-inset`, `-radius`, `-shadow`, `-color` and `-weight` shape the chosen row; `0`, `0` and `none` make a flat tint.

  The issue suggested a slot `content`. That name is already GlassKit's for the row's middle column, so the slot is `extra`. ([#42](https://github.com/JUNGHERZ/GlassKit-Elements/issues/42))
- **A message with markup: the default slot of `<glk-status>`.** "Included in your package **Premium**" could not be built, because `message` went in as text. The content is the message now, and `message` stays the short form while the content is empty, whitespace aside. GlassKit 1.35.0's `--gl-status-color` sets its colour. The parts are `status` and `message`. ([#45](https://github.com/JUNGHERZ/GlassKit-Elements/issues/45))
- **`glk-change` on `<glk-textarea>`.** It fires once a value is done: on leaving the field with a changed value, as on `<glk-input>`, and on Ctrl+Enter or Cmd+Enter. It fires once per value, and a native `change` goes out with it. A project saved its text areas on `focusout`. ([#46](https://github.com/JUNGHERZ/GlassKit-Elements/issues/46))
- **Coloured logos as segmented icons: `icon-style="color"`, or `"iconStyle": "color"` per option.** A logo's shapes inherited the line icon's stroke and came out outlined in the text colour. A project set `stroke="none"` on every shape; an attribute on the `<svg>` itself loses to the slotted rule in all three engines. The attribute gives the icon GlassKit 1.35.0's `.glass-segmented__icon--color`. ([#47](https://github.com/JUNGHERZ/GlassKit-Elements/issues/47))
- **A state per step: `steps` as JSON with `state`, and `done-label` on `<glk-steps>`.** In a publication flow the address may be approved before the app was ever tested.
  - Each step may say `done`, `current` or `todo`. `current` stays the short form for steps in order.
  - A done step also says so to screen readers (", done"), since out of order the position no longer tells.
  - JSON arrays of labels work too. Before, they were split at the commas, brackets and all.

  ([#49](https://github.com/JUNGHERZ/GlassKit-Elements/issues/49))

### Changed

- **The state events `glk-open`, `glk-close` and `glk-closed` stay at the element** (popover, menu, modal, sheet, toast). Every event bubbled, so a sheet's listener for `glk-close` also took the `glk-close` of a popover inside it. Picking a day in a date field's popover closed a project's sheet and threw away its draft.
  - The state events no longer bubble and are not composed, as the native `close` and `toggle` are not.
  - A listener on the element itself, and a capture listener in the same tree, still get them. A listener on an ancestor in the bubble phase does not.
  - `glk-action`, `glk-dismiss`, `glk-select` and the other `glk-*` events still bubble.

  ([#50](https://github.com/JUNGHERZ/GlassKit-Elements/issues/50))
- **From GlassKit 1.35.0, dark glass keeps its contrast.** In dark mode the glow of modal and sheet starts lower, and controls on them take darker values. A chosen badge says its label in the text colour, and accent text on cards and dialogs is lighter. ([#48](https://github.com/JUNGHERZ/GlassKit-Elements/issues/48))

### Fixed

- **Escape on an open popover inside a sheet or a modal closed both.** The popover closed on a keydown without marking it, and the dialog around took the same key as its cancel. The popover marks it as handled now (`preventDefault()`): the first Escape closes the popover and the second the sheet, and a container can check `defaultPrevented`. ([#50](https://github.com/JUNGHERZ/GlassKit-Elements/issues/50))

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **Side and modeless:** the end panel is 440px wide and 16px from the right, top and bottom edges, the start panel mirrors it, and right to left `end` lies at the left. Both slide in from their side.
  - A modeless sheet is not `:modal`, and the button behind it takes the click.
  - A glk-modal opened over it lies on top.
  - Escape inside it closes it with `glk-close` and puts the focus back on the button that opened it.
- **Head:** the eyebrow stands above the title, the chip before it, the badge after it, and the 32px close button at the end, named by `close-label`. A click on it closes the sheet with `glk-close`. Without a title, `label` gives the dialog its `aria-label`.
- **Events:** a popover closed inside an open sheet sends `glk-close` to its own listener and to a document capture listener, not to the sheet's listener (before: also to the sheet). Escape closes the popover first and is `defaultPrevented`; a second Escape closes the sheet.
- **List:** `title-trailing` stands beside the title and moves under it in a 260px row; `extra` stands below the subtitle. `--gl-list-title-size: 13px` and `--gl-list-subtitle-size: 11px` give 13 and 11px, and the flat chosen row has no inset, radius or shadow.
- **Others:**
  - `<glk-status>` keeps `message` beside whitespace children and shows slotted markup bold.
  - Typing and Tab give one `glk-change` on `<glk-textarea>`. Ctrl/Cmd+Enter gives a second for the new value, and the next Tab none.
  - A logo's path keeps its own fill and has no stroke with `icon-style="color"`, while a line icon beside it still strokes.
  - Steps out of order carry the right classes, `aria-current="step"` and the spoken "done".
- **Dark glass**, at the top of a tall dark sheet: see GlassKit 1.35.0's table. Every text measured there now reaches 4.66:1 or more.
- Light docs and showcase pages render as in 1.34.0, apart from the new examples. On the landing page only the phone differs, which shows the showcase dark. In dark mode the chosen badges and the inline sheet differ, as GlassKit 1.35.0 intends.

---

## [1.34.0] – 2026-10-28

Versions stay aligned with GlassKit at 1.34.0, which this release is built against (peer dependency `>=1.34.0`).

### Added

- **Tiles that sort: `grid` on `<glk-list>`.** A grid of components needs the horizontal axis: before is the left half, after the right half, inside the centre of a submenu tile. The sorter decided from the vertical position only, and a project wrote a sorter of its own for its tiles.
  - `grid` lays the items out as tiles side by side, through GlassKit 1.34.0's `.glass-list--grid` and `.glass-list__item--tile`. Every tile is a pane of glass with the icon at the top, title and subtitle at its foot, and `trailing` in the top end corner.
  - Items that stand side by side sort on the horizontal axis: before on an item's start half, after on its end half, into a `container` in its middle. This is mirrored right to left, and the line stands upright in the gap.
  - The sorter reads the layout per container. A layout of the page's own sorts that way too, and the lone tile of a last row sorts like its neighbours.
  - The keyboard keeps the order of the items: Up and Down step from place to place, Right goes into a container, Left out.

  The issue suggested `sortable="grid"` or a `glk-grid`. The axis comes from the layout instead, and the tiles are a layout of the list, so they keep its items, groups, containers and crumbs. A tile grid made by the page with `::part()` would lose hover, focus ring and drag states to the page's own `background` and `box-shadow`, which win over the shadow tree. ([#40](https://github.com/JUNGHERZ/GlassKit-Elements/issues/40))
- **The crumbs for a sorter of the page's own: `dropTargetAt(x, y)` and `markDrop(target, { refused })` on `<glk-breadcrumbs>`.** The crumbs took drops only from `<glk-list>` and `<glk-tree>`, through internal hooks.
  - `dropTargetAt()` returns `{ item, index, current }` for the crumb at a point of the viewport, `{ overflow: true }` over "…", or `null`. `item` is the crumb's `<glk-breadcrumb>`, and a folded level counts while the "…" menu is open.
  - `markDrop()` lights the crumb up or shows a refusal. Over "…" it opens the menu after 600ms, however often it is called, and `markDrop(null)` clears.

  ([#40](https://github.com/JUNGHERZ/GlassKit-Elements/issues/40))
- **A chosen entry: `selected` on `<glk-list-item>`.** A compact list next to an editor marks the entry that is open. `selected` and `aria-current` on the element changed nothing, and a project painted the row through an adopted stylesheet. Now the row takes GlassKit 1.34.0's `.is-selected`, a pill of raised glass as the selected tree item has, and `aria-current="true"`. The page sets it; a click does not. The list's rows are buttons, not options of a listbox, so `aria-current` it is. ([#39](https://github.com/JUNGHERZ/GlassKit-Elements/issues/39))
- **The grip first, and parts on the row: `handle="start"` on `<glk-list-item>` and `<glk-list>`, parts `item` and `handle`.** The handle stood last in the row, after `trailing`, with no part on the row or the handle. A project adopted a stylesheet into every item to move it.
  - `handle="start"` puts the handle before the icon, on one item or on the list for all of them. An item's own attribute wins, and the `handle` property reads where it stands. The handle comes first in the Tab order too, so a button in it is reached before the row's other controls.
  - GlassKit 1.34.0's `--gl-list-item-divider-inset` sets where the dividers start. With the grip first they run from the row's padding until the token says where the text begins.

  ([#38](https://github.com/JUNGHERZ/GlassKit-Elements/issues/38))
- **Parts `icon` and `handle` on `<glk-tree-item>`.** With GlassKit 1.34.0's `--gl-tree-icon-size`, a 28px chip gets a field of its size. ([GlassKit #26](https://github.com/JUNGHERZ/GlassKit/issues/26))

### Fixed

- **Sorting by mouse and touch inside a shadow root.** The sorter found the row under the pointer with `document.elementsFromPoint()`, which stops at a shadow host. A sortable list or tree inside another element's shadow root never found a target, and a drag ended without `glk-sort`; only the keyboard sorted there. That is the usual case in an app built of web components. The sorter now asks the root of each list or tree taking part, so a group may also span several roots. ([#41](https://github.com/JUNGHERZ/GlassKit-Elements/issues/41))
- **The folded levels of `<glk-breadcrumbs>` take drops.** Hovering "…" during a drag opened the menu, but its levels were looked up in the document too, and never found. They now light up and take the item, also in a shadow root.
- **From GlassKit 1.34.0:** the tint of an item that takes the dragged one inside shows over the hover of an interactive row and over the chosen state. Before, only its ring showed.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **Shadow root:** the issue's repro with the first row dragged below the third gives one `glk-sort` in the document and now one in a shadow root (before: none). A drag across a group from the document into a shadow root gives one too. So does a drop on a folded crumb, after the menu opened under the pointer (before: none, and the option was not marked).
- **Tiles:** a 480px grid of 152 by 112px tiles. The start half of a tile marks before, the end half after, the middle of a container inside. The lone last tile marks on the horizontal axis, and the line stands 2px wide in the 12px gap. Right to left, the halves swap. The keyboard's Down marks the next place, upright.
- **Rows:** `handle="start"` gives the order handle, icon, content, trailing, with the divider from 20px. An item with `handle="end"` keeps its own, and Tab goes from the handle's button to the row's trailing button. A selected row carries `aria-current="true"` and the pill, and both go with `selected`.
- **Tree:** with `--gl-tree-icon-size: 28px` the `icon` part and the chip measure 28 by 28px.
- With GlassKit 1.34.0 the existing docs, showcase and landing pages render as in 1.33.2. The docs differ only where the new examples and paragraphs stand.

---

## [1.33.2] – 2026-10-28

GlassKit is unchanged; the peer dependency stays `>=1.33.0`.

### Added

- **A value of its own on `<glk-progress>`: `max`, `value-text`, the role `progressbar` and parts.** A quota row says "3 of 20 images this month". The element took `value` as a percentage, clamped it to 0–100 and always wrote it as one, so `value="3" max="20"` showed "3%" with a 3% fill. The bar had no role, and screen readers met its value as plain text. A project drew the row with GlassKit's own markup instead.
  - `max` (100 by default) is the value of a full bar, and the fill is `value / max`.
  - `value-text` is the text at the end of the label row ("3 of 20"). Without it, the percentage shows, as before.
  - The element is the progress bar: `role="progressbar"` with `aria-valuenow`, `aria-valuemin` (0), `aria-valuemax` and `aria-valuetext` (the value text), through `ElementInternals`, named by `label`. A bar without a visible label takes `aria-label` or `aria-labelledby` on the element.
  - Parts are `label`, `value`, `track` and `fill`. The properties are `max` and `valueText`.
  - `value` keeps its decimals; it was cut to a whole number before.

  ([#36](https://github.com/JUNGHERZ/GlassKit-Elements/issues/36))

### Fixed

- **`focus()` on `<glk-button>` focuses its button.** A tool moves the focus to "Apply" once a streamed suggestion is ready, so the keyboard can take it over. `focus()` on the element did nothing: its shadow root did not delegate the focus, which only the form fields did, and the focus stayed on the body. A project focused `shadowRoot.querySelector('button')` instead.
  - `<glk-button>`, `<glk-pill>`, `<glk-tab-item>` (button or link) and `<glk-tab-accessory>` delegate the focus now, `autofocus` included.
  - Elements with more than one control hand `focus()` to the one Tab reaches: `<glk-segmented>` to the chosen option, `<glk-calendar>` and `<glk-date-strip>` to the day that is the tab stop, `<glk-image-picker>` to its choose button, `<glk-accordion-item>` to its trigger. An interactive or sortable `<glk-list-item>` hands it to its row, and an interactive `<glk-badge>` to its button.
  - The elements' own paths had the same gap. `autofocus` on a `<glk-button>` in a `<glk-modal>` or `<glk-sheet>` left the focus on the dialog in WebKit and Firefox, and a `<glk-toast>` closed with Escape could not hand the focus back to a `<glk-button>`. Both work now.
  - A disabled button takes no focus, like a native one. A click on one inside a focusable container now leaves the focus on the body instead of moving it to that container in Chromium and WebKit, as for the form fields since 1.20.0.
  - `<glk-breadcrumbs>`, `<glk-tab-bar>` and `<glk-table>` hold several controls side by side, each reached by Tab, and keep `focus()` as it was.

  The issue asked for the button and suspected the same gap elsewhere; every element with a control in its shadow root was checked. ([#37](https://github.com/JUNGHERZ/GlassKit-Elements/issues/37))

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **Progress:** `value="3" max="20" value-text="3 of 20"` shows "3 of 20" with a 15% fill, and without `value-text` "15%". Chromium's accessibility tree has a progressbar named "Images this month" with value 3, minimum 0 and maximum 20, the same as a `<div role="progressbar">` with those attributes, and leaves the texts inside out. In WebKit and Firefox the element's `ElementInternals` carry the same role and values. `aria-label` and `aria-labelledby` name a bar without a label.
- **Focus:** `focus()` lands in the control of each element named above in all three engines. The Tab order is the same as in 1.33.1. A click focuses what it focused before, except that the visible label of a `<glk-tab-accessory show-label>` now focuses its button, as a click on the button does. No focus ring shows after a click. `autofocus` on a `<glk-button>` in a modal and a sheet takes the focus, and the toast hands it back.
- The existing docs, showcase and landing pages render as in 1.33.1.

---

## [1.33.1] – 2026-10-28

GlassKit is unchanged; the peer dependency stays `>=1.33.0`.

### Added

- **A name without a visible label for `<glk-toggle>`, `<glk-checkbox>` and `<glk-radio>`.** A settings row puts its title on the left and the switch at the end. The switch's `label` showed the title a second time beside it, and `aria-label` on the element left the native switch inside without a name (`switch` with none, in both engines). A project shrank the label's text and gap to nothing through `--gl-font-size-base` and `--gl-space-sm`.
  - `aria-label` on the element now goes onto the native control.
  - `aria-labelledby` names it through element reflection, since an id from the light DOM does not reach into the shadow root, and the referenced text also goes on as `aria-label` for where reflection is missing.
  - `label-hidden` keeps `label` as the name and takes the text out of sight, without its gap.
  - `label-position="start"` puts the text before the control.
  - Properties are `labelHidden` and `labelPosition`. Parts are `label`, and `track`, `box` or `circle`.

  The issue asked for the toggle. The checkbox and the radio share its build and the same row at the end of a list, so they take the same attributes. ([#35](https://github.com/JUNGHERZ/GlassKit-Elements/issues/35))

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- Chromium's accessibility tree names every control:
  - a switch with `label-hidden` "Contact form", with `aria-label` "Orders", with `aria-labelledby` "Newsletter"
  - a checkbox "Remember me"
  - a radio by `aria-labelledby` "Monthly"
- In WebKit and Firefox the controls carry the same reflected elements and `aria-label`s, and Playwright's own name computation gives the same names in all three.
- With `label-hidden` the switch is as wide as its track (52px) and the checkbox as its box (24px). With `label-position="start"` the text stands before the switch.
- The existing docs, showcase and landing pages render as in 1.33.0.

---

## [1.33.0] – 2026-10-28

Versions stay aligned with GlassKit at 1.33.0, which this release is built against (peer dependency `>=1.33.0`).

### Added

- **A rail that names its items, as a pane at the edge, with a place for a mark, the accessory and a foot: `rail="labels"`, `floating` with `dock`, slots `leading` and `trailing` on `<glk-tab-bar>`.** A back office's rail at the start edge, 96px wide and 16px from the edges, with the brand mark and the accessory above the items and the label under each icon, had none of the three vertical forms of 1.32.0. A sidebar puts the label beside the icon, a rail hides it, and the upright floating bar hugs its items as a pill with no place above them. It took a wrapper that drew the glass, overrides of the items' size and the global `--gl-radius-full` on the bar.
  - `rail="labels"` keeps the label under the icon, through GlassKit 1.33.0's `--labels`. The items fill the rail's width (`--gl-tab-bar-rail-width`), and no tooltips are added, since the labels show. The `rail` property reads `true`, `false` or `"labels"`.
  - `floating` with `orientation="vertical"` and `dock="start"` or `"end"` makes the rail a pane of its own glass at that edge. It is full height and inset `--gl-tab-bar-floating-inset` (16px), with a card's corners. Without `dock`, a floating rail is such a pane in the page's layout, as high as its container.
  - `slot="leading"` holds a mark or the accessory before the items, above them in a column. `slot="trailing"` holds a foot such as the account at the far end. The parts are `leading` and `trailing`.
  - `--gl-tab-bar-item-radius` from GlassKit 1.33.0 rounds the items and the drop without touching a global token.

  ([#32](https://github.com/JUNGHERZ/GlassKit-Elements/issues/32))
- **`show-label` on `<glk-tab-accessory>`**: its label under it as well, for a rail that names its items. The name stays the button's, and the visible label is hidden from assistive technology so it is not read twice. A click on it presses the button. The property is `showLabel` and the part is `label`. ([#32](https://github.com/JUNGHERZ/GlassKit-Elements/issues/32))
- **A place at the end of the label row: slot `label-end` on `<glk-input>`, `<glk-textarea>` and `<glk-select>`**, for a link such as "Forgot password?" on the line of the label "Password". The label row had no slot and the label no part, so the link lay around the element from outside. The place comes after the field in the shadow tree, so the keyboard reaches it after the field, which reads best in a sign-in form. GlassKit 1.33.0's `.glass-input-group--label-end` draws it at the end of the label's line. Parts are `label` and `label-end`. ([#33](https://github.com/JUNGHERZ/GlassKit-Elements/issues/33))
- **`size="md"` and part `badge` on `<glk-badge>`.** An interactive badge was 25 to 26px high, so a row of choice chips in a sign-up form needed tokens bent on the host. `size="md"` makes a 36px chip in the small text of a form, GlassKit 1.33.0's `--md`. Interactive, it takes taps on 44px. The property is `size` (`"sm"`, the default, or `"md"`). Part `badge` is the inner span, or the button. ([#34](https://github.com/JUNGHERZ/GlassKit-Elements/issues/34))

### Changed

- **From GlassKit 1.33.0**, by inheritance ([GlassKit #25](https://github.com/JUNGHERZ/GlassKit/issues/25)):
  - The tab bar's `--gl-tab-bar-icon-size`, `--gl-tab-bar-item-radius` and `--gl-tab-bar-active-weight` reach `<glk-tab-bar>` and its items.
  - Items move only their colours, the press and the shadow, so a bar switched between its layouts has its new size at once instead of gliding for 250ms.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **Rail:** the issue's design as `floating orientation="vertical" rail="labels" dock="start"` with `--gl-tab-bar-rail-width: 96px` and the mark and accessory in `leading`.
  - The rail stands 16px from the start edge and the ends of a 760px viewport, with 24px corners.
  - Items are 78 by 62px with 16px corners, labels 12px under the icons, a long one cut with an ellipsis.
  - The accessory's label reads "Assistant", its button is named "Assistant", and a click on the label presses it.
  - The account in `trailing` sits at the bottom, and the drop runs along y with 16px corners.
  - Right to left the rail stands at the right edge.
- **Layout switch:** a bar switched to `orientation="vertical" rail="labels"` has its 62px items in the next frame.
- **`label-end`:**
  - In the input, the textarea and the select, the link sits on the label's line at the field's end.
  - Tab goes from the field to the link in Chromium and Firefox.
  - Safari reaches links with Tab only with its preference or Option+Tab.
- **Chips:** `size="md"` is 36px high with 14px text, and a tap 3.5px above or below its edge reaches it.

Docs (English and German), README and SKILL.md describe the rail, the accessory's label, the label row's end and the chip. The existing docs, showcase and landing pages render pixel-identical to 1.32.0 in all three engines, in Chromium section by section.

---

## [1.32.0] – 2026-10-27

Versions stay aligned with GlassKit at 1.32.0, which this release is built against (peer dependency `>=1.32.0`). Ten new elements bring the count to 46.

### Added

- **`<glk-tab-bar>` as a sidebar, an icon rail, a bar docked at a side and a top bar, with one set of items for every layout.** The bar was a bottom bar. A sidebar on the desktop or a rail in a narrower window was a second navigation in the page's own markup, kept in step with the bar's items by hand. On phones whose system moves its own controls to a side, an unfolded iPhone Duo for one, the thumb rests at that edge and a bottom bar is out of reach. Of the two ways the issue offered, this is the first, one bar with several layouts, so the badge, the accessory, the events and the drop exist once:
  - `orientation="vertical"` makes the bar a column, placed by the page's layout.
  - `rail` shows the icons alone. The label stays each item's name and shows as a tooltip beside the rail on hover, keyboard focus and a long press.
  - `dock="start"` or `"end"` fixes the column to that edge of the viewport, clear of the edge's safe area and mirrored right to left.
  - `placement="top"` lays a horizontal bar out for the top of a page: no room for the home indicator, the border at the bottom, the icon beside the label on wide screens.
  - `<glk-tab-dock orientation="vertical">` stands the floating bar and its accessory upright at the end edge, or at the start edge with `dock="start"`. `accessory-left` puts the accessory at the top.
  - In a column the drop runs along y, through GlassKit 1.32.0, without code of its own here.
  - `label` names the navigation, and part `nav` is the `<nav>`.

  The page switches layouts by setting the attributes, with `matchMedia` or when the window changes shape. The items stay: the same buttons, the active item and the drop. ([#25](https://github.com/JUNGHERZ/GlassKit-Elements/issues/25))
- **`aria-current`, `badge-label`, `href` and part `item` on `<glk-tab-item>`.**
  - The active item carries `aria-current="page"` in every layout, the bottom bar included, so a screen reader tells which view is open.
  - `badge-label` words the count for the item's name, "Customers, 3 new" instead of "3 Customers".
  - With `href` the item is a link, which can open its view in a new tab. A cancelled `glk-tab-select` stops the navigation as well. A click with Ctrl, Cmd, Shift or Alt opens the view elsewhere and leaves the current tab active.

  ([#25](https://github.com/JUNGHERZ/GlassKit-Elements/issues/25))
- **`<glk-tooltip>`**: a short name or hint for a control on hover and focus, GlassKit's `.glass-tooltip`. The control is the element in `slot="trigger"`, or the one `for` names by its id, such as an item rendered elsewhere.
  - It shows after `show-delay` (400ms) on hover and at once on keyboard focus.
  - By touch it shows during a long press of 500ms and lingers briefly after the finger lifts. A tap never shows it and is never held up.
  - It hides when the pointer leaves both the control and the tooltip (the pointer may move onto it), on blur, on a press and on Escape. Escape leaves the focus where it is and a dialog around it open (WCAG 1.4.13).
  - It sits in the top layer, `popover="hint"` where the browser knows it, at `placement` top (default), bottom, start or end, `--gl-tooltip-offset` (8px) from the control. It flips and shifts to stay in the viewport.
  - The text becomes the `aria-description` of the element inside the control that takes the focus, such as the native button of `<glk-button>`, `<glk-pill>` or `<glk-tab-item>`. With `as-label` it is the control's name instead, for an icon-only control.

  The issue proposed element references to the tooltip's text. That text has no element of its own: it sits beside the trigger in the tooltip's light DOM, so a reference to the tooltip would read the trigger's own text with it. A string is announced the same way, and the element gives back the value it replaced when it goes. It is placed by measurement rather than CSS anchor positioning, because an anchor name does not reach from a shadow root to a light-DOM trigger. ([#29](https://github.com/JUNGHERZ/GlassKit-Elements/issues/29))
- **`<glk-menu>` with `<glk-menu-item>`, `<glk-menu-separator>` and `<glk-menu-group>`**: a menu button, GlassKit's `.glass-menu`, for the overflow menu of a header or the actions of a table row. It follows the WAI-ARIA menu button pattern:
  - The button in `slot="trigger"` carries `aria-haspopup="menu"` and `aria-expanded`. The panel has `role="menu"` and is named by the button.
  - The items are `menuitem`, `menuitemcheckbox` or `menuitemradio`, through `ElementInternals`, with `aria-checked` and `aria-disabled`. A disabled item keeps its place and is announced but cannot be chosen.
  - On the button, Enter, Space and Down open at the first item and Up at the last. In the menu, the arrows move and wrap and Home and End go to the ends. Typed characters within half a second jump to the next matching label.
  - Enter and Space choose. Escape closes and returns the focus to the button, and Tab closes and moves on.
  - Hovering moves the focus, and a click outside closes.
  - `glk-select { item, value, checked }` is cancelable and comes before anything happens. A plain item closes the menu and returns the focus. A checkbox item toggles and a radio item checks within its group, and both leave the menu open.
  - `variant="danger"` takes the error colour, and the `icon` and `trailing` slots hold an icon and a hint such as a shortcut.
  - `glk-open` and `glk-close` fire as on `<glk-popover>`. The panel opens in the top layer below the button and aligned at its start; `placement` is top, start or end.

  There is no `aria-controls`: the panel lives in the element's shadow root, where a reference from the button in the light DOM does not reach. ([#30](https://github.com/JUNGHERZ/GlassKit-Elements/issues/30))
- **`<glk-tree>` with `<glk-tree-item>`**: levels that open and close, GlassKit's `.glass-tree`, with the role and states of each item on the element through `ElementInternals`. The browser cannot count through the slots, so the tree sets `aria-level`, `aria-setsize` and `aria-posinset` explicitly.
  - Keyboard (WAI-ARIA tree view, one tab stop): Down, Up, Right, Left (mirrored right to left), Home, End, Enter and Space to select, `*` to open every sibling, and a typed letter to jump.
  - Selection does not follow the focus. A click on the twisty toggles, a click on the row selects, and the `trailing` slot keeps its own clicks.
  - `glk-tree-toggle { item, expanded }` and `glk-tree-select { item, value }` are cancelable and come before anything changes.
  - **Loading on demand**, for structures of several hundred entries. `has-children` says that children are still to come, and the twisty shows before any of them exists.
    - Opening such an item emits `glk-tree-load { item, retry }` (cancelable). The item then shows a spinner, `aria-busy` and `loading` until child items arrive or `has-children` goes.
    - It loads once: closed and opened again, it keeps its children. Re-adding `has-children` allows another load.
    - An item that the page moves into an unloaded item does not count as its children: opening it still loads.
    - Children appended inside the handler count as loaded at once. A cancelled load shows no loading state.
  - **Load errors:** `load-error=message` (`loadError`) reports a failure. The item closes and shows GlassKit's `.is-error`, the message becomes its description, and the tree announces it in a polite live region. Opening the item again tries once more, with `retry: true`.
  - **Single items change in place.** The page appends, removes, moves and renames items with the DOM's own methods, without rendering the tree again. Expanded levels, the selection and the scroll position stay, and a moved item is the same element.
    - The focus stays on a moved item.
    - For a removed item it goes to the one that took its place, else the one before it, else the open item around it.
    - In a level that closes, it goes to the open item around it.
    - All of this applies only while the focus was in the tree.
    - `highlight()` flashes an item that changed elsewhere (GlassKit's `.is-flash`), without the flash under `prefers-reduced-motion`.
  - Attributes `label`, `selection` (single or none) and `value`. On items: `label`, `value`, `expanded`, `selected`, `disabled`, `has-children`, `load-error`, slots `icon`, `trailing` and `handle`, and parts `item`, `row`, `twisty`, `label` and `group`.

  ([#26](https://github.com/JUNGHERZ/GlassKit-Elements/issues/26))
- **`<glk-breadcrumbs>` with `<glk-breadcrumb>`**: the path through nested levels, GlassKit's `.glass-breadcrumbs`, drawn as `<nav aria-label><ol><li>`. Each crumb is a link (`href`) or a button (`value`), and the current level is plain text with `aria-current="page"`.
  - `glk-navigate { item, value, href, index }` is cancelable. Cancelled on a link, it stops the browser, so a single-page app routes by itself. A link without a listener just works, in a new tab too.
  - Where the path does not fit, measured on the element, the middle levels fold into a "…" crumb (`collapse="auto"`, the default). It is a `<glk-menu>` named "2 more levels", or `more-label`, that lists them. The first crumb and the last two stay.
  - A label cut by the ellipsis shows in full in a tooltip.
  - With `drop-target`, or the same `group` as a sortable list or tree, the crumbs take dragged items, and hovering "…" during a drag opens its menu.
  - `more-label-one` holds the singular of `more-label`, for languages that need a form of their own: `more-label="{count} weitere Ebenen" more-label-one="1 weitere Ebene"`.
  - Parts are `nav`, `list`, `crumb`, `current` and `overflow`. There is no `separator` part: the separators are drawn by CSS on the items.

  ([#27](https://github.com/JUNGHERZ/GlassKit-Elements/issues/27))
- **Sorting by drag and drop: `sortable` and `group` on `<glk-list>` and `<glk-tree>`.** Items move within a level, into a container item (`container`, or a tree item with children) and onto a crumb. Lists of the same `group` exchange items with each other, and so do trees. A list without a group keeps its items to itself; breadcrumbs with `drop-target` still take them. `no-drag` keeps an item in place, and `slot="handle"` makes the handle the only place a pointer starts a drag, so a tap on the item still chooses it.
  - **Mouse and pen** start after 6px.
  - **Touch** starts after a long press of 500ms, before which a swipe scrolls. A handle starts at once.
  - **Keyboard:** Space picks up and Up, Down, Home and End move within the level. Right moves into the container above and Left out of the container, at the list's top onto the breadcrumbs. Space drops, and Escape or Tab cancels.
  - A polite live region announces each step. The texts come from a `messages` property with English defaults, so a page can translate them.
  - Near the scroller's edges the list scrolls. A closed container opens after 600ms over it.
  - **Events,** all with `via`: `glk-sort-start { item, from }`, `glk-sort-over { item, target, position }` (cancelable: refused, the target shows the error colour and takes nothing), `glk-sort { item, from, to, target, position }` (cancelable, before anything moves) and `glk-sort-cancel { item }`.
  - **Who moves the DOM:** not cancelled, the element moves the node itself. Cancelled, it leaves the DOM to the page, which renders the new order from its state. A drop into a list item's container or onto a crumb moves nothing, because that level is not in the DOM. Either way the items glide into place once the new order is there (`--gl-sort-duration`, `--gl-sort-easing`), and not under `prefers-reduced-motion`. The focus stays on the dropped item, and a drag whose item the page removes is cancelled.
  - The current crumb takes no drop from a list, because it stands for the list's own level. `drop-target` and `group` on the breadcrumbs may change at any time.
  - In a `<glk-list>`, too, single items change in place with the DOM's own methods, with the focus kept as in the tree, and `highlight()` on `<glk-list-item>` flashes one.

  While dragging, a line marks where the item lands. The issue's items that make room as the pointer moves would shift the target under the pointer at every step. The instructions are a description string on each item, `aria-description`, since an id reference from the light DOM does not reach into the items' shadow roots. Space on an item picks it up and Enter selects or clicks it, also where a handle exists, so a handle that cannot take the focus, an `<svg>`, leaves the keyboard its way. `messages` applies at once, also to the items' description. Lists and trees do not exchange items with each other: a list item in a tree, or a tree item in a list, would be an element of the wrong kind. ([#28](https://github.com/JUNGHERZ/GlassKit-Elements/issues/28), [#26](https://github.com/JUNGHERZ/GlassKit-Elements/issues/26))
- **`<glk-table>`**: around a native `<table class="glass-table">` in its light DOM, so the table keeps its semantics, copy and paste, find in page and markup rendered on the server.
  - **Sorting:** a header cell with `data-sort="<key>"` gets a sort button and `aria-sort`. A click, Enter or Space cycles the direction and emits `glk-table-sort { key, direction }`, cancelable. The page sorts, often on the server, and `sort` and `direction` show the state.
  - **`sticky-header`:** the wrap scrolls both ways, as high as `--gl-table-max-height` (60vh), and the header sticks to its top. The edges shade where more columns wait.
  - **Row actions:** cells with `class="glass-table__actions"` stay at the row's end while the table scrolls sideways.
  - **Empty state:** while the body has no rows, the `empty` slot shows below the header.
  - **`list-below="640px"`:** narrower than that, measured on the element, each row becomes a card with the column's name before each value. The element copies each header's text into its cells as `data-label` and keeps the table's roles explicit, so assistive technology still meets a table.
  - Parts are `wrap` and `empty`.

  The sort event is named `glk-table-sort`, not the issue's `glk-sort`, which a sortable list emits when an item is dropped. A page that listens for one never hears the other. ([#31](https://github.com/JUNGHERZ/GlassKit-Elements/issues/31))
- **`glk-closed` on `<glk-sheet>` and `<glk-modal>`, and `close()` returns a promise.** Nothing told a page when a sheet had finished sliding out. `glk-close` fires only for the visitor's dismissal, and before the slide-out; `close()` and removing the attribute emitted nothing. A page that renders the sheet from state removed it in the same frame, and the slide-out never showed. `glk-closed` now fires once the dialog has closed after the slide-out (the fade for the modal), on every way of closing: attribute, property, `close()`, swipe, backdrop or Escape. Under `prefers-reduced-motion` it fires at once. `close()` returns a promise that settles at the same moment, and at once if nothing was shown. `glk-close` keeps its meaning. ([#24](https://github.com/JUNGHERZ/GlassKit-Elements/issues/24))

### Changed

- **`<glk-popover>` opens in the top layer.** It hung absolutely below its trigger. An `overflow: hidden` around it cut it off, it left the screen at the edges, and closed it still widened the page by its box. It now shares its placement with the tooltip and the menu: flipped to the other side where the viewport leaves no room, shifted to stay inside it, and following while the page scrolls. Escape returns the focus to the trigger when it was inside the panel. ([#29](https://github.com/JUNGHERZ/GlassKit-Elements/issues/29))
- **An interactive `<glk-list-item>` is a button for the keyboard and for assistive technology.** Before, only a pointer could reach it. Its row is now in the Tab order with `role="button"`. Enter clicks on keydown and Space on keyup, like a native button, and GlassKit 1.32.0 draws its focus ring. The items of a sortable list take the focus the same way. ([#28](https://github.com/JUNGHERZ/GlassKit-Elements/issues/28))
- **From GlassKit 1.32.0**, by inheritance:
  - The drop's motion tokens reach `<glk-tab-bar droplet>` and `<glk-segmented droplet>` ([GlassKit #23](https://github.com/JUNGHERZ/GlassKit/issues/23)).
  - `--gl-btn-primary-bg` and `--gl-color-primary-fill` reach the primary `<glk-button>`, `<glk-calendar>`, `<glk-date-strip>` and `<glk-steps>`. The dot of `<glk-radio>` follows `--gl-color-on-primary`, and the chosen date strip day's weekday is as strong as its number ([GlassKit #24](https://github.com/JUNGHERZ/GlassKit/issues/24)).
  - Tab bar items show a focus ring on keyboard focus.

### Compatibility

- An interactive list item is now a button. Put no other control inside it, because a button inside a button is lost to assistive technology. An item with actions of its own leaves `interactive` off and keeps the actions in its `trailing` slot.
- `<glk-popover>`'s panel is fixed in the top layer, no longer absolutely positioned in its parent.
- The panels of `<glk-popover>`, `<glk-tooltip>`, `<glk-menu>` and the breadcrumbs' overflow use the popover API: Chrome 114, Safari 17 and Firefox 125 or newer.

Measured in Chromium 153, WebKit 26.6 and Firefox 151 with the issues' pages and our own tests:
- **Tab bar:**
  - A sidebar of 240 by 420px with 44px rows, `aria-current="page"` on the active one, "Customers, 3 new" as a name and a link for `href`.
  - A rail 72px wide with 48px items and its tooltip beside the rail.
  - A rail docked at the end runs from top to bottom at the right edge, or at the left edge right to left.
  - Switching to the bottom bar in place keeps the same buttons, the active item and the drop.
- **`glk-closed`** fires 303 to 343ms after `close()`, the attribute, Escape or the backdrop, or within 5ms under reduced motion, together with the promise.
- **Tooltip:** not yet shown at 200ms, shown at 600ms, still open with the pointer on it, shown on keyboard focus, and gone after Escape with the focus in place.
- **Menu:** every key of the pattern, typeahead, checkbox and radio items, a click outside, and the panel shifted inside a 390px viewport. Its roles show in Chromium's accessibility tree.
- **Popover:** the panel lies in the top layer inside a 390px viewport, the closed page stays 390px wide, and Escape returns the focus to the trigger.
- **Tree:** all of its keys, lazy loading with `aria-busy`, and its levels, sizes, positions and states in Chromium's accessibility tree.
- **Loading and live changes:**
  - An item loads once and keeps its children when closed and opened again.
  - A failed load closes the item, describes and announces the message, and loads again on the next opening with `retry: true`.
  - A child moved into an unloaded item does not stop its load.
  - The focus stays on a moved item, goes to the item after a removed one, and goes to the open item around one in a level that closes. A focus outside the tree stays outside.
  - In a list the focus stays on a moved row, on the next row after a removal, and on the dropped item after a keyboard move.
  - `highlight()` flashes for 1.2s, and not at all under reduced motion.
- **Breadcrumbs:** fold at 390px into "1 more level", and a cancelled crumb does not navigate.
- **Sorting** by mouse, touch long press and keyboard, with the announcements word for word: within a list, into a container, onto a crumb, out of a tree level, cancelled by the page and by Escape. A swipe without a long press starts nothing.
- **Table:**
  - It sorts and cycles, and a cancelled sort keeps the state.
  - The sticky header stays at the wrap's top.
  - The empty state shows below the header.
  - Narrower than `list-below`, it becomes cards with the table's roles.
  - The edges shade and the action cells stay at the end while it scrolls sideways.
  - Nothing changes in the DOM at rest.

Docs (English and German), README and SKILL.md describe the new elements, the tab bar's layouts, sorting, loading on demand and changes in place. The showcases show the menu, the tooltip, the breadcrumbs, the tree, a sortable list, the table and a rail. The existing docs, showcase and landing pages render as in 1.31.0 in all three engines, in Chromium section by section, apart from the chosen date strip day's weekday.

---

## [1.31.0] – 2026-10-25

Versions stay aligned with GlassKit at 1.31.0, which this release is built against (peer dependency `>=1.31.0`).

### Added

- **`size` takes a height and `auto` together: `<glk-button size="sm auto">`.** `size` mapped to exactly one class, so a small button as wide as its text could not be written: `size="sm"` gave the small height without room beside the text, `size="auto"` the room at full height, and `size="sm auto"` no size class at all — a 56px button. Now one height (`sm`, `md` or `lg`; of two, the first counts) and `auto` combine, in either order. The issue offered a list or a boolean `fit`; the list keeps one attribute for the size and reads the way GlassKit's classes combine. ([#23](https://github.com/JUNGHERZ/GlassKit-Elements/issues/23))
- **Part `button` on `<glk-button>`**, the native button inside, for what the tokens do not reach. ([#23](https://github.com/JUNGHERZ/GlassKit-Elements/issues/23))
- **`badgeTone` on the options of `<glk-segmented>`.** The count took its colour only from the option's `tone`, which also puts a dot before the label. `badgeTone` — `primary`, `success`, `warning` or `error` — colours the count alone, through GlassKit 1.31.0's `.glass-segmented__badge--*`, without the dot; with both, the count keeps its own colour; an unknown value is ignored. Options filled in place update it, and the focus stays. ([#22](https://github.com/JUNGHERZ/GlassKit-Elements/issues/22))
- **Parts `item` and `badge` on `<glk-segmented>`**: each option's button and its count. Size and hairline of the count are GlassKit tokens (`--gl-segmented-badge-height`, `-font-size`, `-border`), which reach the element by inheritance. ([#22](https://github.com/JUNGHERZ/GlassKit-Elements/issues/22))

### Changed

- **Small buttons keep room beside their label.** A `size="sm"` button in a flex row, an empty state or a list's trailing slot took its width from its text and kept the browser's padding, 6px (Firefox 4px), so its edges touched the text. GlassKit 1.31.0 gives every button 24px, as `size="auto"` had: in the docs and the showcase "Small" grows from 51 to 87px and "Book" from 48 to 84px, and the showcase's row of three small buttons breaks into two lines in its narrow column. `--gl-btn-padding-x-sm` sets another value. `--gl-btn-radius` rounds the buttons alone, for pill-shaped ones. ([GlassKit #20](https://github.com/JUNGHERZ/GlassKit/issues/20), [#22](https://github.com/JUNGHERZ/GlassKit/issues/22))
- **GlassKit 1.31.0's contrast:** muted text, card text and icons reach WCAG AA by default, and the elements take the values by inheritance. ([GlassKit #19](https://github.com/JUNGHERZ/GlassKit/issues/19))

Measured in Chromium 153, WebKit 26.6 and Firefox 151 with the issues' pages: `size="sm"` in a flex row has 24px beside its text, which starts 25px from the edge (1.30.0: 6px and 7px, Firefox 4px and 5px); `size="sm auto"` and `"auto sm"` give `--sm --auto` and a 44px button (1.30.0: no size, 56px); `"sm lg"` gives `--sm`; the inner button carries `part="button"`. With `--gl-btn-radius: 9999px` on the page the button is round, the list and the segmented control stay at 16px. In `<glk-segmented>` `badgeTone: "error"` colours the count without a dot, `tone: "success"` with `badgeTone: "warning"` keeps the green dot and a warning count, an unknown tone gives a neutral count, options and counts carry their parts, and new options with the same values keep the buttons and the focus. With GlassKit's raised tokens set back to their 1.30.0 values, docs, showcase and landing pages render as in 1.30.0 in all three engines — in Chromium section by section — apart from the small buttons above, the showcase row that now breaks, and the new example of `badgeTone`.

---

## [1.30.0] – 2026-10-22

Versions stay aligned with GlassKit at 1.30.0, which this release is built against (peer dependency `>=1.30.0`).

### Changed

- **`<glk-sheet>` is a native `<dialog>` in the top layer.** Its overlay was a `div` with `position: fixed` and `z-index: 1000` in its shadow root, so whether it covered the page depended on stacking contexts and on how the browser composites: on an iPhone a fixed bottom tab bar with a backdrop filter and a transform now and then landed above an open sheet. Since 1.30.0 the overlay is a `<dialog>` opened with `showModal()`, as `<glk-modal>`'s has been since 1.20.0: it lies in the top layer, above every fixed or transformed element whatever its `z-index`, the page behind it is inert for pointer, keyboard and screen readers, focus moves in — an `autofocus` element takes it — and Escape arrives as the dialog's `cancel` event and slides it out. The slide and the fade stay as they were, on GlassKit 1.30.0's rules for `dialog.glass-sheet-overlay`; `inline` keeps the panel in the flow, and switching between the two works while open. The part `overlay` is the `<dialog>` now; the title names the dialog through `aria-labelledby`. ([#21](https://github.com/JUNGHERZ/GlassKit-Elements/issues/21))

### Added

- **`glk-open` on `<glk-sheet>` and `<glk-modal>`.** Nobody learned that a sheet had opened: only `glk-close` existed, and only for the visitor's close. Both now emit `glk-open` whenever they open — attribute, property or `show()`, also when they start open — so a page can hide its own fixed bars, for instance. `glk-close` keeps its meaning. ([#21](https://github.com/JUNGHERZ/GlassKit-Elements/issues/21))
- **The page behind an open sheet or modal does not scroll.** The top layer made the page inert for pointer and keyboard, but a wheel or a finger over the dimmed area still scrolled it, and on a phone touch scrolling moved the page and slid its bars. While either is open, the root scroller takes `overflow: hidden`, and a classic scrollbar keeps its room so the page does not shift; the lock is shared, so it ends only when the last open sheet or modal closes. Scripts of the page can still scroll it. ([#21](https://github.com/JUNGHERZ/GlassKit-Elements/issues/21))
- **Parts on `<glk-accordion-item>`:** `item`, `trigger`, `content`, `body`. Its shadow root had none, so a page could not reach the content at all. ([#20](https://github.com/JUNGHERZ/GlassKit-Elements/issues/20))

### Fixed

- **An open `<glk-accordion-item>` shows all of its content.** GlassKit capped the open content at `max-height: 500px` with `overflow: hidden`, so a section with 40 rows of 30px showed 500 of 1,220px and the rest, a "show more" row included, could not be reached. GlassKit 1.30.0 slides a grid row from `0fr` to `1fr` instead: the section takes the height of its content, however long, also when the content grows while open, and the slide stays. ([#20](https://github.com/JUNGHERZ/GlassKit-Elements/issues/20))
- **Escape pressed twice on `<glk-modal>` emitted `glk-close` twice.** The second press arrived while the modal faded out; it is ignored now, on the sheet as well.
- **A modal or sheet with nothing to focus no longer rings the screen.** `showModal()` then focuses the dialog itself, and Chromium and WebKit drew its focus ring along the edges of the viewport; GlassKit 1.30.0 gives both dialogs no outline. Tab still goes to the first control.

Measured in Chromium 153, WebKit 26.6 and Firefox 151, with the issues' pages: the accordion item shows 1,220 of 1,220px (1.29.1: 500) and has its four parts. The sheet matches `:modal` after `setAttribute('open', '')`, `glk-open` fires once, the `autofocus` field has the focus, the root takes `overflow: hidden` and a wheel over the scrim leaves the page where it was (1.29.1: no event, focus on the body, the page scrolled); Escape and a scrim click slide it out with one `glk-close`, `close()` with none; a modal and a sheet open together keep the lock until the second closes; a sheet moved while open stays modal; an inline sheet opens no dialog and locks nothing, and turned into an overlay while open it becomes modal with `glk-open`. The modal emits `glk-open` and locks the page as well, and two Escapes give one `glk-close` (1.29.1: two). An open sheet renders pixel-identical to the `div` of 1.29.1, light and dark, 390 and 800px wide.

---

## [1.29.1] – 2026-10-21

Rebuilt against GlassKit 1.29.1; the peer dependency moves to `>=1.29.1`.

### Fixed

- **`<glk-list flush>` reaches both edges of its container.** The inner list carries GlassKit's `.glass-list--flush`, which kept `width: 100%` and only moved to the start: in a `<glk-card>` it ended 4px from the left inner edge and 44px from the right. With GlassKit 1.29.1 it spans the card, the body of a `<glk-modal>` and a `<glk-sheet>` from edge to edge; the card and the modal body hand their padding to the list as `--gl-list-flush-inset`, which reaches its shadow root by inheritance. Measured in Chromium 153, WebKit 26.6 and Firefox 151: 0.0px from both inner edges in all three. ([GlassKit #18](https://github.com/JUNGHERZ/GlassKit/issues/18))

---

## [1.29.0] – 2026-10-21

Versions stay aligned with GlassKit at 1.29.0, which this release is built against (peer dependency `>=1.29.0`).

### Added

- **A count per option in `<glk-segmented>`: `badge` and `badgeLabel`.** In an admin area a customer record has a row of tabs — payments, subscriptions, invoices, tickets — and a tab should say that something waits there, and how much. `tone` puts a dot before the label, which says that, not how much, so the count went into the label ("Current (2)"), where it read as part of it and could be neither styled nor announced apart. An option is `{ value, label, tone?, disabled?, badge?, badgeLabel? }` now. `badge`, a number or a short text, shows as GlassKit 1.29.0's `.glass-segmented__badge` after the label, neutral or in the tone's colour; missing, empty or `0` shows none. The button's name says it with the label, "Tickets, 1", and `badgeLabel` words it, "Tickets, 1 open". With `icon-only` the badge sits at the icon's corner, as on `<glk-tab-item>`, and the button's `title` carries it as well. Measured in Chromium 153, WebKit 26.6 and Firefox 151: the badges stand after their labels, or 4px above and 8px beyond the icon in an icon-only row; the names read "Payments, 2", "Invoices, 12 open", "Alerts, 1 new", and "Mails" for a `0`; the drop covers the chosen option with its badge, and in a scrolling row the option stays centred; a tap on a badge chooses its option. ([#19](https://github.com/JUNGHERZ/GlassKit-Elements/issues/19))
- **New options with the same values in the same order fill the buttons in place.** Setting `options` rebuilt every button, so a keyboard user on the row lost the focus whenever a count changed, and the drop was handed a new element. Now the buttons stay and take their new label, tone, icon box and count; other values or another order rebuild the row as before. Measured in all three engines: after three counts changed, the six buttons are the same nodes, the focus stays on the focused option, the drop stays where it was, and no `glk-change` fires; in 1.28.1 the buttons were new and the focus was gone. ([#19](https://github.com/JUNGHERZ/GlassKit-Elements/issues/19))

---

## [1.28.1] – 2026-10-20

GlassKit is unchanged; the peer dependency stays `>=1.28.0`.

### Fixed

- **A tap on a slotted icon chooses the `<glk-segmented>` option.** The row found the option's button with `event.target.closest('button[data-value]')`. A click on an icon from `slot="icon-<value>"` has that icon as its target, in the light DOM, where `closest()` walks the light-DOM ancestors and never meets the button in the shadow root. In an `icon-only` row, where the 18px icon covers the middle of every 34px option, most taps chose nothing. The button now comes from the event's composed path. Slotted SVGs, font icons and custom elements were affected alike; text labels were not, they live in the shadow root. Measured in Chromium 153, WebKit 26.6 and Firefox 151: a tap on the centre of a slotted SVG, a font icon or a custom element chooses its option and emits `glk-change` once — in 1.28.0 it chose nothing; the icon of a disabled option chooses nothing; label text, the keyboard and a drag of the drop work as before, and so does an icon with `pointer-events: none`, a workaround that can go now. ([#18](https://github.com/JUNGHERZ/GlassKit-Elements/issues/18))

---

## [1.28.0] – 2026-10-20

Versions stay aligned with GlassKit at 1.28.0, which this release is built against (peer dependency `>=1.28.0`).

### Added

- **Icons that are not inline SVG in `<glk-tab-item>`: `slot="icon"`.** The item copied the first `<svg>` of its light DOM into its shadow root and showed nothing else, so an app whose tab icons come from Material Icons, a ligature font, or from an element of its own could not use them. Anything slotted as `icon` now sits in GlassKit's `.glass-tab-bar__icon`, before the badge, and takes the state colour from it (GlassKit 1.28.0): inactive, hover, active, the lens of the drop and the drag; on a bar without droplet the active icon carries the glow. An `<svg>` without `slot` is copied as before; with a slotted icon nothing is copied. ([#17](https://github.com/JUNGHERZ/GlassKit-Elements/issues/17))
- **Icons per option in `<glk-segmented>`: `slot="icon-<value>"`, and `icon-only`.** The options were text only. Each option now takes an icon from the slot named after its value — an `<svg>`, a font icon, an `<img>` — in GlassKit's `.glass-segmented__icon` before the label; an option without one has no icon box, and an icon added or removed later shows or hides it. The icon box is `aria-hidden`, so a font icon's text never joins the name. `icon-only` (property `iconOnly`) shows the icons alone, for a light / dark / auto switch: the row takes `.glass-segmented--icons`, and each label becomes the button's `aria-label` and `title`. ([#17](https://github.com/JUNGHERZ/GlassKit-Elements/issues/17))
- **`droplet` and `floating` are properties of `<glk-tab-bar>`.** The README called `droplet` "also a property", but `GlkTabBar` had no accessor, so `bar.droplet = true` set an own property and changed nothing; `floating` had the same gap. ([#17](https://github.com/JUNGHERZ/GlassKit-Elements/issues/17))
- **GlassKit 1.28.0's tokens reach the elements by inheritance:** `--gl-tab-bar-color`, `--gl-tab-bar-hover-color`, `--gl-tab-bar-label-size` and `--gl-tab-bar-z-index` for `<glk-tab-item>`, `<glk-tab-bar>` and `<glk-tab-dock>`; `--gl-segmented-active-bg`, `-shadow` and `-color` for the chosen option of `<glk-segmented>` and its drop. ([GlassKit #17](https://github.com/JUNGHERZ/GlassKit/issues/17), [GlassKit #14](https://github.com/JUNGHERZ/GlassKit/issues/14))

### Changed

- **`glk-tab-select` comes before `active` changes, and it is cancelable.** A bar item that opens a side drawer or an external link must not become active, but the item set `active` before it emitted `glk-tab-select`, and the bar, listening on its way up, removed `active` from the others and emitted `glk-tab-change` before a listener on the document had even seen the event: the page could only put `active` back, and on a droplet bar the drop ran to the item and back. Now `event.preventDefault()` keeps the current tab — no `active`, no `glk-tab-change`, and the drop stays. A drag that ends on such an item takes the same path, because the drop clicks the item, and the drop goes back. Uncancelled, the item becomes active and the bar emits `glk-tab-change` after `glk-tab-select`; in 1.27.0 a listener on the document received `glk-tab-change` first. ([#17](https://github.com/JUNGHERZ/GlassKit-Elements/issues/17))

### Fixed

- **The action buttons of `<glk-modal>` follow attribute changes.** The actions are copies of the buttons in `slot="actions"`, kept in step by the light-DOM observer — which watched content but not attributes. A confirm button that starts `disabled` stayed disabled in its copy after the page enabled it, a disabled copy forwards no click, and with a framework that binds only `disabled` (hybrids, lit, Vue) the dialog could never be confirmed. The observer of every element that copies light-DOM children now watches attributes too, so the copies of `<glk-select>`'s options and `<glk-tab-item>`'s SVG follow them as well. With as many actions as before, the copies change in place, so the one that has the focus keeps it while it is relabelled or disabled. Measured in Chromium 153, WebKit 26.6 and Firefox 151 with the issue's dialog: after typing DELETE the copy of Delete is enabled (in 1.27.0 it stayed disabled) and a click on it runs the original once; relabelled and marked `aria-busy` while focused, the copy stays the same node and keeps the focus; an option of `<glk-select>` disabled after connecting is disabled in the copy. ([#16](https://github.com/JUNGHERZ/GlassKit-Elements/issues/16))
- **An inline `onclick` on a modal action runs once.** The copy carried the original's `onclick` attribute and ran it, then handed the click to the original, which ran it again: the issue's `alert('deleted')` would have shown twice. The copies carry no inline handlers now. Found while fixing the above. ([#16](https://github.com/JUNGHERZ/GlassKit-Elements/issues/16))
- **From GlassKit 1.28.0:** under a scaled ancestor the drop of `<glk-tab-bar droplet>` and `<glk-segmented droplet>` lands on the chosen item, at rest, while the transform runs and during a drag ([GlassKit #16](https://github.com/JUNGHERZ/GlassKit/issues/16)); the items of the fixed `<glk-tab-bar>` sit in the middle without a home indicator ([GlassKit #17](https://github.com/JUNGHERZ/GlassKit/issues/17)); seven steps in `<glk-steps>` fit a narrow column, so a `::part(steps)` gap workaround can go ([GlassKit #15](https://github.com/JUNGHERZ/GlassKit/issues/15)).

### Compatibility

- A listener on `glk-tab-select` that read the item's `active` there sees the previous state now; `glk-tab-change` still comes after the change. The bar no longer listens for `glk-tab-select`: the item calls it once the event went through uncancelled, so a `glk-tab-select` dispatched by a page switches no tab.

Measured in Chromium 153, WebKit 26.6 and Firefox 151: a slotted text icon, a custom element and a slotted SVG take the inactive colour, the hover colour, the primary when active and while the dragged drop is over them, and no SVG is copied next to them; `glk-tab-select` cancelled from a listener on the document leaves `active`, the drop and `glk-tab-change` alone on a tap and on a drag, where the drop returns to the current tab; segmented icons are 18 × 18 px, icon-only options 34 × 34 px with `aria-label` and `title`, the icon under a dragged drop scales by 1.15; `bar.droplet = false` removes the attribute, the class and the drop, `true` brings them back; the new GlassKit tokens arrive in every shadow root. Docs, showcase and landing pages render pixel-identical to 1.27.0, except the fixed tab bar of the docs, whose items moved to the middle, and the narrow steps, whose lines reach 2px closer to their circles.

---

## [1.27.0] – 2026-10-18

Versions stay aligned with GlassKit at 1.27.0, which this release is built against (peer dependency `>=1.27.0`).

### Added

- **`droplet` on `<glk-tab-bar>` and `<glk-segmented>`: a fluid selection.** One attribute, also a property and switchable at runtime, sets the chosen item on a drop of glass that floats a little above the row, as in iOS 26. A tap sends it to the new item like water on a pane: the leading edge goes first, the trailing one follows, it runs flatter on the way and settles with a small wobble, and the icons or the text it passes grow or light up as under a lens. A finger can drag it along the row; let go, and the item below is selected through the same path as a tap: `glk-tab-select` and `glk-tab-change` on the tab bar, `value`, `glk-change` and the form value on the segmented control, disabled options skipped. With `overflow="scroll"` a swipe still scrolls the row, only the drop itself is dragged, and the row scrolls along at its edges; the centring of the chosen option keeps working with the drop riding along. It is GlassKit 1.27.0's `--droplet`, moved by its `glasskit-droplet.js`. The bundles carry the module, and the per-component files share it as a chunk of their own, so an import map needs no entry beyond `glasskit-styles.js`. Measured in Chromium, WebKit and Firefox: after load, a tap and a drag the drop covers the active tab's button or the chosen option to 0.1 px; dragging from Upload to Home fires `glk-tab-change` for Home; a drag onto a disabled option keeps the nearest usable one; a drag to Contextual sets `value`, `glk-change` and the form value; in a scrolling row a far option is revealed and keeps its drop; a disabled row dims the drop; removing and re-adding `droplet` switches it off and on. ([GlassKit #13](https://github.com/JUNGHERZ/GlassKit/issues/13))
- **GlassKit's tokens for the active tab reach `<glk-tab-item>`:** `--gl-tab-bar-active-bg` and `--gl-tab-bar-active-shadow` for a capsule behind it, `--gl-tab-bar-spotlight-opacity` and `--gl-tab-bar-active-glow`. A capsule no longer needs a sheet of its own through `hostStyles`. Checked in all three engines, fixed and floating bar, unset and set; on a droplet bar the drop takes the capsule's surface. ([GlassKit #13](https://github.com/JUNGHERZ/GlassKit/issues/13))

### Fixed

- **The items of `<glk-tab-bar floating>` take the floating look.** GlassKit's rules for floating items are descendant selectors of the bar's class, and every `<glk-tab-item>` renders its button in a shadow root of its own, so the items kept the fixed bar's look: no spotlight, a square 60 px wide hit area, and the dot below the active icon. The bar now hands its state to the items, whose wrappers carry it; the items match GlassKit's floating markup in radius, width, spotlight and dot. On the docs, showcase and landing pages as they were in 1.26.0, only the floating tab bars change: with the tab bars hidden, docs and showcase render pixel-identical in Chromium, WebKit and Firefox, and the landing page differs only in the floating bar of its phone mockup.

---

## [1.26.0] – 2026-10-18

Versions stay aligned with GlassKit at 1.26.0, which this release is built against (peer dependency `>=1.26.0`).

### Added

- **Primary-coloured text has a token of its own: `--gl-color-primary-text`.** GlassKit 1.26.0 separates the primary as text from the primary as fill. In the elements, the icon and label of the active `<glk-tab-item>`, `<glk-list-item variant="accent">`, the value of `<glk-range>`, the primary action of `<glk-modal>`, and the trigger on hover and the chevron of an open `<glk-accordion-item>` take it; buttons, toggles, steps and the chosen days of `<glk-date-strip>` and `<glk-calendar>` keep the primary. A brand that darkens its primary for white button text lightens the text in its dark theme without changing a button, and `--gl-tab-bar-active-color` colours the active tab alone. Both reach every shadow root by inheritance, also on a page that loads only these elements: the token blocks the bundle puts on the document declare `--gl-color-primary-text` in both themes. Measured in Chromium, WebKit and Firefox: set in the dark theme, both arrive in every element listed; in a nested `data-theme="light"` scope `--gl-color-primary-text` keeps the light primary; the fill of `<glk-button variant="primary">` stays as it was. ([GlassKit #12](https://github.com/JUNGHERZ/GlassKit/issues/12))

With the tokens unset, docs, showcase and landing pages render pixel-identical to 1.25.0 in Chromium, WebKit and Firefox.

---

## [1.25.0] – 2026-10-16

Versions stay aligned with GlassKit at 1.25.0, which this release is built against (peer dependency `>=1.25.0`).

### Added

- **Tint surfaces: `data-surface="tint"` on `<html>`.** GlassKit 1.25.0's preset for a page with a background of its own: the surfaces in the flow become see-through tints of the text colour, nothing blurred, while what lies over other content keeps the solid values. That holds inside the shadow roots as well — the panels of `<glk-modal>`, `<glk-sheet>`, `<glk-popover>`, `<glk-toast>`, `<glk-tab-bar>` and `<glk-tab-accessory>`, with the fields inside them — because GlassKit's panel rule matches on the theme wrapper, which mirrors `data-surface` with any value. Measured in Chromium, WebKit and Firefox: `<glk-card>` and `<glk-input>` show the page through, `<glk-button variant="secondary">` and the panel of an open `<glk-modal>` do not. ([GlassKit #11](https://github.com/JUNGHERZ/GlassKit/issues/11))
- **GlassKit's new tokens reach the elements by inheritance:** `--gl-blur-overlay` for the dimmer of `<glk-modal>` and `<glk-sheet>`, `--gl-toggle-track-bg` / `-checked` for `<glk-toggle>`, the `--gl-radio-*` tokens for `<glk-radio>`, `--gl-textarea-field-sizing` for `<glk-textarea>` and `--gl-input-picker-icon` for date and time fields in `<glk-input>`. Measured: set on `:root`, each arrives inside the shadow root. ([GlassKit #11](https://github.com/JUNGHERZ/GlassKit/issues/11))

### Fixed

- **A form element without a label keeps no gap above its field.** `<glk-input>`, `<glk-select>` and `<glk-textarea>` render their label element even when `label` is empty, and it kept the input group's 8px gap; GlassKit 1.25.0 hides an empty label. With it, a long value in `<glk-input>` ends in an ellipsis, and a read-only `<glk-textarea>` has no resize handle. ([GlassKit #11](https://github.com/JUNGHERZ/GlassKit/issues/11))

With the presets and tokens unset, docs, showcase and landing pages render pixel-identical to 1.24.0.

---

## [1.24.0] – 2026-10-14

Versions stay aligned with GlassKit at 1.24.0, which this release is built against (peer dependency `>=1.24.0`).

### Added

- **Solid surfaces: `data-surface="solid"` on `<html>`.** GlassKit 1.24.0's preset makes every surface opaque and turns blur and gloss off. Its tokens reach the shadow roots by inheritance, also on a page that loads only these elements, because the preset is part of the tokens the bundle puts on the document. The theme wrapper of each element mirrors the attribute, as it mirrors `data-theme` and `data-density`: set from the start, followed on every change, removed with the attribute, and caught up when a moved element comes back. Measured in Chromium, WebKit and Firefox: card, buttons, field, select, textarea, toggle, checkbox, radio, list, segmented control, search and accordion item each show the same pixels inside over a red and over a blue page, and blur computes to `0px` in every shadow root. ([GlassKit #9](https://github.com/JUNGHERZ/GlassKit/issues/9))

Without the attribute, docs, showcase and landing pages render pixel-identical to 1.23.0.

---

## [1.23.0] – 2026-10-14

Versions realign with GlassKit at 1.23.0, which this release is built against (peer dependency `>=1.23.0`).

### Added

- **List text in `<glk-list-item>` can wrap, decided once for a whole app.** Title and subtitle were cut on a phone — one line with an ellipsis, `wrap` clamped at three lines — and the rules sat in the shadow root, out of a project's reach. GlassKit 1.23.0's list tokens reach into the element by inheritance: `--gl-list-title-white-space` and `--gl-list-subtitle-white-space` (`normal` wraps) and `--gl-list-subtitle-lines` (the clamp of `wrap`, `none` shows every line), set on `:root`, one `<glk-list>` or one row. Unset, every row renders as before. A workaround through the `hostStyles` hook can go. ([GlassKit #10](https://github.com/JUNGHERZ/GlassKit/issues/10))

### Fixed

- **A long word in a `wrap` subtitle breaks instead of being clipped, and a `wrap` row without a subtitle keeps its title centred** — both from GlassKit 1.23.0. An e-mail address ran 310 px wide out of a 198 px column; an empty subtitle hidden with `hidden` still took a line's gap. ([GlassKit #10](https://github.com/JUNGHERZ/GlassKit/issues/10))

Measured in Chromium, WebKit and Firefox at a 360 px viewport: `<glk-list-item>` gives the same line counts and row heights as plain GlassKit markup, with and without the tokens. Docs, showcase and landing pages render pixel-identical to 1.22.3.

---

## [1.22.3] – 2026-10-08

GlassKit is unchanged; the peer dependency stays `>=1.22.2`.

### Fixed

- **A `<fieldset disabled>` disables the form elements inside it.** The browser already counted them as disabled — `:disabled`, left out of `FormData` — but their native controls live in the shadow root, where no fieldset reaches, and stayed enabled: every field was reachable with Tab, typing and clicks changed the values, and `<glk-button type="submit">` fired `glk-click` and sent the form, empty. The elements now take the state from `formDisabledCallback`, which the browser calls for the element's own `disabled` attribute and for a fieldset alike, also when an element moves into or out of one. Inside a disabled fieldset they look disabled, drop out of the tab order, take no input and send nothing; a required empty field is barred from validation and counts again once the fieldset is enabled. The `disabled` property still reflects the attribute only, as on a native control. Radios skip a fieldset-disabled member of their group with the arrow keys, and the tab stop moves off it. ([#15](https://github.com/JUNGHERZ/GlassKit-Elements/issues/15))
- **`<glk-segmented disabled>` and `<glk-calendar disabled>` work.** Neither handled the attribute: the browser counted them as disabled and left them out of the form data, but a click still changed the value. Now the segmented row and the calendar's arrows and days are disabled; an option's own `disabled` stays as it is. ([#15](https://github.com/JUNGHERZ/GlassKit-Elements/issues/15))

### Added

- **A `disabled` property on every form element.** `<glk-search>`, `<glk-range>`, `<glk-segmented>` and `<glk-calendar>` had none; it sits on `GlkFormElement` now. A subclass of `GlkFormElement` overrides `applyDisabled(disabled)` to hand the state to its native controls; it runs after the first render and on every change.

Measured in Chromium and WebKit with every form element inside `<form><fieldset disabled>`, 21 checks per engine: all native controls disabled with GlassKit's disabled look, Tab passes them, clicks and typing change nothing, no submit, no `glk-click`; enabled again, everything works and the button submits once; own attribute and fieldset combine in every order; an element moved in or created inside is disabled from the start; a calendar month shown while disabled stays disabled. Docs, showcase and landing pages render pixel-identical to 1.22.2.

---

## [1.22.2] – 2026-10-08

### Fixed

- **In a `<glk-input>` affix, only what can be used takes the click.** Since 1.22.0 `::slotted(*)` gave pointer events back to everything slotted into `prefix` and `suffix`. A unit or an icon caught the click instead of the field. A disabled button took it, and focus delegation then moved the focus into the field — also into a read-only field whose container locks it with `pointer-events: none`, because the explicit `auto` outweighed the inherited `none`. Now the slots follow GlassKit: enabled controls, `<glk-button>`, `<glk-select>` and the other form elements included, links and elements with `tabindex` take the click; text, icons and disabled controls let it through to the field. A control has to sit in the slot itself: one wrapped in a slotted element needs `pointer-events: auto` from the page. A control passed on through another component's `<slot>` counts as slotted. Measured in Chromium and WebKit on the issue's page and 21 more cases: the unit, the icon and the disabled button hand the click to the field; in the locked container nothing reacts and the focus stays out; an enabled button, a link, a `<glk-button>` and a `<glk-select>` take their own. Docs, showcase and landing pages render pixel-identical to 1.22.1. Rebuilt against GlassKit 1.22.2, which applies the same rule to plain markup; the peer dependency moves to `>=1.22.2`. ([#14](https://github.com/JUNGHERZ/GlassKit-Elements/issues/14))

---

## [1.22.1] – 2026-10-08

### Fixed

- **`<glk-input type="date">` and `type="time"` fit narrow columns again in Chrome and Edge.** Rebuilt against GlassKit 1.22.1. Since 1.22.0 the field sits in GlassKit's `.glass-input-wrap`, whose grid column held a Chromium date or time input at its whole intrinsic width: two date fields side by side in a phone-width card overlapped each other and ran past the card's edge (in a 300 px row the second ended at x = 339), time fields likewise; Safari was not affected. The column shrinks now, and every field ends at its column again — measured in Chromium and WebKit, with and without a suffix, which keeps its padding. The `glk-input::part(box) { grid-template-columns: minmax(0, 1fr) }` workaround can go. The peer dependency moves to `>=1.22.1`. ([GlassKit #8](https://github.com/JUNGHERZ/GlassKit/issues/8))

---

## [1.22.0] – 2026-10-07

Versions realign with GlassKit at 1.22.0, which this release needs (peer dependency `>=1.22.0`) for the input affixes.

### Added

- **`<glk-input>` has `prefix` and `suffix` slots.** It had no slot at all, so a currency, a unit, an icon or a button inside the field's box had to be laid over it from outside, with the field's padding changed through the shadow root to keep the text clear. Now `<span slot="suffix">EUR</span>` sits inside the box at the end, a `slot="prefix"` icon at the start — right to left they swap sides —, both centred on the field. An affix shows only while something is slotted into it, and its width is measured, so the text keeps clear of a unit of any length and the room is there from the first frame, without sliding. A click on slotted text or an icon focuses the field; a slotted button or link takes its own click. Their text is read with the field as its description. New parts: `box`, `prefix`, `suffix`. Built on GlassKit 1.22.0's `.glass-input-wrap`. Without slotted content a field renders exactly as before — the docs, showcase and landing pages are pixel-identical in Chromium and WebKit. Measured: "EUR" 16 px from the end with the field's padding at 16 + 29 + 8 px, "https://" as prefix 48 px with the text after it, an 18 px icon giving 42 px; an affix added later shows and makes room, removed, the field is back to 16 px. ([#12](https://github.com/JUNGHERZ/GlassKit-Elements/issues/12))
- **`readonly` on `<glk-input>` and `<glk-textarea>`,** with a `readOnly` property. The attribute did not reach the field: a record shown before an edit mode was switched on stayed editable, and typing emitted `glk-input` and `glk-change`. The inner field is read-only now — focusable, selectable and submitted with the form, not editable, and barred from validation like a native read-only field. Measured in Chromium and WebKit: typing into `<glk-input readonly value="Ada">` leaves "Ada", the field takes the focus, the form submits "Ada"; `readOnly = false` makes it editable again. ([#11](https://github.com/JUNGHERZ/GlassKit-Elements/issues/11))

### Fixed

- **A value set as a property survives, whatever the moment.** Frameworks bind values as properties right after creating an element — hybrids whenever the name is a property, lit's `.value`, Vue —, before it is connected and before `<glk-select>` has copied its options in. Measured across the elements, before this release: setting `value` on `<glk-select>`, `<glk-input>`, `<glk-textarea>`, `<glk-search>` or `<glk-range>`, or `checked` on `<glk-checkbox>`, `<glk-toggle>` or `<glk-radio>`, before connecting threw a `TypeError`; a `<glk-select>` given its value after connecting but before the options were copied showed its first option while the app held the other value, and saving kept the value the user had not seen. Now every such setter keeps what it cannot apply yet and `render()` takes it up, the getters read it back meanwhile, and `<glk-select>` keeps a value naming no option yet as the wanted value — selected as soon as an option carries it, until the user picks another. That also makes good the documented promise that a `value` attribute whose option arrives later is selected then: a surviving default selection used to win. A form reset returns `<glk-select>` to its `value` attribute instead of the first option. ([#13](https://github.com/JUNGHERZ/GlassKit-Elements/issues/13))
- **Properties set before the element was defined are no longer lost.** A property a framework sets while the bundle is still loading lands on the element itself and hides the class's setter — `<glk-list header>`, `<glk-progress value>`, `<glk-image-picker label>` and the form values above showed nothing of it. On first connect such a value is taken off the instance and set again through the setter. Checked for all nineteen settable properties, set before connecting, before the definition and after connecting: each one shows and reads back. ([#13](https://github.com/JUNGHERZ/GlassKit-Elements/issues/13))

### Documentation

- Docs (English and German), README and SKILL.md describe the slots, `readonly`, the wanted value of `<glk-select>` and that properties set early are kept. The prose that 1.20.0 to 1.21.2 added to SKILL.md and README is on one line per paragraph now, as the rest of the new text.

---

## [1.21.2] – 2026-10-05

### Fixed

- **Disabled elements look disabled.** Rebuilt against GlassKit 1.21.2, which adds the disabled state its controls were missing. `<glk-button disabled>` rendered exactly like an enabled button, with the pointer cursor and the hover lift; so did `<glk-pill>` and `<glk-tab-accessory>`, and `<glk-toggle>`, `<glk-checkbox>`, `<glk-radio>`, `<glk-textarea>` and `<glk-range>` showed no difference at all — `<glk-select>` was dimmed by Chrome's own stylesheet only. Now buttons, pill, accessory and the check controls dim to 0.45 with the not-allowed cursor and no hover effect, the fields to 0.4 like `<glk-input>`. Measured in Chromium and WebKit, opacity of the inner control with `disabled` on the element: 1 → 0.45 for button, pill, accessory, toggle, checkbox and radio, 1 (Chrome: 0.7 for the select) → 0.4 for select, textarea and range. The rules are part of GlassKit's component sheet, so they reach the shadow roots; the bundles carry that sheet and needed the rebuild. The disabled toggle and button on the showcase and the docs now look disabled. The peer dependency moves to `>=1.21.2`. ([GlassKit #7](https://github.com/JUNGHERZ/GlassKit/issues/7))

---

## [1.21.1] – 2026-10-05

### Fixed

- **Printed pages keep the state of the controls.** Rebuilt against GlassKit 1.21.1, whose print rule keeps the parts that carry a state in colour on paper — print dialogs leave out background graphics by default, and a checked `<glk-checkbox>` printed like an empty one, a `<glk-progress>` printed empty, the chosen day of `<glk-calendar>` paler than the others. The rule is part of GlassKit's component sheet, so it reaches the shadow roots; the bundles carry that sheet and needed the rebuild, the per-component files take it from the project's GlassKit. Measured in Chromium with `page.pdf()` without background graphics, inked pixels inside the indicator, on / off: `<glk-toggle>` 231 / 222 → 1025 / 226, `<glk-checkbox>` 87 / 79 → 511 / 79, `<glk-radio>` 75 / 67 → 383 / 67, the chosen `<glk-calendar>` day 42 → 1915 against 56 for another day; the `<glk-progress>` fill, the current `<glk-steps>` step and the calendar's tone dots now print. The peer dependency moves to `>=1.21.1`. ([GlassKit #6](https://github.com/JUNGHERZ/GlassKit/issues/6))

### Documentation

- README, SKILL.md and the docs (English and German) describe printing, with a `beforeprint` / `afterprint` snippet that prints a dark page in the light theme; the elements follow the switch in time for the print (checked in Chromium).

---

## [1.21.0] – 2026-10-05

Versions realign with GlassKit at 1.21.0, which this release needs (peer dependency `>=1.21.0`). Contributed as pull request [#10](https://github.com/JUNGHERZ/GlassKit-Elements/pull/10), the companion of GlassKit's [#5](https://github.com/JUNGHERZ/GlassKit/pull/5).

### Added

- **`data-density` on `<html>` reaches the elements, like `data-theme`.** GlassKit 1.21.0 turns the sizes of fields, buttons, toggles, checkboxes, radios, list rows and modal actions into density tokens, with `data-density="compact"` on `<html>` as a denser preset for admin screens, desktop layouts and narrow forms. The values arrive in every shadow root by inheritance — GlassKit puts the preset into `tokensCss`, which the elements place on the document in `@layer glasskit-defaults` — so a project's own density values (`[data-density='compact'] { --gl-btn-height: 36px; }`) reach the elements too; with `data-glk-defaults="off"` the preset comes from `glasskit.css` on the page, like every other token. The global `MutationObserver` now watches `data-density` next to `data-theme` and `data-glk-defaults` and mirrors it onto every element's `.glk-wrapper`: set when the wrapper is created, updated when `<html>` changes, removed when `<html>` has none. A rule keyed on the attribute — a GlassKit component rule, the `hostStyles` of a project's own `GlkElement` — therefore matches inside the shadow root, as it does for the theme. `GlkElement` gains `_syncDensity(density)` next to `_syncTheme(theme)`; the observer calls each only for the attribute that changed. The bundles are built against GlassKit 1.21.0 and carry its tokens; the per-component files use the GlassKit the project installs.

### Fixed

- **An element that was out of the document while the theme changed came back with the old theme on its wrapper.** The observer only reaches connected elements, and the wrapper took `data-theme` once, when it was created; an element removed and re-inserted after a theme switch — a cached view, a list a framework re-sorts — kept the old value. Since 1.20.0 that value also sets the wrapper's `color-scheme`, so such an element drew its native parts — a select's list, a date picker, scrollbars — in the other scheme. It now takes `data-theme` and `data-density` from `<html>` again whenever it is connected anew.

Verified in Chromium and WebKit (Playwright 1.63), the elements built against the GlassKit branch with the density tokens: without `data-density` every element measures as with 1.20.0, and the elements' index, showcase and docs (EN/DE) render pixel-identical, apart from regions that also differ between two renders of 1.20.0; with `data-density="compact"` on `<html>`, at load and switched at runtime, `<glk-input>`, `<glk-select>` and `<glk-search>` measure 40 px with 12 px inner padding, `<glk-button>` 40 / 32 / 48 px, `<glk-textarea>` 88 px, `<glk-list-item>` 48 px, `<glk-toggle>` 44 × 26 px with an 18 px thumb, `<glk-checkbox>` and `<glk-radio>` 20 px, the `<glk-modal>` actions 44 px — with and without `glasskit.css` on the page, left to right and right to left. Every wrapper carries `data-density="compact"` and loses it with `<html>`; an element created after the switch starts with it, one detached during the switch catches up when it is inserted again, its `color-scheme` included.

---

## [1.20.0] – 2026-10-05

Versions realign with GlassKit at 1.20.0, which this release needs (peer dependency `>=1.20.0`). The first batch of findings filed as GitHub issues, from a product that is adopting GlassKit at full depth — mostly accessibility and forms. Everything below was measured in Chromium and WebKit.

### Fixed

- **Importing the elements no longer turns the page dark.** The token defaults went onto the document with GlassKit's `color-scheme: dark` included, so on a page that does not use GlassKit's theme the whole document switched: `color-scheme` of `:root` and of every native control to `dark`, unstyled text from black to white, links from `rgb(0, 0, 238)` to `rgb(158, 158, 255)`. The injected layer now carries the `--gl-*` tokens only. Each element sets `color-scheme` on its own theme wrapper, following `data-theme`, so native parts inside it — a select's list, a date picker — still match the element. Measured on a white page without GlassKit CSS: scheme, text and link colour stay as they were; the select inside `<glk-select>` is `dark`, under `data-theme="light"` `light`. **New:** `<html data-glk-defaults="off">` switches the defaults off, for a page that declares the tokens itself or wants them on part of the page only; the attribute is watched, so it may also be set or removed later. Until now the only way was the internal flag meant to detect duplicate bundles. Compatibility: a page that counted on the elements to make it dark sets `color-scheme` itself, or loads `glasskit.css`, whose token blocks set it. ([#1](https://github.com/JUNGHERZ/glasskit-elements/issues/1))
- **Form fields have accessible names, and focus reaches them.** The `<label>` of `<glk-input>`, `<glk-select>`, `<glk-textarea>` and `<glk-range>` sat next to the field without `for`, so the field had no name — with a placeholder, screen readers announced only that — and a click on the label text did nothing. Label and field are tied by id inside the shadow root now: `textbox "Vorname"`, `combobox "Land"`, `slider "Lautstärke"`. The `hint` of `<glk-input>` describes the field (`aria-describedby`), and `error` marks it `aria-invalid`. `<glk-search>`, which has no visible label, takes `label` as its accessible name. Form elements with one field open their shadow root with `delegatesFocus`, so `element.focus()`, a click on the label text and a click on a `<label for>` naming the element all land in the field. `<glk-segmented>` and `<glk-calendar>` keep it off: their first button is not the chosen one, and Tab already reaches the chosen one. An outer `<label for>` focuses the field but cannot name it across the shadow boundary — use `label` for the name. ([#2](https://github.com/JUNGHERZ/glasskit-elements/issues/2))
- **The form learns whether the fields are valid.** `GlkFormElement` had a `setValidity()` that nothing called, so an empty `required` field counted as valid: `form.checkValidity()` returned `true` and `requestSubmit()` sent the form. Every element built on one native field now copies that field's verdict onto the host after each change — value, attribute, reset — with the field as anchor, so the browser's bubble points at it and `reportValidity()` focuses it. `required`, `pattern`, `min`/`max`, `minlength`/`maxlength`, `type="email"` and the like stop a submit with the browser's own message; `validity`, `validationMessage`, `willValidate`, `checkValidity()` and `reportValidity()` answer on the element. `<glk-checkbox>`, `<glk-toggle>` and `<glk-radio>` gain `required`, radios by the native rule: one required radio makes its group required, any checked one satisfies it. `<glk-textarea>` and `<glk-select>` now also follow a `required` set after they rendered. A disabled field is barred from validation, as natively. `error` stays a marker and does not block — a server's verdict arrives that way, and it must not stop the next attempt. Measured: empty required fields make `checkValidity()` false, `requestSubmit()` sends nothing, `reportValidity()` focuses the first field; "nope" in a `type="email"` field is a `typeMismatch`; checking the second radio of a required group makes both valid; `form.reset()` validates again. ([#3](https://github.com/JUNGHERZ/glasskit-elements/issues/3))
- **`<glk-button type="submit">` submits its form, `type="reset"` resets it.** The native button lives in the shadow root, outside every form, so both types only emitted `glk-click`. The element is form-associated now and acts on its form once the click has finished bubbling — `preventDefault()` on the click stops it, as on a native button. Invalid fields stop the submit with the browser's message; the submit event names the element as its `submitter`; `form` and `type` are properties; `element.click()` acts like a click. Measured: one submit with complete `FormData` and the element as `submitter`, none after `preventDefault()`, one from `element.click()`; reset restores values and validity. Not covered: implicit submission — Enter in a `<glk-input>` does not submit the form. Compatibility: a form whose `<glk-button type="submit">` did its work in a `glk-click` handler now also submits for real — without a `submit` listener that calls `preventDefault()`, the browser sends the form and loads the page again. Handle `submit` instead, or drop `type="submit"`. ([#4](https://github.com/JUNGHERZ/glasskit-elements/issues/4))
- **`<glk-modal>` is a native dialog.** It had no dialog role, the focus stayed behind it, Tab walked through the page before it reached the modal's buttons, and its content was reachable while it was closed. The overlay is a `<dialog>` now, opened with `showModal()`: top layer, the page behind it inert for pointer, keyboard and screen readers, focus moving in and back to the opener on closing, named by its title (`aria-labelledby`), the content out of reach while closed. The fade stays — Escape arrives as the dialog's `cancel`, and the element turns it into the same animated close as a click on the dimmed area; both emit `glk-close`. The browsers pick the first focus differently, Chrome the first field of the content, Safari the first action; `autofocus` on an element in the content or on an action settles it. Moved while open, it opens as a modal again. Measured: `:modal` matches, `dialog "Eintrag löschen?"`, Tab cycles inside, a point over the page hits the overlay, Escape emits `glk-close` once and returns the focus to the opener. Compatibility: everything outside an open modal is inert — a `<glk-toast>` shown while it is open is neither clickable nor announced (moved into the top layer as a popover, it stays inert too; measured), so give feedback inside the modal or close it first; a `<glk-sheet>` opened from an open modal ends up behind it. ([#5](https://github.com/JUNGHERZ/glasskit-elements/issues/5))
- **`<glk-toggle>` is one switch, and clicks aimed at the element work.** The host carried `role="switch"` and `aria-checked` with a focusable native checkbox inside, so screen readers met a switch that contained a checkbox. The role moved onto the checkbox; the host carries no `role`, `aria-checked` or `aria-disabled` any more, and the tree shows `switch "Benachrichtigungen"`, nothing else. `toggle.click()` changed nothing, where a native checkbox toggles — and a `<label>` around the element or naming it clicks the host, too. A click aimed at the host itself is now handed to the input and the original stopped, so listeners see one click and one change; the same holds for `<glk-checkbox>`, `<glk-radio>` and `<glk-button>`. A press on the host's empty width (it is a block, the control narrower) still does nothing: Chrome gives a label's click the same `detail` and `isTrusted` as a real one, so the two are told apart by where the pointer went down. With GlassKit 1.20.0 the input lies on top of the track, so Playwright's `getByRole('switch').click()`, `check()` and `uncheck()` reach it instead of timing out on the covering track — `getByRole('checkbox')` and `getByRole('radio')` gain the same. Compatibility: CSS or tests that select `glk-toggle[aria-checked]` or `[role="switch"]` on the host use `glk-toggle[checked]` now. ([#6](https://github.com/JUNGHERZ/glasskit-elements/issues/6))
- **Accordion and popover triggers say whether they are open.** The accordion trigger carries `aria-expanded` and `aria-controls` now, and a closed section is `inert`: before, it was only squeezed to zero height, so Tab still walked into its links and screen readers read them. `<glk-popover>` sets `aria-expanded` on its trigger, again whenever the trigger is swapped; `<glk-button>` and `<glk-pill>` hand `aria-expanded`, `aria-haspopup` and `aria-pressed` on to their native button. Measured: `button "Abschnitt 1" [expanded=false]`, the closed section's link takes no focus and is missing from Chromium's accessibility tree, `button "Menü" [expanded]` while the popover is open. ([#7](https://github.com/JUNGHERZ/glasskit-elements/issues/7))
- **A toggle without label is as large as its track.** The host measured 64 × 34 px around a 52 × 30 track: the empty label kept its 12 px gap (GlassKit 1.20.0 hides an empty label), and the inline control sat on the text baseline with room for descenders below it — in a centred row the track sat 2 px high. The control aligns to the top of its line now: 52 × 30, centred at 9 px in a 48 px row. `<glk-checkbox>` and `<glk-radio>` lose the same descender room. Compatibility: stacked toggles, checkboxes and radios move closer — on the docs page a labelled toggle shrinks from 37.6 to 30 px, a checkbox from 27.4 to 25.6 px. ([#8](https://github.com/JUNGHERZ/glasskit-elements/issues/8))

### Changed

- **With GlassKit 1.20.0** the elements also get its fixes: `<glk-list-item>` without an icon no longer keeps 28 px for it — title at 20 px, row 56 instead of 60 px, divider from 20 px ([GlassKit #4](https://github.com/JUNGHERZ/GlassKit/issues/4)); the select's chevron is visible in the light theme ([GlassKit #1](https://github.com/JUNGHERZ/GlassKit/issues/1)); under `dir="rtl"` the elements mirror ([GlassKit #2](https://github.com/JUNGHERZ/GlassKit/issues/2)); `--gl-modal-max-width` widens `<glk-modal>` ([GlassKit #3](https://github.com/JUNGHERZ/GlassKit/issues/3)).

### Documentation

- **Component count and browser support in the README.** The badge said 33 components, the intro 29, the docs pages 29 and 33; the package ships 36 elements, as SKILL.md and the landing pages already said — now all of them do. Browser support named Chrome 90 and Firefox 103, but GlassKit's tokens are derived with `color-mix()`: the floor is Chrome and Edge 111, Safari 16.4, Firefox 113, and what the elements need themselves — constructable stylesheets, `ElementInternals`, `delegatesFocus`, `<dialog>`, `inert` — falls inside it. The refinements that come later are named. ([#9](https://github.com/JUNGHERZ/glasskit-elements/issues/9))
- Docs (English and German), README and SKILL.md describe validity, labels and focus, submit buttons, the dialog and its effect on toasts, the switch role, the triggers' states and the opt-out from the token defaults.

---

## [1.19.2] – 2026-09-26

### Fixed

- **`<glk-date-strip>` and `<glk-calendar>` name days in the page's language, not the browser's.** Without `locale` they went straight to `navigator.language`, so a German page opened on a phone set to English showed "SUN MON TUE" in the strip and started the calendar on Sunday — next to German text everywhere else. They now take the `lang` of the nearest ancestor, usually `<html lang>`, looked up across shadow roots through their hosts, so an element inside another component's shadow tree — a hybrids view, say — reaches the page's language, and a `<section lang="en">` in a German page stays English. Only without any `lang` does the browser language follow, then English; an empty `lang=""` means "unknown" in HTML and falls through to the browser. `locale` still wins over all of it. The page language decides weekday and month names, the chips' and days' `aria-label`s and the calendar's first day of the week. Measured in Chromium and WebKit with an `en-US` browser on `<html lang="de">`: "So Mo Di" and "Sonntag, 27. September 2026" instead of "Sun Mon Tue" and "Sunday, September 27, 2026", the calendar starts on Monday; a page without `lang` looks as before. Compatibility: a page whose `lang` differs from its visitors' browsers now shows its own language in these two elements — set `locale` to keep another. NotionKit Elements falls back to `<html lang>` since 1.17; this looks at the nearest ancestor instead. (EhrenPfoten, Elements finding 10.)

---

## [1.19.1] – 2026-09-26

### Fixed

- **The package carries `SKILL.md` and `CHANGELOG.md`.** `files` in package.json listed `dist/`, `src/` and `LICENSE` only, so no release up to 1.19.0 had them — an agent that reads `SKILL.md` from `node_modules`, or a developer looking up what changed, found nothing there and had to go to GitHub. The same gap NotionKit Elements closed in its 1.11.1; the question came up there.
- **Rebuilt against GlassKit 1.19.1**, whose `glasskit-styles.js` no longer embeds the `sourceMappingURL` comment of the minified sheet: all three bundles carried it inside their CSS text, where it pointed at a map that does not exist next to them. The peer dependency moves to `>=1.19.1`; no element changed.

### Added

- **`npm run check:package`, in CI and before every publish.** The release workflow runs it before it publishes, so a package that misses a file it points to no longer goes out; it reads the output of npm 10 and npm 12 alike (npm 12, which the release workflow installs, prints an object keyed by package name instead of a list). It packs the package without publishing and fails when an entry point of package.json (`main`, `module`, every `exports` target and pattern), `README.md`, `LICENSE`, `CHANGELOG.md`, `SKILL.md` or a source map named by a shipped file is missing — run against 1.19.0 it reports exactly the two missing documents and the three embedded map comments.

---

## [1.19.0] – 2026-09-26

Versions realign with GlassKit at 1.19.0.

### Added

- **`<glk-toast>` can offer something: a button and an ×.** It took `message`, `variant`, `duration` and `visible`; with `duration="0"` it stayed, but only code could close it, and there was no button — an offer like "A new version · Reload" had to live in a banner in the page. Now: `action-label` and `action-value`, or `show(message, { action: { label, value } })`, add GlassKit's `.glass-toast__action`, and with it an × (`.glass-toast__close`, named by `close-label`, "Close" by default); `dismissible` gives the × alone. A toast with an action stays until one of them is used, unless a `duration` is set, and it does not time out while the pointer or the focus is on it. The action emits `glk-action { action, label }` and closes the toast — unless a listener calls `preventDefault()`, or shows the next message from the handler ("Undo" → `show('Restored')`), both of which keep it up; the × and Escape emit `glk-close`; running out of time still emits `glk-dismiss`. `show()` keeps its old signature and gains an options form, `show(message, { variant, duration, action, dismissible })`: keys that are left out keep their attribute, except `action` — a message without one shows no button. The same shape as NotionKit Elements 1.19, with `glk-` names. (EhrenPfoten, Elements finding 9.)

- **An `icon` slot on `<glk-toast>`** replaces the built-in icon — an offer to reload wants a refresh icon, not the success check a toast without a variant shows. Leave the slotted icon's stroke unset and it takes the variant colour.

- **The toast is a live region.** `role="status"` and `aria-live="polite"` on the toast, so the message is announced; it was silent before. While hidden, its buttons are inert; closing it from the keyboard hands the focus back to where it came from.

- **`emit(name, detail, { cancelable: true })`** on `GlkElement` — the event can be cancelled with `preventDefault()`, and `emit()` returns `false` then. Without the option nothing changes.

### Fixed

- **The toast's icon never took the variant colour.** The built-in icons carried `stroke="currentColor"`, which wins over the colour GlassKit sets on `.glass-toast__icon`, so success, error and warning toasts all showed a white icon — unlike the CSS toast. The icons now inherit their stroke: green, red, yellow.
- **Changing `variant` on a visible toast hid it.** The class list was rebuilt without `is-visible` while the `visible` attribute stayed.
- **A second `show()` while the toast was up did not restart its timer**, so the second message disappeared early — at 400 ms, a second `show(…, 600)` was gone 200 ms later. It now runs its full duration.
- Rebuilt against GlassKit 1.19.0; the peer dependency moves to `>=1.19.0`.

Verified in Chromium and WebKit: the old `show(message, variant, duration)` still hides after its duration and emits `glk-dismiss`; an offer is still up after 3.5 s; the action emits `glk-action { action: "reload" }` and closes; `preventDefault()` and a `show()` in the handler keep the toast up; × and Escape emit `glk-close`, and Escape hands the focus back; a toast with a 600 ms duration is still up after 900 ms under the pointer and hides 600 ms after the pointer leaves; hidden buttons refuse focus; on a 390 px phone the offer is 358 px wide with both buttons inside.

---

## [1.18.0] – 2026-09-23

Versions realign with GlassKit at 1.18.0.

### Added

- **`<glk-badge variant="warning">`.** The element accepted `primary`, `success` and `error` and turned every other value into the neutral badge without a word, so `variant="warning"` — a state that waits for someone, like a booking still to be assigned — looked exactly like a cancelled one. It now maps to GlassKit 1.18.0's `.glass-badge--warning`, with its own tinted fill, border and text, and works with `interactive` and `selected`: a selected warning chip deepens its own yellow. A value outside the four still falls back to the neutral badge, as an unknown value of an enumerated attribute does. Rebuilt against GlassKit 1.18.0; the peer dependency moves to `>=1.18.0`. (EhrenPfoten, Elements finding 8.)

---

## [1.17.0] – 2026-09-22

Versions realign with GlassKit at 1.17.0.

### Added

- **`<glk-segmented overflow="scroll" | "wrap">` for more options than fit.** Seven areas in `<glk-segmented full>` did not fit on a phone: the row ran past its edge and the last area could not be reached. `overflow="scroll"` keeps one row that scrolls sideways (GlassKit's `.glass-segmented--scroll`, scrollbar hidden) and keeps the chosen option in view — centred in the row after the first layout, on every value change and when the row's width changes, through the row's own scrolling, so the page never moves; a value change glides unless reduced motion is asked for, a change of size snaps. `overflow="wrap"` breaks the row into lines (`--wrap`). Without the attribute the row stays one line, as before. Deviation from the proposal, which had two booleans `scroll` and `wrap`: `scroll` is a method of every element, and a framework that sets a property whenever the element has one — hybrids 9 checks `name in element`, Vue and React 19 do the same — would overwrite the method instead of setting the attribute, so `scroll="${…}"` would silently do nothing; one enumerated `overflow` also rules out asking for both at once. Verified in Chromium and WebKit, LTR and RTL: with the seventh option chosen it is visible after load; picking the first scrolls back to the start; `.value = 'd'` centres the fourth to the pixel; the page's scroll position never changes; keyboard focus scrolls the focused option into view. (EhrenPfoten, Elements finding 7.)

### Fixed

- **`<glk-input>` did not pass `min`, `max` and `step` to its field.** The element observed nine attributes, and `min`, `max`, `step`, `minlength`, `maxlength`, `pattern`, `autocomplete` and `inputmode` on the host never reached the inner `<input>` — a date field with `min` set to today still offered every past day in its picker. All eight are now handed down unchanged when present and removed when they go. The inner field's validity is still not reported to the surrounding form: like `required`, `pattern` and `min` constrain the field and its picker but do not block a submit. (EhrenPfoten, Elements finding 6.)

- **Rebuilt against GlassKit 1.17.0**, which the elements bundle: `<glk-input type="date">` (and `time`, `datetime-local`, `month`) keeps its column width on iOS — measured in the iOS 26.3 and 27.0 simulators at 402 px, the field sat 35 px past its column before and flush after, with the value at the start like every other field; several buttons in `<glk-empty>`'s `action` slot stand side by side with an 8 px gap instead of touching. The peer dependency moves to `>=1.17.0`.

### Changed

- `<glk-date-strip>` and `<glk-segmented>` share one helper for centring the chosen item (`src/reveal.js`, a shared chunk of the per-component build). It scrolls by a relative distance, so the strip now also centres in right-to-left layouts, where the absolute `scrollLeft` it used before runs negative.

---

## [1.16.1] – 2026-09-22

### Fixed

- **`title` on the elements that take a heading showed as a browser tooltip.** `<glk-sheet>`, `<glk-modal>`, `<glk-list-item>`, `<glk-accordion-item>` and `<glk-empty>` take their heading as `title` — which is also the global HTML attribute, so hovering a sheet floated its heading over the form, and a list showed a tooltip on every row. The elements now read the attribute and take it off the host (`GlkElement.takeTitle()`): a later `setAttribute('title', …)` is consumed the same way, `el.title` answers from the stored value and setting it never touches the attribute, and a framework that binds `title` as a property — hybrids, lit's `.title` — never puts one on the host at all. The API is unchanged, `title="…"` stays the documented attribute; what changes is that `getAttribute('title')` returns `null` after upgrade. Every other element keeps the native `title` tooltip. The proposal was a new `heading` attribute with `title` removed after reading; the second half is what happened, the first would have given one thing two names across five elements. (EhrenPfoten, Elements finding 5.)

---

## [1.16.0] – 2026-09-22

### Added

- **Three elements from EhrenPfoten: `<glk-date-strip>`, `<glk-calendar>`, `<glk-image-picker>`.** The ones that waited until real data had settled their attributes — the strip and the calendar run in booking (29-day horizon), in the team's day view and for schedule exceptions, the picker in the dog and profile photo upload. Built there as `GlkElement` subclasses by the rules in SKILL.md and reviewed here class by class. They arrive as copies with what the project proposed from the field, plus the deviations named below, which the project mirrors. Needs GlassKit 1.16.0 for the three CSS blocks; the peer dependency moves to `>=1.16.0`.

  `<glk-date-strip>` (navigation): `start`, `days`, `value`, `today`, `marks`, plus `locale` and `label`. Against the project's element: the chips are a `role="group"` of `aria-pressed` buttons like `<glk-segmented>`, not a `role="listbox"` — `aria-pressed` on a `role="option"` is invalid, and the CSS hangs on `aria-pressed`; every chip is named with its full date from `Intl` ("Sonntag, 11. Oktober 2026") instead of the visible "So 11"; weekday names come from `Intl.DateTimeFormat` for the `locale` (the browser language by default) — the German constants are gone, and so is the German `aria-label`: `label` sets one, there is none without it; the strip is one tab stop with arrow keys, Home and End, where 29 chips were 29 tab stops; the chosen chip is centred in the strip after the first layout and on every value change, computed from client rects and applied to the strip's own `scrollLeft` (`scrollIntoView` would scroll every ancestor, the page included) and re-centred when the strip's width changes — a parent that upgrades later and adds its padding, a resize; `marks` takes a tone (`primary` / `success` / `warning` / `error`) or `{ tone, disabled }`, where `disabled` makes the chip unpickable — the project's `closed` becomes `{ "tone": "error", "disabled": true }`, or just `"error"` when a closed day should stay tappable; `glk-change` only on an actual change.

  `<glk-calendar>` (forms): `month`, `value`, `today`, `marks`, plus `min`, `max`, `locale`, `week-start`, `label`, `prev-label`, `next-label` and `name`. Against the project's element: arrows only move focus and Enter or Space picks — the APG grid pattern — so a calendar that opens a sheet on every pick stays quiet while the user looks around, where the project's version picked on every arrow step; `min`/`max` mark days outside as `aria-disabled="true"`: in the arrow path and announced, never picked and never in `glk-change` — `disabled` would have taken them out of the arrow path, since a disabled button cannot take focus; the days are a `role="group"`, not `role="grid"` (a grid demands rows and cells with `aria-selected`); PageUp/PageDown move by a month, Home/End to the ends of the week; month title and weekday names come from `Intl`, and so does the first day of the week (`Intl.Locale.prototype.getWeekInfo()`, Monday where a browser cannot say, `week-start` overrides) — the German constants and labels are gone, `prev-label` / `next-label` default to English; the nav buttons carry SVG chevrons; the title is `aria-live="polite"`, so a new month is announced; a value set to another month flips the calendar there, also when `month` was set; form-associated like every other element in the forms group (`name`, `setFormValue`, reset restores the initial value); `glk-change` only on an actual change — a project that reopens a sheet by picking the same day again clears `value` when the sheet closes.

  `<glk-image-picker>` (forms) — the project's photo picker, renamed with its CSS block because it takes any image: `src`, `label`, `round`, `max`, plus `hint`, `type`, `quality`, `accept`, `choose-label`, `change-label`, `remove-label`. Against the project's element: Choose is a real `<button>` that opens the hidden file input — the project's `<label>` around a hidden input could not be reached by keyboard at all; a file the browser cannot decode (Chrome and HEIC, a corrupt file) emits `glk-error { message, name }`, where the project's version rejected silently; the remove button is really hidden — `hidden` on a `.glass-btn` lost to its `display: flex` until GlassKit 1.16.0, which is why the project's picker shows Remove without an image; after remove, focus moves to Choose instead of falling off the vanished button; the German texts are gone, and there is no default hint at all, since what is accepted depends on `accept` and on the browser; a JPEG is drawn on white first, so a transparent PNG does not come out on black; `size` counts the base64 payload without prefix and padding; `label` names the group (`aria-labelledby`), `hint` describes it. Not form-associated, as proposed: the form value would be either the original file, which is not what gets uploaded, or a data URL of megabytes. The `glk-file` with a preview slot that the plan foresaw does not exist; this element is the answer to that need.

  Verified in Chromium and WebKit: 29 chips with a deep link to the 20th day — the chosen chip inside the strip's visible range, centred to the pixel, page scroll unchanged; arrows on the calendar from 22 September across the month's edge to 7 October emit one `glk-month`, Enter on a `min`-blocked day emits nothing, Enter on the 23rd emits `glk-change`; a 200 × 100 JPEG with EXIF orientation 6 comes out 100 × 200 with the left half on top; `max="50"` on the same file gives 25 × 50; a bogus `.heic` emits `glk-error`; `FormData` carries the calendar's value and reset restores it.

  Shared code: `src/dates.js` (ISO dates, `Intl` formatters, first weekday) becomes a shared chunk of the per-component build, `dist/components/shared/dates-<hash>.js`; the full bundles inline it.

---

## [1.15.2] – 2026-09-21

### Fixed

- **`<glk-card fill>` grew past its grid cell with content that cannot wrap.** `fill` makes the host a grid so the inner `.glass-card` stretches to the cell — which also makes the card a grid item, and a grid item's `min-width: auto` is its min-content width. A nowrap `<glk-list-item>` subtitle therefore widened the card past its cell instead of getting its ellipsis: in a `repeat(auto-fit, minmax(300px, 1fr))` grid at 1100 px the host measured 522 px and the card 888 px, 366 px over the cell and across the neighbour; without `fill` the ellipsis worked. The card and the host now carry `min-width: 0`, so both yield to the cell and the subtitle truncates — the host part matters in `1fr` tracks and flex rows, where the host itself refused to shrink. The card also gets `min-height: 0`: in a cell of fixed height a scrollable child inside the card now shrinks and scrolls instead of the card running 250 px past the cell. Measured in Chromium and WebKit: card 522 px in the `minmax` grid, in a `1fr 1fr` grid and in a flex row; equal heights across a row unchanged; a plain `<glk-card>` unchanged. Compatibility: content that can neither wrap nor shrink now overflows the card's edge instead of pushing the card out of its cell, which is the trade-off `min-width: 0` always makes; a `glk-card[fill]::part(card) { min-width: 0 }` workaround can go. A plain `<glk-card>` keeps `min-width: auto` like any block — set `min-width: 0` on it yourself when it holds nowrap content in a `1fr` track. (EhrenPfoten, Elements finding 4.)

---

## [1.15.1] – 2026-09-21

### Fixed

- **Rebuilt against GlassKit 1.15.1.** The elements bundle GlassKit's stylesheet, so two CSS fixes need a new build to reach them: `<glk-sheet>` is readable in dark mode (it had a light milk surface under white text), and a `<glk-sheet>` or `<glk-modal>` overlay now paints above a `<glk-tab-bar>` when both sit inside `.glass-bg` — `.glass-bg` no longer turns each of its children into a stacking context that trapped the overlay below the bar. No element changed; the peer dependency moves to `>=1.15.1`.

---

## [1.15.0] – 2026-09-21

Version numbers stay in step with GlassKit CSS at 1.15.0.

### Added

- **Four elements from EhrenPfoten: `<glk-segmented>`, `<glk-steps>`, `<glk-sheet>`, `<glk-empty>`.** Built there as `GlkElement` subclasses by the rules in SKILL.md and reviewed here class by class. They arrive as copies with these deviations, which the project mirrors: no German defaults — `label` on `<glk-segmented>` and `<glk-steps>` sets the `aria-label` and there is none without it; `aria-current` only on the current step, not `"false"` on the others; the done check is an SVG, not a text glyph; tones are `success` / `warning` / `error`; `full` and `label` changes no longer rebuild the buttons. `<glk-segmented>` is form-associated (`name`, `setFormValue`, reset restores the initial value), like every other element in the forms group.

  `<glk-sheet>` is the mobile sibling of `<glk-modal>` with the same API shape (`open`, `title`, `show()`, `close()`, `glk-close` only on a user close). It hides its overlay after `transitionend` (fallback 400 ms, immediate under reduced motion), so the blurred layer leaves the layout instead of idling at opacity 0 — `<glk-modal>` still keeps its overlay in the layout with `pointer-events: none`; giving it the same mechanic is a follow-up, not part of this release.

  Documented on the docs and showcase pages in both languages with live demos, in README and SKILL.md. Requires GlassKit 1.15.0 for the four CSS blocks; the peer dependency moves to `>=1.15.0`. All 29 existing elements, attributes and events are unchanged.

### Changed

- **The per-component files no longer inline the GlassKit stylesheet.** `dist/components/base.js` carried `componentsSheet` and `tokensCss` from `@jungherz-de/glasskit/glasskit-styles.js` compiled in — 61 KB, and a second copy of the sheet next to the one an import-map project already loads for its own elements (EhrenPfoten, finding 3). The per-component build now leaves `@jungherz-de/glasskit/glasskit-styles.js` as an external import: a bundler resolves it from `node_modules`, a build-free project adds one import-map entry, and either way the sheet exists once. `base.js` shrinks to about 8 KB. The full bundles keep inlining it — a `<script>` tag has nothing to resolve against.

  Documented alongside: never mix the bundle with `base.js`. The bundle carries its own copy of `GlkElement`, so a subclass built on `base.js` next to it is a different class and `instanceof` fails across the two — with the bundle, take `GlassKitElements.GlkElement` or the ESM bundle's export.

---

## [1.14.0] – 2026-09-20

Version numbers realign with GlassKit CSS at 1.14.0.

### Added

- **`GlkElement` and `GlkFormElement` are exported.** A project that wanted to build its own elements on the same base — lifecycle, adopted GlassKit stylesheet, theme sync, `emit()` — could not: the bundle exported the 29 component classes and nothing else. EhrenPfoten had to wrap its own elements in a different library, and every one of them that later flows back here would have to be rewritten instead of moved.

  The classes are now reachable three ways: `import { GlkElement, GlkFormElement } from '@jungherz-de/glasskit-elements'` from the bundle; `from '@jungherz-de/glasskit-elements/base.js'` for per-component setups; and `GlassKitElements.GlkElement` from the CDN `<script>` bundle.

- **`dist/components/base.js` is a stable entry, not a hashed chunk.** `base.js` used to land in `dist/components/shared/base-<hash>.js`, a name that changed with every build and could not be imported on purpose. It is now an entry of the per-component build; Rollup never duplicates an entry module, so `glk-button.js` and a project's subclass import the same file and `instanceof GlkElement` holds across both. The `./base.js` export in `package.json` points at it.

  Documented with a live `<demo-counter>` on the docs and showcase pages (both languages) and in SKILL.md, including the rules a subclass has to follow.

### Changed

- **Requires GlassKit 1.14.0.** It ships `.glass-skeleton`, `.glass-table` and `.glass-prose`. All three are document-level blocks — from a shadow root, `::slotted()` cannot reach a table's cells or a Markdown paragraph — so no element wraps them; put the class on the light-DOM element. The peer dependency moves to `>=1.14.0`.

---

## [1.13.0] – 2026-09-20

### Added

- **`<glk-badge interactive selected>` — the badge as a filter chip.** A badge was already being used as a chip in the wild — a status row where one entry is picked — but the element offered nothing for it. Projects marked the chosen chip with `variant="primary"` and bolted an `onclick` onto the host, which worked with a mouse and nowhere else: no focus ring, no keyboard, nothing announced.

  `interactive` renders the badge as a real `<button type="button">` instead of a `<span>`, so the keyboard, the focus ring and the click semantics come from the platform rather than from a re-implementation. `selected` marks the chip that is on and is mirrored to `aria-pressed`, so a screen reader announces the row as a group of toggles. Both are reflected as properties.

  ```html
  <div id="filter">
    <glk-badge interactive selected>Active</glk-badge>
    <glk-badge interactive>Applied</glk-badge>
  </div>
  <script>
    filter.addEventListener('glk-click', e => {
      for (const chip of filter.querySelectorAll('glk-badge')) chip.selected = chip === e.target;
    });
  </script>
  ```

  `glk-click` fires only while `interactive` is set — the same rule `<glk-list-item>` follows. Toggling `interactive` at runtime swaps the inner element; the slot moves across, so the slotted label never has to be re-assigned.

### Changed

- **Requires GlassKit 1.12.0.** The chip states are painted by `.glass-badge--interactive` and `.glass-badge--selected`, which arrived in GlassKit CSS 1.12.0 — a selected chip deepens the colour the badge already has, so `variant="success"` stays green when picked. The peer dependency moves to `>=1.12.0`; on an older stylesheet the button renders, but without hover, focus ring or selection tint.

---

## [1.12.0] – 2026-08-18

### Fixed

- **`<glk-select>` copied its options exactly once.** `render()` cloned the
  `<option>` children into the shadow tree on the next frame and nothing watched
  them afterwards — no observer, no `slotchange`, and `observedAttributes` cannot
  cover children. Replacing the list after that first frame left the rendered
  select on the first state for good. Measured: with light-DOM options `['c']`
  the shadow select still reported `['a', 'b']`.

  It fails quietly. Nothing errors, the element looks right, and
  `querySelectorAll('option')` on the host returns the correct values — the
  difference only exists inside the shadow root, which is why it typically
  surfaces as a failing end-to-end test rather than a bug report.

  A `MutationObserver` now keeps the copy in step. Adding, removing or replacing
  options is picked up, including a changed option label.

- **The selection no longer jumps to the first entry on every update.** Rebuilding
  starts with `innerHTML = ''`, which drops the selection. It is now restored: a
  selected value that is still in the new list stays selected, otherwise the
  `value` attribute decides, otherwise the browser picks the first option.

- **The empty string is a valid selection.** `render()` guarded the initial value
  with `if (value)`, so `value=""` was discarded and the field fell back to the
  first option. `""` is a real choice in plenty of forms ("detect automatically",
  "enter your own below"). Measured with the `""` option placed second: before,
  the field showed the first option; now it shows the `""` one.

  As a consequence, a `value` naming no existing option now leaves the current
  selection alone instead of clearing it — when the matching option arrives with
  a later update, it is selected then. This makes a controlled select self-heal
  when value and options arrive in separate renders.

- **`<glk-tab-item>` and `<glk-modal>` had the same defect** and were fixed with
  it. Both cloned from the light DOM once per `requestAnimationFrame`: a swapped
  `<svg>` never reached the tab item, and replaced `[slot="actions"]` buttons never
  reached the modal footer. The modal also forwarded clicks to the button object it
  had captured at clone time, so after a framework re-render the footer buttons
  drove nodes that were no longer in the document. The original is now looked up at
  click time.

- **A moved element stopped reacting.** `disconnectedCallback` calls
  `teardownEvents()`, but `setupEvents()` only ever ran on the first connect, and
  the element was dropped from the theme-sync registry for good. Moving a
  `<glk-*>` element in the DOM — routine for any framework — left it looking
  correct while its events were dead. Both now re-arm on every connect. Measured:
  after `otherParent.appendChild(el)`, `glk-change` fired 0 times before and 1
  time after, with no double-firing.

### Added

- `GlkElement.observesLightDom` / `projectLightDom()` — the hook the three
  components above share, so a component that copies light-DOM children into its
  shadow tree gets an observer without repeating the wiring.
- `element.refresh()` — public escape hatch that re-runs the copy immediately,
  for the cases an observer cannot see. Nobody needs to reach into
  `element.shadowRoot` any more.

### Compatibility

No tag, attribute or event changed. Three behaviour changes worth knowing:
`value=""` is now honoured, a `value` matching no option no longer clears the
selection, and a moved element keeps working instead of going quiet.

---

## [1.11.0] – 2026-08-17

### Fixed

- **`<glk-radio>` did not group: two radios with the same `name` could both be
  checked.** Every `<glk-radio>` keeps its `<input type="radio">` in its own shadow
  root, and native radio grouping works per tree — it does not reach across shadow
  boundaries. The `name` attribute was passed through and so *looked* like a
  grouping that did not exist. Measured before the fix with two
  `<glk-radio name="skr">`: right after clicking the second one, **both** inputs
  reported `checked === true`, and a `FormData` of the surrounding form carried
  **three** `skr` entries for three radios.

  The group is now kept by the component, following the HTML definition as closely
  as it can: same `name`, same containing tree, same form owner. Selecting one
  clears the others — by click, by arrow key, by the `checked` property and by the
  `checked` attribute — so `FormData` carries exactly one entry. Two `<glk-radio>`
  in two different `<form>`s stay two groups, a radio without `name` is not grouped,
  and when several carry `checked` in the markup the last one wins, as with native
  radios.

- **A radio group had no keyboard navigation.** Arrow keys did nothing and every
  radio was its own tab stop. The group is now a single tab stop with a roving
  `tabindex`; <kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd> move through it,
  wrap around, skip disabled entries and select as they go, firing `glk-change` and
  `change` exactly as a click does. <kbd>Tab</kbd> and modified arrow presses are
  left alone.

### Changed

- Requires **GlassKit CSS >= 1.11.0**, which brands the focus ring, the warm rim and
  the primary glow from `--gl-color-primary`, and aligns checkbox, radio and toggle
  on the *first* line of a multi-line label instead of the middle of the text block.
  Both reach into the shadow roots without any change here.
- The CDN snippets on the site and in the docs pinned `glasskit@1.6` — below the peer
  requirement since 1.10.0. Now `@1.11` everywhere.

### Why no `<glk-radio-group>`

It was the report's second proposal, and it is the only way to get `role="radiogroup"`
announced. It is not carried here: new components are out of scope for this round, and
a container holding the selection would be a second, competing source of truth next to
the `checked` attribute. Grouping and keyboard navigation are the parts that could be
fixed without one, and they are. For the screen-reader announcement, wrap the radios in
your own `<div role="radiogroup" aria-label="…">` — documented in SKILL.md.

### Compatibility

The grouping is a **behaviour change** for code that relied on two same-named radios
staying independent: they now clear each other. That was the defect, but it is worth
checking before upgrading. Tab order changes too — a group is one tab stop now, not
one per radio.

---

## [1.10.0] – 2026-08-17

### Fixed

- **Icons passed into an element were not styled by GlassKit.** The icon rules are
  descendant selectors (`.glass-btn svg`, `.glass-list__leading svg`, …), but a slotted
  icon stays in the light DOM and is no descendant of the shadow tree, so they never
  matched. Nothing errored — the component just rendered with an unusable icon.

  | | before | after |
  |---|---|---|
  | `<glk-button>` | 1210×1210 | 20×20 |
  | `<glk-tab-accessory>` | 54×54 | 22×22 |
  | `<glk-list-item slot="leading">` | 28×28 | 24×24 |
  | `<glk-list-item leading-lg>` | 28×28 | 32×32 |
  | `<glk-list-item slot="trailing">` | 0×0 | 18×18 |
  | `<glk-status slot="icon">` | 0×0 | 20×20 |
  | `<glk-pill>` | 32×32 | 20×20 |

  Fixed in GlassKit CSS 1.10.0, which gives every icon rule sitting above a slot a
  `::slotted()` twin. This release only raises the peer dependency and documents the
  behavior; no element changed.

  `<glk-tab-item>` was never affected — it clones the SVG into its shadow root, where it
  is a real descendant.

### Why this is not fixed inside the elements

The finding proposed adding `::slotted()` rules to the element stylesheets. That was not
the right place, and it would not have been complete:

1. **`::slotted()` matches only the assigned node, never inside it.** An icon wrapped in a
   container — `<span slot="leading"><svg …></span>` — cannot be styled from the shadow
   root at all. That is a limit of the platform. Wrapped icons still measure 0×0 after
   this release; pass the `<svg>` directly, as the docs show, or size it yourself.
2. **The rules belong to the stylesheet that owns them.** `.glass-btn--primary`,
   `--secondary` and `--tertiary` each carry their own icon rule, as do the four
   accessory variants. Restating them here would duplicate GlassKit's cascade in a second
   project and let the two drift apart. Written as twin selectors next to the originals,
   they cannot.

The proposed rule also omitted `stroke: currentColor`; combined with `fill: none` that
renders an icon invisible unless it carries its own presentation attributes.

### Changed

- Peer dependency raised to `@jungherz-de/glasskit >= 1.10.0`.
- **Documented how to pass icons** in README and SKILL.md, including the wrapped-icon
  limitation and the fact that a project's own rules keep precedence over `::slotted()`.

---

## [1.9.0] – 2026-08-17

Version numbers of GlassKit and GlassKit Elements are realigned with this release.

### Fixed

- **`--gl-*` overrides from the document had no effect inside any `<glk-*>` element.**
  Every element adopted the full GlassKit stylesheet, which contains
  `:root, [data-theme="dark"] { … }`. Inside the shadow root that selector matches the
  element's own `.glk-wrapper`, so all tokens were re-declared locally — and a matching
  rule always beats an inherited value. A project's brand file reached plain `.glass-*`
  markup but never the components, so projects came out half-branded.

  Measured before the fix, same page, same button:

  | | document | inside `.glk-wrapper` |
  |---|---|---|
  | `--gl-color-primary` | `#2e9e8f` (brand) | `#e8852d` |
  | `--gl-color-text` | `#12242f` (brand) | `#1a2a36` |
  | rendered | teal | orange |

  Elements now adopt `componentsSheet` — the component rules without the token
  declarations — so the document's values are inherited normally. Both the CSS class and
  the web component render the brand color.

  `!important` never helped here, and neither did `theme-override.css`: both operate at
  document level, while the problem was a competing declaration inside the shadow root.

### Added

- **Token defaults are placed on the document**, once, wrapped in
  `@layer glasskit-defaults`. Since the tokens no longer live in the shadow roots, this
  keeps the advertised standalone case working — a page that loads only the elements
  bundle and no `glasskit.css` still renders styled components. The cascade layer means
  an ordinary brand stylesheet wins regardless of load order, and so does a linked
  `glasskit.css`, at identical values.

  The sheet is *appended* to `document.adoptedStyleSheets`, never assigned, and a global
  guard prevents a second injection when more than one copy of the bundle is loaded
  (verified: full bundle plus a per-component entry still yields exactly one sheet).

- **Branding is now documented** in README and SKILL.md. It was not mentioned in the
  README at all, and SKILL.md claimed the opposite of the actual behavior.

### Changed

- Peer dependency raised to `@jungherz-de/glasskit >= 1.9.0`, the release that exports
  the split stylesheet this depends on.

### Upgrading

Projects **without** `--gl-*` overrides see no change — verified against Voice-Office-Hub
across all 117 tokens in both themes: zero differences.

Projects **with** overrides will see their components change to the branded values. That
is the fix working, but it is visible. Anything your brand file sets that differs from
GlassKit's default will now also apply inside components. Tokens that only feed
`.glass-bg` (`--gl-color-bg-*`, `--gl-bg-aurora-*`) were already applied at document
level and do not change.

---

## [1.8.0] – 2026-08-16

### Added

- **`<glk-card fill>` stretches the card to its grid or flex cell.** A card in a
  `repeat(auto-fit, minmax(…, 1fr))` grid left the visible `.glass-card` at its natural
  height even though the host stretched correctly, so tiles ended up ragged and footer
  buttons sat at different heights. Measured with four tiles: hosts all 248 px, cards
  184/200/248/184, footers 83/99/147/83 px from the top of their tile. With `fill`, all
  four cards are 248 px and all footers sit at 147 px.

  ```html
  <glk-card fill>…</glk-card>
  ```

  The host becomes a grid when `fill` is set, and the card becomes a flex column so a
  footer can be pushed down with `margin-top: auto`. Making the *host* a grid is the
  point: it is stretched by the outer layout but keeps `height: auto`, so the host alone
  is not enough — a child needs either a grid stretch or a definite height to resolve
  against.

- **`part` on the structural elements of `glk-card`, `glk-list` and `glk-modal`**, so
  their internals can be styled from outside the shadow root:

  | Element | Parts |
  |---|---|
  | `<glk-card>` | `card` |
  | `<glk-list>` | `header`, `list` |
  | `<glk-modal>` | `overlay`, `modal`, `header`, `body`, `footer` |

  ```css
  glk-card::part(card) { border-radius: 8px; }
  ```

  `::part(card) { height: 100% }` also solves the stretch problem on its own — it is the
  general escape hatch, `fill` is the ergonomic shortcut for the common case. `fill` is
  deliberately **not** offered on `glk-modal`: an overlay is not a grid item, so it has
  no such problem.

- **`GlkElement.hostStyles`** — an optional static returning a `CSSStyleSheet`, adopted
  after the shared sheets. It keeps per-component selectors like `:host([fill])` out of
  the shared stylesheet, so an attribute only means something where it is documented.

### Changed

- Peer dependency raised to `@jungherz-de/glasskit >= 1.7.1`, which declares
  `color-scheme`. Because that rule is keyed on `[data-theme]`, it applies to the
  `.glk-wrapper` inside every shadow root — so `<glk-input type="date">` and friends now
  get browser widgets in the right scheme.

---

## [1.7.0] – 2026-08-16

### Fixed

- **`/components/*` imports resolved to nothing.** The export map advertised
  `"./components/*": "./dist/components/*.js"`, but Rollup only ever produced the three
  full bundles — `dist/components/` did not exist. The subpath was also malformed: `*`
  captures the whole remainder including the extension, so the documented specifier
  `…/components/glk-button.js` expanded to `dist/components/glk-button.js.js`. Every
  per-component import in README.md and SKILL.md therefore failed with a resolution
  error.

  Both halves are fixed rather than removed, because the smaller import is worth having:

  - Rollup now emits one ES module per element to `dist/components/glk-{name}.js`
    (29 entries, discovered from `src/components/{category}/`), with `base.js` and the
    GlassKit stylesheet split into a single shared chunk under
    `dist/components/shared/` instead of being copied into each file.
  - The export map entry is now `"./components/*.js": "./dist/components/*.js"`, which
    matches the documented specifier. `"./package.json"` was added alongside it.

  Importing a single element pulls ~50 KB (shared chunk + component) instead of the
  112 KB full ESM bundle.

### Changed

- **Peer dependency raised to `@jungherz-de/glasskit >= 1.7.0`.** The elements bundle
  the GlassKit stylesheet into their shadow roots, so they carry the 1.7.0 WCAG AA
  contrast fixes for badges, the primary button, and filled state surfaces.

  > **Release order matters:** `dist/` embeds whatever GlassKit version is installed at
  > build time. Publish `@jungherz-de/glasskit@1.7.0` first, then `npm install` here and
  > rebuild before tagging.

- **npm publishing switched to Trusted Publishing (OIDC).** `release.yml` requests
  `id-token: write` and publishes without `NODE_AUTH_TOKEN`; provenance is generated
  automatically. Requires a trusted publisher registered on npm for
  `JUNGHERZ/glasskit-elements` with workflow `release.yml`, so the filename must stay.
- **Release workflow** now fails when the committed `dist/` differs from a fresh build,
  and the checkout/setup-node/release actions were bumped to the majors already used by
  the GlassKit repo. `prepublishOnly` runs `npm run build`.
- **`prebuild` clears `dist/components/`** before each build. The shared chunk carries a
  content hash in its filename, so a rebuild against a new GlassKit version writes a new
  file instead of replacing the old one. Without the clean step the stale chunk would be
  committed and published forever.

---

## [1.6.2] – 2026-07-19

Site / docs / README only — no component or API changes.

### Fixed

- **Stale component counts aligned to 29** across all pages:
  - Docs hero (EN + DE) still said "all 24 web components" — the only place left from the 24-component era.
  - Meta / Open Graph / Twitter descriptions on the landing pages (EN + DE) and docs (EN + DE) still said 27.
  - SKILL.md project-structure table still said "registers all 27 elements".
- **German landing page wording**:
  - Hero headline gradient said "for GlassKit CSS" — now "für GlassKit CSS", matching the page's own `<title>` and meta tags.
  - Hero badge said "29 Components" — now "29 Komponenten", matching the German docs badge and feature card.

---

## [1.6.1] – 2026-07-19

Site / docs / README only — no component or API changes.

### Added

- **GlassKit family cross-linking** — landing pages, docs, and README now interlink the three-layer family (GlassKit CSS → GlassKit Elements → GlassKit Web), mirroring the family section on the [GlassKit Web](https://glasskit-web.jungherz.com) site:
  - **Landing pages (EN + DE)** — new "The GlassKit family" / "Die GlassKit-Familie" section ("Three layers, one design language") with three cards; the own card is marked "you are here" / "du bist hier". Footer gained links to [GlassKit](https://glasskit.jungherz.com) and [GlassKit Web](https://glasskit-web.jungherz.com).
  - **Docs (EN + DE)** — new closing section "Building a complete website?" / "Eine komplette Website bauen?" pointing to GlassKit Web as the intended path for full marketing websites; sidebar footer links to both sister projects.
  - **README** — GlassKit Web added to the header link row and a family / layering paragraph added to the intro.

### Changed

- **README header link** for GlassKit CSS now points to the landing page (glasskit.jungherz.com) instead of the GitHub repo, consistent with the new GlassKit Web link.

---

## [1.6.0] – 2026-04-28

### Added

- **Two new components — `glk-tab-dock`, `glk-tab-accessory`** — tracking GlassKit CSS v1.6.0 floating Tab-Bar variant (iOS 26 Liquid Glass):
  - **`<glk-tab-dock>`** — wrapper that holds a floating tab bar plus an optional accessory capsule, with `accessory-left` modifier (maps to `.glass-tab-bar-dock` + `.glass-tab-bar-dock--accessory-left`).
  - **`<glk-tab-accessory>`** — standalone 56×56 px glass capsule (search, compose…) sitting next to the bar. Supports `variant="accent" / "success" / "error"` for filled colored capsules with white icons (maps to `.glass-tab-bar__accessory` + variants), plus `label` (aria-label) and `disabled`. Emits `glk-click`.
- **`<glk-tab-bar>` — `floating` attribute** — pill-shaped Liquid Glass variant (maps to `.glass-tab-bar--floating`). Active item gets a soft radial Spotlight halo instead of the underline dot. Use inside `<glk-tab-dock>`.
- **Component count** bumped from **27 → 29** across README, SKILL.md, landing pages, showcase, and docs.

### Changed

- **Peer dependency** `@jungherz-de/glasskit` raised from `>=1.5.0` to `>=1.6.0`. The new floating Tab-Bar variant + Accessory ship their CSS in 1.6.0 only.
- **CDN version pin** updated from `@1.5` to `@1.6` across all HTML pages.
- **Showcase** (EN + DE) — bottom navigation switched from the standard tab bar to the new floating variant with an accent accessory capsule, matching the sister GlassKit CSS showcase.

---

## [1.5.0] – 2026-04-12

### Version alignment

Starting with this release, GlassKit Elements version numbers are aligned with GlassKit CSS. The jump from 0.9.0 to 1.5.0 reflects this alignment — both projects now share the same version number. Future releases will maintain this parity.

### Added

- **`<glk-list>` — `header` attribute** — renders an uppercase section header label above the list (maps to `.glass-list__section-header`)
- **`<glk-list-item>` — 4 new attributes** tracking GlassKit CSS v1.5.0:
  - **`leading-lg`** — large 40×40 icon slot with rounded corners for app icons (maps to `.glass-list__leading--lg`)
  - **`wrap`** — multi-line subtitle (up to 3 lines with ellipsis, maps to `.glass-list__subtitle--wrap`)
  - **`detail`** — muted trailing value text for metadata like file sizes or version numbers (maps to `.glass-list__value`)
  - **`variant`** — semantic color: `"danger"` (red destructive) or `"accent"` (primary color), consistent with `<glk-badge>`, `<glk-button>`, `<glk-toast>` (maps to `.glass-list__item--danger` / `--accent`)

### Changed

- **Peer dependency** `@jungherz-de/glasskit` raised from `>=1.4.0` to `>=1.5.0`. The new List sub-features ship their CSS in 1.5.0.
- **CDN version pin** updated from `@1.4` to `@1.5` across all HTML pages.

### Fixed

- **Range slider** — thumb centering fix on Chrome / Safari inherited from GlassKit CSS v1.5.0 (pure CSS, no JS change).

---

## [0.9.0] – 2026-04-11

### Added

- **Three new components — `glk-popover`, `glk-list`, `glk-list-item`** — tracking GlassKit CSS v1.4.0:
  - **`<glk-popover>`** — anchored dropdown / menu container with fade + scale animation, `placement` attribute (`top` / `bottom` / `start` / `end`), `.show()` / `.close()` / `.toggle()` methods, automatic outside-click and <kbd>Escape</kbd>-key dismiss. Uses a `slot="trigger"` pattern; toggling is handled internally. Method is deliberately named `.toggle()` instead of `.togglePopover()` to avoid collision with the native `HTMLElement.togglePopover()` API.
  - **`<glk-list>`** — iOS-style grouped settings container with `flush` and `bare` modifiers.
  - **`<glk-list-item>`** — list row with `title`, `subtitle`, `interactive`, `center` attributes and `leading` / `trailing` slots for icons and values. Emits `glk-click` when `interactive`.
- **`SKILL.md` AI reference** — tag-based companion to the class-based SKILL.md in `@jungherz-de/glasskit`. Structured frontmatter + sections for setup, element catalog (27 elements), composition patterns, rules & common mistakes, quick reference.
- **Component count** bumped from **24 → 27** across README, landing pages, showcase, and docs.

### Changed

- **Peer dependency** `@jungherz-de/glasskit` raised from `>=1.3.0` to `>=1.4.0`. The new List and Popover components ship their CSS in 1.4.0 only.
- **CDN version pin** updated from `@1.3` to `@1.4` in `showcase.html`, `docs.html`, and their German counterparts.

### Design Decisions

- **Pure Shadow DOM + sentinel-sibling trick for `<glk-list-item>`** — the GlassKit-CSS auto-divider rule relies on `:not(:last-child)::after`, which cannot cross Shadow DOM boundaries. Rather than cloning children into a parent shadow (which would break lit-html, HybridsJS, React, Vue, and Svelte template bindings), each list-item renders its own `<li class="glass-list__item">` inside its own shadow root with a hidden sibling so `:last-child` never matches internally. `<glk-list>` then marks the actual last child in the light DOM with a `data-last` attribute, and the item's shadow adopts a one-line override sheet `:host([data-last]) .glass-list__item::after { content: none; }` to hide the divider on the real last row. Zero CSS duplication, zero DOM cloning, framework-safe.
- **Why not data-carrier pattern** — `<glk-select>` reads `<option>` children and clones them into its shadow. That works for static child data, but with reactive frameworks like lit-html or HybridsJS, the original templates re-render independently of our clones, losing bindings and event listeners. For list-items we kept slot projection pure.

---

## [0.8.3] – 2026-03-27

### Changed

- **package.json metadata**: Added `homepage`, `repository`, and `bugs` fields so npm registry displays the correct website and GitHub links

---

## [0.8.2] – 2026-03-22

### Fixed

- **CDN/npm references**: All documentation, landing pages, and README now correctly reference `@jungherz-de/glasskit-elements` scope

---

## [0.8.1] – 2026-03-22

### Fixed

- **glk-select**: Options not rendering — deferred option copying to next frame (`requestAnimationFrame`) to ensure light DOM children are parsed
- **glk-modal**: Footer buttons not visible — deferred footer population to next frame for same timing reason
- **glk-tab-item**: Badge positioned incorrectly — moved badge element inside `.glass-tab-bar__icon` container (which has `position: relative`)
- **glk-tab-item**: Icons not styled correctly — SVGs are now cloned from light DOM into shadow DOM so GlassKit CSS rules apply; inline attributes (`stroke`, `width`, `fill`) stripped during clone

### Added

- **glk-tab-bar `static` attribute**: Sets `position: relative` instead of `fixed` for embedding in documentation previews
- **Showcase navbar**: Added `glk-nav` with pill buttons (back, theme toggle) and `glk-tab-bar` at bottom
- **Docs live previews**: Added interactive previews for `glk-nav`, `glk-pill`, `glk-tab-bar`, `glk-modal`, and `glk-toast`
- **npm scope**: Package published as `@jungherz-de/glasskit-elements`
- **GitHub Pages**: Switched from import maps to built IIFE bundle (`dist/glasskit-elements.min.js`)
- **Phone frame**: Matched GlassKit original styling with multi-layer bezel box-shadow
- **SEO meta tags**: Open Graph, Twitter Cards, hreflang, canonical on all 6 pages
- **German translations**: `de/index.html`, `de/docs.html`, `de/showcase.html` with language switcher
- **Language switcher**: `🇩🇪 DE` / `🇬🇧 EN` pills in header (index) and fixed button (docs)
- **README.md, CHANGELOG.md, LICENSE**: Project documentation

### Changed

- **GitHub links**: Point to `JUNGHERZ/GlassKit-Elements` instead of `JUNGHERZ/GlassKit`
- **dist/ tracked in git**: Required for GitHub Pages deployment

---

## [0.8.0] – 2026-03-21

### Added 🎉

- **Initial public release** of GlassKit Elements
- **24 Web Components** wrapping the full GlassKit CSS component library
- **Base classes** (`GlkElement`, `GlkFormElement`) with Shadow DOM + `adoptedStyleSheets`
- **Shadow DOM architecture** using GlassKit's exported `glassSheet` constructable stylesheet
- **Theme sync** via global `MutationObserver` on `data-theme` attribute
- **Form participation** for all form components via `ElementInternals` (`formAssociated`)
- **Components:**
  - Navigation: `glk-nav`, `glk-pill`, `glk-tab-bar`, `glk-tab-item`
  - Content: `glk-card`, `glk-badge`, `glk-avatar`, `glk-title`, `glk-divider`, `glk-status`
  - Buttons: `glk-button` (primary, secondary, tertiary; sm, md, lg, auto)
  - Forms: `glk-input`, `glk-textarea`, `glk-select`, `glk-search`, `glk-toggle`, `glk-checkbox`, `glk-radio`, `glk-range`
  - Feedback: `glk-progress`, `glk-modal`, `glk-toast`
  - Containers: `glk-accordion`, `glk-accordion-item`
- **Three build formats:** IIFE (CDN), ESM (bundlers), ESM per-component (tree-shaking)
- **Landing page** (`index.html`) with phone mockup and before/after comparison
- **Documentation** (`docs.html`) with live previews, attribute tables, and scroll spy
- **Showcase** (`showcase.html`) with all components in a mobile frame
- **German translations** for all pages (`de/`)
- **SEO meta tags** (Open Graph, Twitter Cards, hreflang, canonical)
- **Language switcher** matching GlassKit's design (🇩🇪 DE / 🇬🇧 EN)

### Design Decisions

- **Shadow DOM + `adoptedStyleSheets`** over Light DOM — proper encapsulation while sharing the GlassKit `CSSStyleSheet` object across all instances
- **`display: contents`** on the theme wrapper div — layout-transparent node for `data-theme` CSS selectors without affecting component layout
- **Two base classes** — `GlkElement` for general components, `GlkFormElement` (with `formAssociated = true`) for form elements only
- **Peer dependency** on `@jungherz-de/glasskit` — CSS is not bundled, users load it separately

---

[Unreleased]: https://github.com/JUNGHERZ/GlassKit-Elements/compare/v1.33.1...HEAD
[1.52.1]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.52.1
[1.52.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.52.0
[1.51.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.51.0
[1.50.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.50.0
[1.49.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.49.0
[1.48.1]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.48.1
[1.48.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.48.0
[1.47.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.47.0
[1.46.1]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.46.1
[1.46.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.46.0
[1.45.2]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.45.2
[1.45.1]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.45.1
[1.45.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.45.0
[1.44.5]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.44.5
[1.44.4]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.44.4
[1.44.3]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.44.3
[1.44.2]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.44.2
[1.44.1]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.44.1
[1.44.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.44.0
[1.43.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.43.0
[1.42.1]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.42.1
[1.42.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.42.0
[1.41.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.41.0
[1.40.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.40.0
[1.39.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.39.0
[1.38.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.38.0
[1.37.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.37.0
[1.36.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.36.0
[1.35.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.35.0
[1.34.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.34.0
[1.33.2]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.33.2
[1.33.1]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.33.1
[1.33.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.33.0
[1.32.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.32.0
[1.31.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.31.0
[1.30.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.30.0
[1.29.1]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.29.1
[1.29.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.29.0
[1.28.1]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.28.1
[1.28.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.28.0
[1.27.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.27.0
[1.26.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.26.0
[1.25.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.25.0
[1.24.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.24.0
[1.23.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.23.0
[1.22.3]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.22.3
[1.22.2]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.22.2
[1.22.1]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.22.1
[1.22.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.22.0
[1.21.2]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.21.2
[1.21.1]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.21.1
[1.21.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.21.0
[1.20.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.20.0
[1.19.2]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.19.2
[1.19.1]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.19.1
[1.19.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.19.0
[1.18.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.18.0
[1.17.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.17.0
[1.16.1]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.16.1
[1.16.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.16.0
[1.15.2]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.15.2
[1.15.1]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.15.1
[1.15.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.15.0
[1.14.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.14.0
[1.13.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.13.0
[1.12.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.12.0
[1.11.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.11.0
[1.10.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.10.0
[1.9.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.9.0
[1.8.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.8.0
[1.7.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.7.0
[1.6.2]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.6.2
[1.6.1]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.6.1
[1.6.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.6.0
[1.5.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v1.5.0
[0.9.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v0.9.0
[0.8.3]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v0.8.3
[0.8.2]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v0.8.2
[0.8.1]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v0.8.1
[0.8.0]: https://github.com/JUNGHERZ/GlassKit-Elements/releases/tag/v0.8.0

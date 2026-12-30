# Working on GlassKit Elements

## The rule: the glass has to show

GlassKit is called GlassKit because it is glass. What lies under a tab bar, a menu, a popover, a toast, a tooltip, a modeless sheet or a dragged row shines through it, blurred and in its own colours, and so does the page under a card, a list, an accordion or a field.

- **Text on it reads because the glass dims what lies under it** (GlassKit's `--gl-float-dim`), never because something covers it up. An element puts no opaque or nearly opaque ground under or into a surface that floats, neither in its own styles nor by setting one of GlassKit's tokens, however good the contrast figures look with it.
- **What rests on the page dims it the same way in the dark theme** (GlassKit's `--gl-pane-dim`, since 1.48.0). An element lays no dark ground under a card, a list or a field, and leaves these tokens to GlassKit and to the page.
- **A pane stands out from what it lies on.** With 1.48.0 every text read and the colours came through, and of a card little more than an outline was left. Since 1.48.1 a pane is lighter than the page wherever its text has room for that, and the light along its edge (`--gl-pane-edge`, a layer of its `box-shadow`) shows it where there is none. An element that sets a `box-shadow` on such a pane keeps that layer.
- **A row that is lit on that glass takes `--gl-float-hover`, a tint on it lies on `--gl-float-well`.** A lighter surface such as `--gl-surface-2`, right on a card, takes the text to 3.9:1 there.
- **The glass has to see the page.** Panels open in the top layer. An element fades or filters the panel itself, never a wrapper around it: an opacity below 1, a filter or a mask on an ancestor cuts the glass off.
- **All three are measured.** `npm run check:glass` works out from the bundle the contrast on the glass, how much of the page's colour comes through and how far a pane at rest stands out from what it lies on, and fails when one slips. It runs before every deploy and release. Do not lower its limits to get a change through. The same script lies in GlassKit; keep the two alike.
- **Figures are not enough, look at it.** Before a release that changes how existing surfaces look, compare before and after over a real, colourful page, in both themes, and on an iPhone or in its simulator.

The look itself lives in [GlassKit](https://github.com/JUNGHERZ/GlassKit): a surface or a token that is missing is added there first.

## Before a commit

```bash
npm run build && npm run check:versions && npm run check:package && npm run check:glass
```

A change to the swiped rows, the lists, the menus or `src/overlay.js` also runs the tests in Chromium, WebKit and Firefox, half a minute. The browsers come with `npx playwright install`, once.

```bash
npm test
```

## Where things are

- `src/` is the source. `dist/` is built from it and committed; the release fails when the two differ.
- `test/` holds the tests in the browser, two pages and their specs: `swipe` for the swiped rows, `views` for views that move, menus at a point and what a finger feels. They are not in the package and not on the website.
- `site/` holds what the website needs, and is not in the package: styles, scripts, photos, and the example apps in `site/demo/`, which run in the devices of the start page. `site.css`, `site.js`, `search.js`, `glass.js`, `docs.css`, `docs.js` and `showcase.css` lie in GlassKit as well; keep the two alike. The samples of `elements.html` are in `site/samples.js`: a new element gets one there.
- Every change of behaviour goes into `README.md`, `SKILL.md` (the reference for AI assistants), `docs.html` and `CHANGELOG.md`; a new element also into `showcase.html`. The German pages in `de/` follow the English ones.
- Markdown has no fixed line width.
- A release is a tag, `vX.Y.Z`, pushed with its commit; the workflow publishes to npm. GlassKit is released first, with the same minor version, and its package has to be on npm before the elements are built against it.

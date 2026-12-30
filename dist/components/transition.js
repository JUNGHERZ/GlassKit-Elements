// Views that change with motion (since 1.52.0, #135): from a list into a
// detail and back, from one area of an app to the next, a sidebar that folds,
// a pane that comes and goes. The browser's View Transitions do the work and
// GlassKit's section 35i has the look. This module knows what goes wrong with
// the plain call once there is glass on the page and a finger on the screen.
// It defines no element, imports nothing and does not care what renders the
// page:
//
//   import { transition } from '@jungherz-de/glasskit-elements/transition.js';
//
//   // Another area of the app: its content rises a little, the bar stands still.
//   transition('rise', () => showTab(tab), { area });
//   // From a list into a detail: the tapped row grows into the view …
//   transition('open', () => showDetail(id), { area, card: row, then: () => area });
//   // … and folds back into the same row.
//   transition('close', () => showList(), { area, card: area, then: () => rowOf(id) });
//   // The sidebar folds to its icons, a pane comes or goes: what stays moves up.
//   transition('resize', () => { bar.rail = 'labels'; }, { parts: [bar, main, aside] });
//   // Another theme: the whole page blends over.
//   transition('fade', () => { document.documentElement.dataset.theme = 'light'; });
//
// kind     rise: another area. forward and back: into something and out
//          again, sideways. open and close: a card grows and folds. resize:
//          the parts of a layout change their place and size, come or go.
//          fade: other colours, for the page as a whole.
// update   changes the page and sets its scroll position. It may return a
//          promise. All of the change belongs in here: what is new already
//          when it is called, the picture of the old view shows as well.
// area     what changes: an element, an array of them, a list and what is read
//          beside it, or a function that finds them, asked again once the page
//          is new. The same place in the array is the same area. Everything
//          outside stands still and takes clicks. Without it: what has the
//          class glass-view.
// card     for open and close: what grows or folds, before the change
// then     the same after it: a function, called once the page is new
// parts    for resize: what the layout is made of, an array or a function that
//          returns one. The same place in it is the same part before and
//          after; one that is not there, or hidden, comes or goes.
//
// Glass sees only what is in the picture with it, so what moves takes the
// ground of the page along: .glass-bg around it, and whatever carries the
// class glass-ground, a photo in a layer of its own behind the page.
//
// What is the same thing in both views, an avatar or a heading, carries the
// same data-glk-part inside the card and travels along. The title of a
// <glk-list-item> does so by itself, to data-glk-part="title".
//
// transition() resolves once all is still, and rejects with what update()
// throws. Where nothing should move it only calls update(): without View
// Transitions, with reduced motion, in a tab nobody sees, and while another
// one still runs, for whoever is faster than the motion gets the new view at
// once. So nothing the page does may wait for a motion.

const DOUBLE = ['open', 'forward'];       // a second tap there is nearly always a double click
const SIGHT = 40;                         // px a row has to be in the window to take part
const NOTHING = 250;                      // ms until an announced change that never came is forgotten
const HELD = 400;                         // ms a motion is held at most: held for good, it would block the page
const LAYERS = /,\s*(?=url\(|(?:-webkit-)?(?:image-set|cross-fade)\(|(?:repeating-)?(?:linear|radial|conic)-gradient\(|none)/;      // between the images of a background

// One for every copy of the library on the page: two motions at a time
// would take each other's names away.
const STORE = '__glkTransition';
const store = globalThis[STORE] ??= { turn: null, running: null, changed: null, undo: [], named: new Set(), listens: false };

const frames = () => new Promise(done => { requestAnimationFrame(() => requestAnimationFrame(done)); });
const now = value => (typeof value === 'function' ? value() : value) ?? null;

/** A name in a shadow root does not take part, so nothing in there does. */
const onPage = el => Boolean(el?.isConnected) && el.getRootNode() === document && el.getBoundingClientRect().height > 0;
/** What is out of sight would fly across the page. */
const inSight = el => {
  if (!onPage(el)) return false;
  const box = el.getBoundingClientRect();
  return box.bottom > SIGHT && box.top < innerHeight - SIGHT;
};

/** Sets styles or attributes for the time of the motion, and notes how to take them back. */
const wear = (el, styles, attributes = {}) => {
  const were = Object.keys(styles).map(name => [name, el.style.getPropertyValue(name)]);
  for (const [name, value] of Object.entries(styles)) el.style.setProperty(name, value);
  for (const [name, value] of Object.entries(attributes)) el.setAttribute(name, value);
  store.undo.push(() => {
    for (const [name, value] of were) if (value) el.style.setProperty(name, value); else el.style.removeProperty(name);
    if (!el.getAttribute('style')) el.removeAttribute('style');
    for (const name of Object.keys(attributes)) el.removeAttribute(name);
  });
};

const name = (el, value, styles = {}) => {
  store.named.add(el);
  wear(el, { 'view-transition-name': value, ...styles });
};

const undress = () => {
  for (const undo of store.undo.splice(0).reverse()) undo();
  store.named.clear();
};

/** How much of what is under a colour it covers, 0 to 1. */
const alphaOf = color => {
  if (color === 'transparent') return 0;
  const alpha = color.includes('/') ? color.split('/')[1] : color.startsWith('rgba(') ? color.split(',')[3] : '1';
  return parseFloat(alpha);
};

const paints = el => {
  const look = getComputedStyle(el);
  return look.backgroundImage !== 'none' || alphaOf(look.backgroundColor) > 0 || ![undefined, '', 'none'].includes(look.backdropFilter);
};

/**
 * What an element and its ::before and ::after draw as a ground: layers of a
 * background over a box, the topmost first. A gradient can be drawn from any
 * corner of it. A photo cannot, "cover" would make another detail of it: only
 * from the first, and where it fills the box; else the ground is unknown,
 * null. What has faded out is left out.
 */
function layersOf(el, box) {
  const layers = [], at = el.getBoundingClientRect();
  for (const pseudo of ['::after', '::before', '']) {
    const look = getComputedStyle(el, pseudo || null);
    if (look.backgroundImage === 'none' || look.display === 'none' || look.visibility === 'hidden' || Number(look.opacity) < 0.5 || (pseudo && look.content === 'none')) continue;
    const [left, top, w, h] = pseudo ? [look.left, look.top, look.width, look.height].map(parseFloat) : [0, 0, at.width, at.height];
    const [x, y] = [at.left + left - box.left, at.top + top - box.top];
    const fills = Math.abs(x) + Math.abs(y) + Math.abs(w - box.width) + Math.abs(h - box.height) < 2;
    const [sizes, places, repeats] = [look.backgroundSize, look.backgroundPosition, look.backgroundRepeat].map(list => list.split(/,\s*/));
    for (const [i, image] of look.backgroundImage.split(LAYERS).entries()) {
      const size = sizes[i % sizes.length];
      if (image === 'none') continue;
      if (!image.includes('url(') && size.startsWith('auto')) layers.push((dx, dy) => `${image} ${x + dx}px ${y + dy}px / ${w}px ${h}px no-repeat`);
      else if (fills) layers.push((dx, dy) => (dx || dy ? null : `${image} ${places[i % places.length]} / ${size} ${repeats[i % repeats.length]}`));
      else return null;
    }
  }
  return layers;
}

/**
 * What lies under an element: { paint(x, y), box }, the ground of the page as
 * a background, drawn that far from the corner of its box. The page's ground
 * is .glass-bg around the element, and whatever carries the class
 * glass-ground: a photo in a layer of its own behind the page. Null where
 * something else lies between the two.
 */
function groundUnder(el) {
  const page = el.parentElement?.closest('.glass-bg, .glass-ground');
  for (let up = el.parentElement; up && up !== page && up !== document.body && up !== document.documentElement; up = up.parentElement) if (paints(up)) return null;
  const marked = [...document.querySelectorAll('.glass-ground')].filter(one => one !== page && !one.contains(el) && !el.contains(one) && (!page || page.contains(one)) && onPage(one));
  const drawn = [...(page ? [page] : []), ...marked];
  if (!drawn.length) return null;
  const still = getComputedStyle(drawn[0]).backgroundAttachment.includes('fixed');
  const box = still ? new DOMRect(0, 0, innerWidth, innerHeight) : drawn[0].getBoundingClientRect();
  const each = drawn.map(one => layersOf(one, box)).reverse(), layers = each.flat();
  if (each.includes(null) || !layers.length) return null;
  return { box, paint(x, y) { const all = layers.map(layer => layer(x, y)); return all.includes(null) ? null : all.join(', '); } };
}

/**
 * Puts the page's ground into the picture of an element, where it lies on the
 * page: glass sees only what is in the picture with it. An element that is
 * glass itself, or a tint, looks at what is behind it, and behind it is
 * nothing there: it gets its ground as it shows through. Returns whether the
 * picture covers what is under it.
 */
function wearGround(el) {
  const look = getComputedStyle(el);
  const glass = look.backdropFilter && look.backdropFilter !== 'none' ? look.backdropFilter : '';
  const tint = !glass && look.backgroundImage === 'none' && alphaOf(look.backgroundColor) > 0 && alphaOf(look.backgroundColor) < 1;
  if (!glass && !tint && paints(el)) return true;
  const ground = groundUnder(el);
  if (!ground) return false;
  const at = el.getBoundingClientRect(), { paint, box } = ground;
  // Soft colours can be painted right on it, a photo only where it is as large.
  const same = Math.abs(box.width - at.width) < 1 && Math.abs(box.height - at.height) < 1 && Math.abs(box.left - at.left) < 1 && Math.abs(box.top - at.top) < 1;
  const here = !glass && !tint && (same ? paint(0, 0) : paint(box.left - at.left, box.top - at.top));
  if (here) {
    wear(el, { '--gl-view-ground-paint': here }, { 'data-glass-view-ground': 'on' });
    return true;
  }
  wear(el, {
    ...(look.position === 'static' && { position: 'relative' }),
    ...(glass && { '-webkit-backdrop-filter': 'none', 'backdrop-filter': 'none' }),
    '--gl-view-ground-paint': paint(0, 0),
    '--gl-view-ground-place': `${box.top - at.top - el.clientTop + el.scrollTop}px auto auto ${box.left - at.left - el.clientLeft + el.scrollLeft}px`,
    '--gl-view-ground-width': `${box.width}px`,
    '--gl-view-ground-height': `${box.height}px`,
    '--gl-view-ground-clip': `inset(${at.top - box.top}px ${box.right - at.right}px ${box.bottom - at.bottom}px ${at.left - box.left}px round ${look.borderRadius})`,
    '--gl-view-ground-glass': glass || 'none',
  }, { 'data-glass-view-ground': glass || tint ? 'glass' : 'under' });
  return true;
}

const grounded = yes => document.documentElement.toggleAttribute('data-glass-view-grounded', yes);

/** How large the title of a card is written, in px; it may lie in the shadow root of a <glk-list-item>. */
const titleSize = card => {
  const title = card?.querySelector('[data-glk-part="title"]') ?? card?.shadowRoot?.querySelector('[part~="title"]');
  return title ? parseFloat(getComputedStyle(title).fontSize) : 0;
};

/**
 * Names the areas and what grows in them, as they are on the page now: once
 * for the old view, once for the new one. Returns the size of the title. Its
 * two pictures are the same words in two sizes, in boxes as wide as the row
 * and the page: they grow by their letters, not by their boxes.
 */
function markArea(area, card, before) {
  undress();
  const areas = [area].flat().map((el, i) => [el, i]).filter(([el]) => onPage(el));
  if (areas.length) grounded(areas.map(([el]) => wearGround(el)).every(Boolean));
  // The first by its name, the others by a class: a name is for one alone.
  for (const [el, i] of areas) if (el !== card) name(el, i ? `glass-view-area-${i + 1}` : 'glass-view', { 'view-transition-class': 'glass-view' });
  if (!inSight(card)) return 0;
  name(card, 'glass-view-card');
  const seen = new Set();
  for (const part of card.querySelectorAll('[data-glk-part]')) {
    const key = part.dataset.glkPart;
    if (!key || seen.has(key) || !inSight(part)) continue;
    seen.add(key);
    name(part, `glass-view-${key}`);
  }
  // A title in the shadow root of a <glk-list-item> gets its name from GlassKit.
  if (!seen.has('title')) wear(card, {}, { 'data-glass-view-card': '' });
  const size = titleSize(card);
  if (before && size) wear(document.documentElement, { '--gl-view-title-scale': (size / before).toFixed(4) });
  return size;
}

/** Names the parts of a layout, and says from which side one comes or to which it goes. */
function markParts(parts, before) {
  undress();
  const here = (parts ?? []).map(el => (onPage(el) ? el : null));
  const boxes = here.map(el => el?.getBoundingClientRect() ?? null);
  const grounds = here.filter(Boolean).map(wearGround);
  grounded(grounds.length > 0 && grounds.every(Boolean));
  here.forEach((el, i) => { if (el) name(el, `glass-view-part-${i + 1}`); });
  const one = before && boxes.map((box, i) => (Boolean(box) !== Boolean(before[i]) ? box ?? before[i] : null)).find(Boolean);
  if (one) {
    const upright = one.height > one.width;
    const side = (from, to, all) => ((from + to) / 2 > all / 2 ? 1 : -1);
    wear(document.documentElement, {
      '--gl-view-from-x': String(upright ? side(one.left, one.right, innerWidth) : 0),
      '--gl-view-from-y': String(upright ? 0 : side(one.top, one.bottom, innerHeight)),
    });
  }
  return boxes;
}

const release = () => { delete document.documentElement.dataset.glassViewHeld; };

const clean = () => {
  release();
  undress();
  grounded(false);
  delete document.documentElement.dataset.glassView;
};

/** What moves takes no taps. Whoever goes back and taps the next row at once should not miss it: the motion ends there and then. */
function listen() {
  if (store.listens) return;
  store.listens = true;
  addEventListener('pointerdown', () => {
    if (!DOUBLE.includes(document.documentElement.dataset.glassView)) store.running?.skipTransition();
  }, { capture: true, passive: true });
}

/**
 * The first half, for a framework that starts the transition itself. Called
 * before the state changes, it announces the change and returns null where
 * nothing should move; else two things to call: painted(), once the new view
 * is in the page and before the browser takes its picture, and
 * follow(viewTransition), right after it has started, which resolves once all
 * is still. Whoever draws later than a quarter of a second after the
 * announcement gets the new view at once.
 */
function prepare(kind, { area, card, then, parts } = {}) {
  // One of the page's own may run too. To hold that one would stop it for good.
  if (store.running || document.activeViewTransition || !document.startViewTransition || document.visibilityState !== 'visible'
    || matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  const around = area ?? (() => [...document.querySelectorAll('.glass-view')]);
  const all = kind === 'fade';
  if (!all && ![now(parts ?? around)].flat().some(onPage)) return null;
  listen();
  const { dataset } = document.documentElement;
  dataset.glassView = kind;
  dataset.glassViewHeld = '';
  const before = all ? null : parts ? markParts(now(parts)) : markArea(now(around), now(card));
  // Another one announced since, or none came in time: this one is over. Its
  // names are gone from the old picture, and there is nothing to move.
  const turn = store.turn = {};
  const isOver = () => store.turn !== turn;
  setTimeout(() => {
    if (isOver() || store.running) return;
    store.turn = null;
    clean();
  }, NOTHING);
  return {
    painted() {
      if (all || isOver()) return;
      if (parts) markParts(now(parts), before);
      else markArea(now(around), now(then), before);
    },
    follow(made) {
      if (!isOver()) return follow(made);
      made.ready.catch(() => {});   // skipped, as it should be: nobody has to hear of it
      made.skipTransition();
      return made.finished.catch(() => {});
    },
  };
}

/** Holds the motion until its first image is painted, and cleans up behind it. */
function follow(made) {
  store.running = made;
  store.changed = made.updateCallbackDone.catch(() => {});
  // The browser paints both views first, 50 to 150ms on a phone. A motion
  // that runs meanwhile has lost its beginning.
  made.ready.then(() => frames().then(release), release);
  setTimeout(release, HELD);
  const over = async () => {
    const moved = [...store.named];
    clean();
    store.turn = store.running = store.changed = null;
    for (const el of moved) el.setAttribute('data-glass-view-fresh', '');
    await Promise.race([frames(), new Promise(done => { setTimeout(done, NOTHING); })]);
    for (const el of moved) el.removeAttribute('data-glass-view-fresh');
  };
  return made.finished.then(over, over);
}

/** Changes the view: see above. */
async function transition(kind, update, options) {
  const move = prepare(kind, options);
  if (!move) {
    // The change before this one may still wait for the browser's picture of
    // the old view. Overtaken by this one, it would have the last word.
    if (store.changed) await store.changed;
    await update();
    return;
  }
  const made = document.startViewTransition(async () => {
    await update();
    move.painted();
  });
  await move.follow(made);
  await made.updateCallbackDone;
}

export { prepare, transition };

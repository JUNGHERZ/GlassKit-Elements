import { tick } from '../haptics.js';
import { p as pointOn } from './overlay-Dck7iRK4.js';

// A row that uncovers an action when it is swiped (since 1.51.0, #134), as in
// mail and task lists: one way archives, the other deletes. Shared by
// <glk-swipe>, which wraps any row, and <glk-list-item>; the two actions are
// their <glk-swipe-action> children in slot="start" and slot="end". The look
// is GlassKit's .glass-swipe.
//
// What a finger does is settled in its first 10 px. More sideways than along:
// a swipe, and the row starts from there, so that it does not jump. Otherwise
// the page scrolls. The browser has to know before the finger lands that
// sideways belongs to the row: GlassKit's touch-action on the row's place. A
// touch that begins at the edge of the screen is the browser's way back, a
// second finger is ignored, and letting go clicks nothing.
//
// The action counts from 30 % of the row's width on, 84 px at least and
// 132 px at most. Distance alone decides, no speed: a quick flick would skip
// the moment in which one sees what is going to happen. Up to that point the
// field beside the row is tinted glass, from there on its full colour, and
// going back takes the colour away again. A side without an action gives way
// a little.
//
// glk-swipe { side, value } goes out on letting go, before anything leaves;
// it is cancelable, and cancelled the row springs back. Then the row slides
// out, its place closes, and glk-swiped { side, value } says so: here the
// page changes its state. The element takes no node away, for a page that
// draws from state must not miss one. A row that is still there a moment
// later comes back into view. With stays on the action the row springs back
// at once, and glk-swiped comes with it.
//
// Every step ends by the clock as well: motion stands still in a tab nobody
// sees, and an action would be lost when somebody swipes and puts the phone
// away. So it would be when the page moves the row's node on its way out.
//
// actions="menu" puts the same actions in a menu too, for whoever cannot
// swipe or has no finger to do it with: on a right click, on the context menu
// key and under a finger that rests on the row. menu="<id>" opens a
// <glk-menu> of the page's own instead (since 1.52.0), for rows with more to
// do than two swipes, or none.
//
// A finger that rests feels what is coming (since 1.52.0, #135): the row
// gives way under it, and once the menu opens it springs back and lies on
// top, while the other rows of its list step back. Not in the first 90 ms:
// the whole list would twitch whenever somebody scrolls.


const DECIDES = 10;                 // px until a finger swipes or scrolls
const EDGE = 24;                    // px at the screen's edge that belong to the browser
const GIVES = 18;                   // px a side without an action gives way
const ROOM = 6;                     // px beside the word in the field
const GIVES_WAY = 90;               // ms a finger rests before the row gives way under it
const LONG_PRESS = 500;             // ms a finger rests before the menu opens
const AWAY = 150;                   // ms the page has to take the row out
const LATE = 150;                   // ms a motion may take longer than it should
const OUT = 220, CLOSE = 190, BACK = 260;                         // ms; --gl-swipe-duration scales them
const EASE = { out: 'cubic-bezier(.35, 0, .35, 1)', close: 'cubic-bezier(.3, 0, .2, 1)', back: 'cubic-bezier(.22, .9, .3, 1)' };
const TONES = ['primary', 'success', 'warning', 'error', 'info'];
const TOUCH = ['-webkit-user-select', '-webkit-touch-callout'];   // off while a finger rests on a row (iOS)
const HEIGHT = ['height', 'minHeight', 'paddingTop', 'paddingBottom', 'borderTopWidth', 'borderBottomWidth', 'marginTop', 'marginBottom'];
// What takes a finger that moves sideways itself.
const OWN = '[role="slider"], [droplet], textarea, [contenteditable], input:not([type="checkbox" i], [type="radio" i], [type="button" i], [type="submit" i], [type="reset" i], [type="image" i], [type="file" i])';

/** A time from the stylesheet in ms: "220ms", "0.22s", 220. */
const inMs = value => parseFloat(value) * (/[\d.]s$/.test(value) ? 1000 : 1);
/** How far a row of this width goes until letting go counts. */
const reachOf = width => Math.min(Math.max(width * 0.3, 84), 132);
const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** What lies around a node as the page is drawn, elements only. */
const outer = n => {
  let at = n;
  do at = at.assignedSlot ?? at.parentNode ?? at.host; while (at && !(at instanceof Element));
  return at ?? null;
};

/** The innermost element that has the focus, through shadow roots. */
const activeElement = () => {
  let el = document.activeElement;
  while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
  return el;
};

/** The action of a side that can be used, or null. */
function actionOf(host, side) {
  for (let el = host.firstElementChild; el; el = el.nextElementSibling) {
    if (el.localName === 'glk-swipe-action' && el.slot === side && !el.disabled && !el.hidden) return el;
  }
  return null;
}

/** The <glk-menu> that menu="<id>" names, in the page around the row, or null. */
function menuOf(host, id) {
  if (!id) return null;
  const menu = host.getRootNode().getElementById?.(id) ?? document.getElementById(id);
  return menu?.localName === 'glk-menu' ? menu : null;
}

// Zoomed in, a finger pans the page sideways too, wherever it lands. Nothing
// is swiped then, and the rows leave the finger to the browser: said once for
// all of them, on <html>.
let zoomed = false, watching = false;
function watchZoom() {
  if (watching || typeof visualViewport === 'undefined' || !visualViewport) return;
  watching = true;
  const look = () => {
    if (zoomed === visualViewport.scale > 1.01) return;
    zoomed = !zoomed;
    const { style } = document.documentElement;
    if (zoomed) style.setProperty('--gl-swipe-touch-action', 'auto');
    else style.removeProperty('--gl-swipe-touch-action');
  };
  visualViewport.addEventListener('resize', look);
  look();
}

/**
 * Makes a row swipeable. host is the element the page knows, the events go
 * out from it, and adapter tells the rest:
 *   place   the box in its shadow root that holds the row (.glass-swipe)
 *   row     what the finger moves
 *   mouse() whether the mouse swipes too
 *   menu()  the menu of the row: true for one of its actions, a <glk-menu>
 *           of the page's own, or nothing
 *   aside(on) lets the other rows step back while the row's menu is open
 *   taken() whether something else has the pointer: a drag that sorts
 *   sorts() whether a resting finger lifts the row, in a list that sorts
 * Returns { swipe(side), destroy() }. A thousand rows cost next to nothing:
 * what it takes is made for a row once somebody touches it.
 */
function attachSwipe(host, adapter) {
  let made = null;
  const get = () => { made ??= makeSwipe(host, adapter); return made; };
  const first = e => get()[e.type](e);
  host.addEventListener('pointerdown', first);
  host.addEventListener('contextmenu', first);
  watchZoom();
  return {
    swipe: side => get().swipe(side),
    destroy() {
      host.removeEventListener('pointerdown', first);
      host.removeEventListener('contextmenu', first);
      made?.destroy();
    },
  };
}

function makeSwipe(host, { place, row, mouse, menu, aside = () => {}, taken = () => false, sorts = () => false }) {
  let hold = null;              // the pointer that is down
  let field = null;             // the action beside the row, drawn when it comes to light
  let offset = 0;               // px the row is away from its place
  let turn = 0;                 // counts the motions: a later one ends an earlier one
  let motions = [];
  let leaving = null;           // what to say once the row is out: { side, value }
  let eatClick = false, giveTimer = 0, pressTimer = 0, awayTimer = 0;
  let lastInput = '';           // what the row was touched with last: a pointer's type, or nothing
  let menuBox = null, menuPressed = false;

  /** The element puts GlassKit's class on the place while there is something to swipe. */
  const able = () => place.classList.contains('glass-swipe');
  const rtl = () => getComputedStyle(host).direction === 'rtl';
  const token = name => getComputedStyle(host).getPropertyValue(name).trim();

  // ── The field ──
  /** Draws the action of a side: its icon stays the page's own, shown through a slot. */
  const draw = (side, action) => {
    field?.box.remove();
    field = null;
    if (!action) return;
    menuBox?.remove();                                         // the icon shows in one place at a time
    menuBox = null;
    action._show?.();
    const part = (tag, name) => {
      const el = document.createElement(tag);
      el.className = `glass-swipe__${name}`;
      el.setAttribute('part', `swipe-${name}`);
      return el;
    };
    const box = part('div', 'action'), icon = part('span', 'icon'), label = part('span', 'label');
    box.classList.add(`glass-swipe__action--${side}`, `glass-swipe__action--${TONES.includes(action.tone) ? action.tone : 'primary'}`);
    box.setAttribute('aria-hidden', 'true');
    const slot = document.createElement('slot');
    slot.name = side;
    icon.append(slot);
    label.textContent = action.label;
    box.append(icon, label);
    // What of the way does not become field, the gap and the inset, is the
    // stylesheet's to say: asked once, at a way of 200 px. The word is no
    // wider than the field is where it begins to count, on two lines if need be.
    box.style.setProperty('--gl-swipe-x', '200px');
    place.append(box);
    const around = place.getBoundingClientRect(), at = box.getBoundingClientRect();
    const lost = 200 - at.width;
    if (!getComputedStyle(box).getPropertyValue('--gl-swipe-label-width')) {
      box.style.setProperty('--gl-swipe-label-width', `${Math.max(48, reachOf(around.width) - lost - 2 * ROOM)}px`);
    }
    field = {
      box, side, lost, wide: label.offsetWidth + 2 * ROOM, ready: false,
      inset: Math.min(Math.abs(at.left - around.left), Math.abs(around.right - at.right)),
    };
  };

  /** Puts the row where the pointer has it, and the field beside it. */
  const show = (x, ready) => {
    offset = x;
    row.style.translate = x ? `${x}px` : '';
    if (!field) return;
    const { box } = field;
    box.style.setProperty('--gl-swipe-x', `${x}px`);
    box.classList.toggle('is-wide', Math.abs(x) - field.lost >= field.wide);
    if (ready === field.ready) return;
    field.ready = ready;
    box.classList.toggle('is-ready', ready);
    if (ready && hold?.touch) tick('threshold');
  };

  // ── Motion ──
  /**
   * Moves several things at once, each from one look to another. Resolves
   * once they are there, to whether nothing else began in the meantime. By
   * the clock they are there a little later at the latest, and at once where
   * nobody sees them move or wants to.
   */
  const play = async (moves, ms, ease) => {
    const mine = ++turn;
    const time = reducedMotion() || document.hidden ? 1 : ms * ((inMs(token('--gl-swipe-duration')) || OUT) / OUT);
    const easing = token('--gl-swipe-easing') || EASE[ease];
    const now = moves.map(([el, from, to]) => el.animate([from, to], { duration: time, easing, fill: 'forwards' }));
    motions.push(...now);
    let clock = 0;
    await Promise.race([
      Promise.all(now.map(motion => motion.finished)).catch(() => {}),
      new Promise(done => { clock = setTimeout(done, time + LATE); }),
    ]);
    clearTimeout(clock);
    if (mine !== turn) return false;
    for (const motion of now) motion.finish();
    return true;
  };

  /** Everything as it was before the finger came. */
  const rest = () => {
    turn += 1;
    clearTimeout(awayTimer);
    for (const motion of motions) motion.cancel();
    motions = [];
    field?.box.remove();
    field = null;
    offset = 0;
    leaving = null;
    row.style.translate = '';
    place.style.overflow = '';
    place.classList.remove('is-active');
  };

  const back = async () => {
    if (!offset) { rest(); return; }
    const moves = [[row, { translate: `${offset}px` }, { translate: '0px' }]];
    if (field) moves.push([field.box, { width: `${field.box.offsetWidth}px`, opacity: 1 }, { width: '0px', opacity: 0.4 }]);
    if (await play(moves, BACK, 'back')) rest();
  };

  /** Where the row is at this moment, also on its way back. */
  const whereabouts = () => (motions.length ? parseFloat(getComputedStyle(row).translate) || 0 : offset);

  /** The sides of what shows the row: the nearest box that cuts off what slides out, else the window. */
  const sight = () => {
    for (let n = outer(host); n && n !== document.body && n !== document.documentElement; n = outer(n)) {
      if (getComputedStyle(n).overflowX !== 'visible') return n.getBoundingClientRect();
    }
    return { left: 0, right: innerWidth };
  };

  /** What gives the host its height, as two looks: open, and closed with the gap to the next row. */
  const heights = () => {
    const cs = getComputedStyle(host);
    const open = Object.fromEntries(HEIGHT.map(name => [name, cs[name] === 'auto' ? '0px' : cs[name]]));
    const closed = Object.fromEntries(HEIGHT.map(name => [name, '0px']));
    let list = outer(host);
    while (list && getComputedStyle(list).display === 'contents') list = outer(list);
    const around = list && getComputedStyle(list);
    // The gap of a column goes with its row. That of a grid stays until the row is gone.
    if (around?.display.endsWith('flex') && around.flexDirection.startsWith('column')) closed.marginBottom = `${-parseFloat(around.rowGap) || 0}px`;
    return [open, closed];
  };

  /** The row slides out, its place closes, and the page hears of it. */
  const leave = async (side, action, detail) => {
    leaving = detail;
    if (field?.side !== side) draw(side, action);
    place.classList.add('is-active');
    field.box.classList.add('is-ready', 'is-wide');
    const at = place.getBoundingClientRect(), seen = sight();
    const right = (side === 'start') !== rtl();
    const way = Math.max(at.width, right ? seen.right - at.left : at.right - seen.left) + 24;
    if (!await play([
      [row, { translate: `${offset}px` }, { translate: `${right ? way : -way}px` }],
      [field.box, { width: `${field.box.offsetWidth}px` }, { width: `${at.width - 2 * field.inset}px` }],
    ], OUT * Math.min(1.6, Math.max(1, way / 600)), 'out')) return;
    const [open, closed] = heights();
    place.style.overflow = 'clip';
    if (!await play([
      [host, open, closed],
      [place, { height: `${place.offsetHeight}px` }, { height: '0px' }],
      [field.box, { opacity: 1 }, { opacity: 0 }],
    ], CLOSE, 'close')) return;
    leaving = null;
    host.emit('glk-swiped', detail);
    // The page's turn. A row it leaves there comes back into view.
    awayTimer = setTimeout(async () => {
      rest();
      if (!host.isConnected || !place.offsetHeight) return;
      const [back, gone] = heights();
      place.style.overflow = 'clip';
      if (await play([[host, gone, back], [place, { height: '0px' }, { height: `${place.offsetHeight}px` }]], CLOSE, 'close')) rest();
    }, AWAY);
  };

  /** What letting go does once it counts, and what the menu and swipe() do. Returns whether the page let it. */
  const run = (side, action) => {
    const detail = { side, value: action.value };
    const go = host.emit('glk-swipe', detail, { cancelable: true });
    if (!host.isConnected) return go;                          // the page has taken the row out itself
    if (go && !action.stays) { leave(side, action, detail); return true; }
    if (go) host.emit('glk-swiped', detail);
    back();
    return go;
  };

  // ── The pointer ──
  const quiet = e => e.preventDefault();                       // no text marked, no link dragged along
  const swallow = () => {                                      // letting go is no click on the row
    eatClick = true;
    setTimeout(() => { eatClick = false; }, 400);
  };
  /** Whether a resting finger may mark the row's text, on an iPhone: not while it opens the menu, nor until it lifts. */
  const marks = on => {
    for (const name of TOUCH) {
      if (on) place.style.removeProperty(name);
      else place.style.setProperty(name, 'none');
    }
  };
  const lifted = e => {
    for (const type of ['pointerup', 'pointercancel']) window.removeEventListener(type, lifted, true);
    marks(true);
    if (e?.type === 'pointerup') swallow();
  };

  /** The row lies on top as long as its menu is open under a finger, and the others step back. */
  const raise = on => {
    row.classList.toggle('is-lifted', on);
    host.toggleAttribute('data-lifted', on);
    aside(on);
  };

  const pointerdown = e => {
    eatClick = menuPressed = false;                            // a new press: the click of the last one is past
    lifted();
    lastInput = e.pointerType;
    if (!(able() || menu()) || hold || leaving || zoomed || !e.isPrimary || e.button !== 0 || e.defaultPrevented) return;
    if (e.pointerType === 'mouse' ? !mouse() : e.clientX < EDGE || e.clientX > innerWidth - EDGE) return;
    const path = e.composedPath();
    if (!path.includes(place) || path.some(n => n.matches?.(OWN))) return;
    hold = { id: e.pointerId, touch: e.pointerType === 'touch', x: e.clientX, y: e.clientY, on: false, side: '', roots: [] };
    for (const type of ['pointermove', 'pointerup', 'pointercancel']) window.addEventListener(type, follow);
    if (e.pointerType === 'mouse') {
      // Neither event leaves the shadow root it comes from.
      hold.roots = path.filter(n => n === document || n instanceof ShadowRoot);
      for (const root of hold.roots) for (const type of ['selectstart', 'dragstart']) root.addEventListener(type, quiet);
    } else if (menu() && !sorts()) {
      marks(false);
      giveTimer = setTimeout(() => row.classList.add('is-pressed'), GIVES_WAY);
      const mine = hold;
      // One frame later it looks once more: on a busy phone the finger may be
      // up already and its event on the way, and a tap would open the menu.
      pressTimer = setTimeout(() => requestAnimationFrame(() => {
        if (hold !== mine || hold.on || taken()) return;
        const { x } = hold;
        release();
        if (!openMenu(x)) return;
        marks(false);
        menuPressed = eatClick = true;
        for (const type of ['pointerup', 'pointercancel']) window.addEventListener(type, lifted, true);
        tick('press');
        raise(true);
      }), LONG_PRESS);
    }
  };

  /** The row comes up again under the finger, and nothing opens. */
  const letGo = () => {
    clearTimeout(giveTimer);
    clearTimeout(pressTimer);
    row.classList.remove('is-pressed');
  };

  const release = () => {
    letGo();
    if (!hold) return;
    for (const type of ['pointermove', 'pointerup', 'pointercancel']) window.removeEventListener(type, follow);
    for (const root of hold.roots) for (const type of ['selectstart', 'dragstart']) root.removeEventListener(type, quiet);
    marks(true);
    hold = null;
  };

  const follow = e => {
    if (e.pointerId !== hold?.id) return;
    if (e.type === 'pointermove') move(e);
    else up(e);
  };

  const move = e => {
    if (!hold.on) {
      const aside = Math.abs(e.clientX - hold.x), along = Math.abs(e.clientY - hold.y);
      if (aside < DECIDES && along < DECIDES) return;
      if (aside <= along || taken() || !able()) { release(); return; }
      letGo();
      const at = whereabouts();                                // caught on its way back
      rest();
      Object.assign(hold, { on: true, x: e.clientX - at, reach: reachOf(place.offsetWidth), rtl: rtl() });
      place.classList.add('is-active');
      try { place.setPointerCapture(e.pointerId); } catch { /* the finger is gone already */ }
    }
    const way = e.clientX - hold.x;
    const side = way ? ((way > 0) !== hold.rtl ? 'start' : 'end') : hold.side;
    const action = side && actionOf(host, side);
    if (side !== hold.side) {
      hold.side = side;
      draw(side, action);
    }
    if (action) show(way, Math.abs(way) >= hold.reach);
    else show(Math.sign(way) * Math.min(Math.abs(way) / 6, GIVES), false);
  };

  const up = e => {
    const { on, side } = hold;
    release();
    if (!on) return;
    swallow();
    const action = e.type === 'pointerup' && field?.ready && actionOf(host, side);
    if (action) run(side, action);
    else back();
  };

  const click = e => {
    if (!eatClick) return;
    eatClick = false;
    e.stopPropagation();
    e.preventDefault();
  };
  host.addEventListener('click', click, true);
  const keydown = () => { lastInput = ''; };
  host.addEventListener('keydown', keydown, true);

  // ── The same actions in a menu ──
  /**
   * Opens the row's menu, the page's own or one of the row's actions: at a
   * point, or for a finger, without y, beside the row, which stays in sight.
   */
  const openMenu = (x, y) => {
    if (offset || leaving) return false;
    const own = menu();
    const how = { label: host._word('actions'), back: activeElement(), first: !lastInput, source: host };
    if (own?.showAt) {
      own._openAt(pointOn(host, x, y), how);
      own.addEventListener('glk-close', () => raise(false), { once: true });
      return true;
    }
    const usable = ['start', 'end'].map(side => [side, actionOf(host, side)]).filter(([, action]) => action);
    if (!own || !usable.length) return false;
    menuBox?.remove();
    menuBox = document.createElement('div');
    menuBox.style.display = 'contents';
    // What happens in the menu is no click and no key on the row.
    menuBox.addEventListener('click', e => e.stopPropagation());
    menuBox.addEventListener('keydown', e => { if (e.defaultPrevented) e.stopPropagation(); });
    const list = document.createElement('glk-menu');
    for (const [side, action] of usable) {
      action._show?.();
      const item = document.createElement('glk-menu-item');
      item.setAttribute('value', side);
      if (action.tone === 'error') item.setAttribute('variant', 'danger');
      if (action.childElementCount) {
        const slot = document.createElement('slot');
        slot.name = side;
        slot.slot = 'icon';
        item.append(slot);
        item.style.setProperty('--gl-swipe-icon-size', 'var(--gl-menu-icon-size, 18px)');
      }
      item.append(action.label);
      list.append(item);
    }
    list.addEventListener('glk-select', e => {
      e.stopPropagation();
      const action = actionOf(host, e.detail.value);
      if (action) run(e.detail.value, action);
    });
    list.addEventListener('glk-close', () => raise(false));
    menuBox.append(list);
    host._wrapper.append(menuBox);
    list._openAt(pointOn(host, x, y), how);
    return true;
  };

  const contextmenu = e => {
    if (menuPressed) { e.preventDefault(); return; }           // the finger that rests has opened it
    if (!menu() || e.defaultPrevented || (lastInput === 'touch' && sorts())) return;
    const path = e.composedPath();
    if (!path.includes(place) || path.some(n => n.matches?.(OWN))) return;
    release();
    // From the keyboard it comes from wherever the browser thinks fit.
    const at = row.getBoundingClientRect();
    const [x, y] = lastInput ? [e.clientX, e.clientY] : [rtl() ? at.right - 32 : at.left + 32, at.top + at.height / 2];
    if (openMenu(x, y)) e.preventDefault();
  };

  return {
    pointerdown,
    contextmenu,
    swipe(side) {
      const action = actionOf(host, side);
      if (!action || !able() || leaving || hold?.on) return false;
      rest();
      return run(side, action);
    },
    destroy() {
      release();
      lifted();
      host.removeEventListener('click', click, true);
      host.removeEventListener('keydown', keydown, true);
      menuBox?.remove();
      if (row.classList.contains('is-lifted')) raise(false);
      const said = leaving;
      rest();
      // Moved to another place in the page on its way out: what somebody did
      // still counts.
      if (said) queueMicrotask(() => { if (host.isConnected) host.emit('glk-swiped', said); });
    },
  };
}

export { actionOf as a, attachSwipe as b, menuOf as m };

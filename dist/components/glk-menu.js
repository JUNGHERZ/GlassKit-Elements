import { GlkElement } from './base.js';
import { f as focusTarget, p as pointOn, a as onFrameFocus, o as openPanel, h as hasLeft } from './shared/overlay-Dck7iRK4.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';

// The click that belongs to a finger that did something else (since 1.52.0,
// #135): a long press opens a menu, and where the menu has no room beside the
// row it lies under the finger; letting go chose an item. That one click does
// not count, wherever it lands. The next finger counts again, and without a
// click it is over 300 ms after the lift: a keyboard and assistive technology
// click without a finger.

const TYPES = ['pointerdown', 'pointerup', 'pointercancel'];
const LATE = 300;                         // ms a click may come after the lift

let down = false, watching = false;

/** Keeps an eye on whether a finger or a pen is on the screen. */
function watchFinger() {
  if (watching) return;
  watching = true;
  for (const type of TYPES) addEventListener(type, e => { if (e.isPrimary) down = type === 'pointerdown' && e.pointerType !== 'mouse'; }, { capture: true, passive: true });
}

/** With a finger on the screen: the click it leads to is ignored. */
function ignoreClick() {
  if (!down) return;
  let timer = 0;
  const end = () => {
    clearTimeout(timer);
    removeEventListener('click', stop, true);
    for (const type of TYPES) removeEventListener(type, watch, true);
  };
  const stop = e => { e.stopPropagation(); e.preventDefault(); end(); };
  const watch = e => {
    if (e.type !== 'pointerdown') { clearTimeout(timer); timer = setTimeout(end, LATE); }
    else if (e.isPrimary) end();
  };
  addEventListener('click', stop, true);
  for (const type of TYPES) addEventListener(type, watch, true);
}

// A menu button (since 1.32.0) — GlassKit's .glass-menu: the overflow menu
// of a header, the actions of a table row. The button is the element in
// slot="trigger"; the items are <glk-menu-item> children, parted by
// <glk-menu-separator> and gathered in a <glk-menu-group label>.
//
// As in the WAI-ARIA menu button pattern: the button carries
// aria-haspopup="menu" and aria-expanded, the panel role="menu" named by
// the button, the items menuitem, menuitemcheckbox or menuitemradio. One
// tab stop: on the button Enter, Space and Down open the menu at its first
// item, Up at its last; in the menu Down and Up move and wrap, Home and End
// go to the ends, typing jumps to the next item that starts with the typed
// letters, Enter and Space choose, Escape closes and gives the focus back
// to the button, Tab closes and moves on. A pointer that hovers an item
// moves the focus to it; a click outside closes, and so does Escape with
// the focus elsewhere (since 1.36.0). In the top layer, placed
// below the button (above with placement="top"), aligned at its start —
// placement="end" aligns at its end — and flipped and shifted to stay in
// the viewport.
//
// glk-select { item, value, checked } is cancelable and comes before
// anything happens: an item closes the menu and gives the focus back to the
// button, a checkbox item toggles and a radio item is checked (the others
// of its group unchecked), and both leave the menu open. Cancelled, nothing
// changes.
//
// Where a listener of glk-select or glk-close puts the focus, it stays
// (since 1.45.1): in the field the menu lies in, an input to rename with, a
// sheet or a dialog, which give it back to the button when they close. The
// button has the focus again before these events go out; until 1.45.0 the
// menu gave it back after them and took it away from where the page had
// put it.
//
// columns (since 1.42.0) lays the items out in that many columns —
// GlassKit's .glass-menu--columns, as wide as --gl-menu-max-width (640px)
// allows: the items of each group flow into the columns, the group's label
// and the separators span them, and a window up to 480px wide gets one
// column again. The arrow keys follow the layout there: Down and Up within
// a column, on into the next or the previous one at its end; Left and
// Right across a row. Home, End and typing keep the order of the items.
//
// showAt() opens it elsewhere than at its button (since 1.52.0, #135), for a
// context menu; one without a button is nothing else:
//
//   canvas.addEventListener('contextmenu', e => { e.preventDefault(); menu.showAt(e); });
//
// where is an event with a place, an { x, y } of the window, or an element.
// The menu grows from there, its items one after the other, goes along when
// the page scrolls, and gives the focus back to what had it. source is the
// element it was opened at, until glk-close is over. The rows of a <glk-list>
// open one by themselves, on a right click, on the context menu key and
// under a finger that rests on them: menu="<id>" on the list, the item or a
// <glk-swipe>, and source is the row.
//
// Attributes: open, placement (bottom | top | start | end), columns
// Slots:      trigger, default (items)
// Events:     glk-select, glk-open, glk-close; glk-closed (since 1.52.0),
//             once it has faded out, for a page that takes a closed menu away
// Part:       menu
// Methods:    show(), close(), toggle(), showAt(where, { label, first })
// Property:   source (since 1.52.0)

const PLACEMENTS = ['bottom', 'top', 'start', 'end'];
const ITEM = 'glk-menu-item';
const STEP = 17, STEPS = 7;                // ms between two items that come in, and how many of them wait

/** The innermost element that has the focus, through shadow roots. */
const activeElement = () => {
  let el = document.activeElement;
  while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
  return el;
};

// A group and a separator span the columns; the group lays its items out
// in them itself (see <glk-menu-group>).
const columnsSheet = new CSSStyleSheet();
columnsSheet.replaceSync(`
  .glass-menu--columns ::slotted(glk-menu-group),
  .glass-menu--columns ::slotted(glk-menu-separator) { grid-column: 1 / -1; }
`);

/** The items in columns, each column from top to bottom, the columns in reading order. */
function columnsOf(items, rtl) {
  const placed = items.map(item => ({ item, r: item.getBoundingClientRect() }));
  const columns = [];
  for (const p of [...placed].sort((a, b) => a.r.left - b.r.left)) {
    const column = columns.find(c => Math.abs(c.left - p.r.left) < 4);
    if (column) column.cells.push(p); else columns.push({ left: p.r.left, cells: [p] });
  }
  if (rtl) columns.reverse();
  for (const column of columns) column.cells.sort((a, b) => a.r.top - b.r.top);
  return columns;
}

class GlkMenu extends GlkElement {
  static get observedAttributes() { return ['open', 'placement', 'columns']; }

  static get hostStyles() { return columnsSheet; }

  render() {
    this._triggerSlot = this.createElement('slot', [], { name: 'trigger' });
    this._panel = this.createElement('div', ['glass-menu'], { part: 'menu', role: 'menu', popover: 'manual' });
    this._panel.appendChild(document.createElement('slot'));
    this._wrapper.append(this._triggerSlot, this._panel);
    this._applyColumns();
  }

  /** columns="2" and more: GlassKit's grid of columns, the number in --gl-menu-columns. */
  _applyColumns() {
    const n = this.columns;
    this._panel.classList.toggle('glass-menu--columns', n > 1);
    if (n > 1) this._panel.style.setProperty('--gl-menu-columns', String(n));
    else this._panel.style.removeProperty('--gl-menu-columns');
  }

  get _trigger() { return this._triggerSlot?.assignedElements()[0] ?? null; }

  /** What has the focus while the menu is closed: its button, or with showAt() what had it before. */
  get _home() { return this._at ? this._back : focusTarget(this._trigger); }

  /**
   * Opens at a point, or at an element, instead of at its button (since
   * 1.52.0). where is an event with clientX and clientY, an { x, y } of the
   * window, or an element. label names the menu ("Actions" in the page's
   * language without one and without a button); first puts the focus on the
   * first item, as an event from the keyboard does by itself.
   */
  showAt(where, { label, first } = {}) {
    if (!this.isConnected || !where) return;
    const isEvent = where instanceof Event;
    const [x, y] = isEvent ? [where.clientX, where.clientY] : [where.x, where.y];
    const on = where instanceof Element ? where
      : (isEvent && (where.composedPath().find(n => n instanceof Element) ?? where.target)) || document.elementFromPoint(x, y) || document.documentElement;
    this._openAt(where instanceof Element ? focusTarget(where) : pointOn(on, x, y), {
      label: label ?? this.getAttribute('aria-label') ?? this._word('actions'),
      back: activeElement(),
      // The context menu key: a right click has a button, a finger a type.
      first: first ?? (isEvent && where.type === 'contextmenu' && where.button !== 2 && !where.ctrlKey && !where.pointerType),
      source: on,
    });
  }

  /** Opens at an anchor of openPanel(), with the focus in the menu: on its first item, or on none yet. */
  _openAt(anchor, { label, back = null, first = false, source = null }) {
    if (this._handle) this._hide();
    ignoreClick();                             // a finger that rests has opened it: letting go chooses nothing
    this._at = anchor;
    this._back = back;
    this._source = source;
    if (!this._trigger) this._panel.setAttribute('aria-label', label);
    this._panel.tabIndex = -1;
    this._panel.style.outline = 'none';
    this._open(first ? 'first' : null);
    if (!first) this._panel.focus({ preventScroll: true });
  }

  /** The element showAt() or a row opened the menu at (since 1.52.0), until glk-close is over; null at its button. */
  get source() { return this._source ?? null; }

  /** At a point the items come in one after the other, but so fast that nobody waits. */
  _comeIn() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const from = this._panel.dataset.side === 'top' ? '0 7px' : '0 -7px';
    const items = [...this.children].filter(el => el.slot !== 'trigger' && !el.hidden);
    items.forEach((el, i) => el.animate?.([{ opacity: 0, translate: from }, {}], {
      duration: 260, delay: 30 + Math.min(i, STEPS) * STEP, easing: 'cubic-bezier(.2, .9, .3, 1)', fill: 'backwards',
    }));
  }

  /**
   * The element with the focus in the menu's own tree (since 1.38.0): in a
   * shadow root document.activeElement is only the outermost host, and the
   * arrows lost their place.
   */
  _focused() { return this.getRootNode().activeElement; }

  /** The items in order, those in groups included, hidden ones left out. */
  _items() {
    return [...this.querySelectorAll(ITEM)].filter(item => !item.hidden && item.closest('glk-menu') === this);
  }

  _applyTrigger() {
    const trigger = this._trigger;
    if (!trigger) return;
    trigger.setAttribute('aria-haspopup', 'menu');
    trigger.setAttribute('aria-expanded', String(this.open));
    this._panel.ariaLabelledByElements = [trigger];
  }

  setupEvents() {
    watchFinger();
    this._onSlotChange = () => this._applyTrigger();
    this._triggerSlot.addEventListener('slotchange', this._onSlotChange);
    this._applyTrigger();

    this._onClick = (e) => {
      const path = e.composedPath();
      const trigger = this._trigger;
      if (trigger && path.includes(trigger)) {
        e.stopPropagation();
        // A click from Enter or Space (no pointer) opens at the first item.
        if (this.open) this.close();
        else this._open(e.detail === 0 ? 'first' : null);
        return;
      }
      const item = path.find(n => n.localName === ITEM);
      if (item && item.closest('glk-menu') === this) this._choose(item);
    };
    this.addEventListener('click', this._onClick);

    this._onKeydown = (e) => this._keydown(e);
    this.addEventListener('keydown', this._onKeydown);

    // Escape closes an open menu wherever the focus is (since 1.36.0), as it
    // closes a popover: opened by a click, the focus may be outside it —
    // Safari does not focus a clicked button —, and a modeless sheet around
    // leaves the key to the menu. Marked as handled. With the focus in the
    // menu or on its button, _keydown has taken the key already.
    this._onDocKeydown = (e) => {
      if (e.key !== 'Escape' || !this.open || e.defaultPrevented) return;
      e.preventDefault();
      this.close();
    };
    document.addEventListener('keydown', this._onDocKeydown);

    this._onPointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      const item = e.composedPath().find(n => n.localName === ITEM);
      if (item && item !== this._focused() && item.closest('glk-menu') === this) item.focus({ preventScroll: true });
    };
    this.addEventListener('pointermove', this._onPointerMove);

    this._onOutside = (e) => {
      if (this.open && !e.composedPath().includes(this)) this.close();
    };
    document.addEventListener('pointerdown', this._onOutside, true);

    if (this.open) this._open(null);
  }

  teardownEvents() {
    this._triggerSlot?.removeEventListener('slotchange', this._onSlotChange);
    this.removeEventListener('click', this._onClick);
    this.removeEventListener('keydown', this._onKeydown);
    document.removeEventListener('keydown', this._onDocKeydown);
    this.removeEventListener('pointermove', this._onPointerMove);
    document.removeEventListener('pointerdown', this._onOutside, true);
    this._offFrame?.();
    this._handle?.close();
    this._handle = null;
  }

  onAttributeChanged(name) {
    if (!this._panel) return;
    if (name === 'open') {
      if (this.open && !this._handle) this._open(null);
      else if (!this.open && this._handle) this._hide();
    } else if (name === 'placement' && this._handle) {
      this._hide();
      this._open(null);
    } else if (name === 'columns') {
      this._applyColumns();
    }
  }

  _open(focus) {
    if (!this.isConnected) return;
    const trigger = this._trigger;
    if (!this._handle) {
      this._leaves = null;
      this._offFrame = onFrameFocus(this, () => this.close());
      this._panel.classList.toggle('glass-menu--context', Boolean(this._at));
      const placement = PLACEMENTS.includes(this.getAttribute('placement')) ? this.getAttribute('placement') : 'bottom';
      this._handle = openPanel(this._panel, this._at ?? (trigger ? focusTarget(trigger) : this), {
        side: placement === 'top' ? 'top' : 'bottom',
        align: placement === 'end' ? 'end' : 'start',
        offset: 6,
      });
      const items = this._items();
      // A menu put in open by innerHTML comes before its items are upgraded
      // and have a type (since 1.45.2, as in <glk-breadcrumbs>).
      for (const item of items) customElements.upgrade(item);
      const checkable = items.some(item => item.type);
      for (const item of items) {
        item.tabIndex = -1;
        item._reserveCheck?.(checkable);
      }
      if (!this.open) this.setAttribute('open', '');
      this._applyTrigger();
      if (this._at) this._comeIn();
      this.emit('glk-open', null, { bubbles: false });
    }
    const items = this._items();
    if (focus === 'first') items[0]?.focus();
    else if (focus === 'last') items[items.length - 1]?.focus();
  }

  _hide() {
    this._handle?.close();
    this._handle = null;
    this._offFrame?.();
    if (this.open) this.removeAttribute('open');
    this._applyTrigger();
    this.emit('glk-close', null, { bubbles: false });
    this._gone();
    // Next time at its button again, unless a listener has opened it elsewhere.
    if (!this._handle) this._at = this._back = this._source = null;
  }

  /** glk-closed, once it has faded out, unless it is open again. */
  async _gone() {
    const turn = this._leaves = {};
    await hasLeft(this._panel);
    if (this._leaves === turn && this.isConnected) this.emit('glk-closed', null, { bubbles: false });
  }

  /** Closes; with focus, gives it back to the button, before glk-close. */
  close({ focus = false } = {}) {
    if (focus) this._home?.focus();
    if (this._handle) this._hide();
    else if (this.open) this.removeAttribute('open');
  }

  /** Whether the focus is in the menu, on its button or nowhere, and not somewhere else on the page. */
  _hasFocus() {
    const active = document.activeElement;
    return !active || active === document.body || this.contains(this._focused());
  }

  show() { this._open(null); }
  toggle() { if (this.open) this.close(); else this.show(); }

  _choose(item) {
    if (item.disabled) return;
    const type = item.type;
    const checked = type === 'checkbox' ? !item.checked : type === 'radio' ? true : undefined;
    // An item that closes the menu gives the focus back first, so a listener
    // can move it on, and a dialog it opens knows where to return it.
    const before = this._focused();
    if (!type) this._home?.focus();
    if (!this.emit('glk-select', { item, value: item.value, checked }, { cancelable: true })) {
      if (!type && this.open && this._hasFocus()) before?.focus({ preventScroll: true });
      return;
    }
    if (type === 'checkbox') {
      item.checked = checked;
    } else if (type === 'radio') {
      const group = item.closest('glk-menu-group') || this;
      for (const other of group.querySelectorAll(ITEM)) {
        if (other !== item && other.type === 'radio' && (other.closest('glk-menu-group') || this) === group) other.checked = false;
      }
      item.checked = true;
    } else {
      // Lost on the way, with a row that was rendered anew, say, the button
      // takes it.
      this.close({ focus: this._hasFocus() });
    }
  }

  _keydown(e) {
    const trigger = this._trigger;
    const onTrigger = trigger && e.composedPath().includes(trigger);
    if (onTrigger) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        this._open(e.key === 'ArrowDown' ? 'first' : 'last');
      } else if (e.key === 'Escape' && this.open) {
        e.preventDefault();
        e.stopPropagation();
        this.close();
      }
      return;
    }
    if (!this.open) return;
    const items = this._items();
    const current = items.indexOf(this._focused());
    const go = (i) => { e.preventDefault(); items[(i + items.length) % items.length]?.focus(); };
    if (this.columns > 1 && current >= 0 && e.key.startsWith('Arrow')) {
      const target = this._spatial(items, items[current], e.key);
      e.preventDefault();
      target?.focus();
      return;
    }
    switch (e.key) {
      case 'ArrowDown': go(current + 1); break;
      case 'ArrowUp': go(current < 0 ? -1 : current - 1); break;
      case 'Home': go(0); break;
      case 'End': go(-1); break;
      case 'Escape':
        e.preventDefault();
        e.stopPropagation();                 // a dialog around stays open
        this.close({ focus: true });
        break;
      case 'Tab':
        this.close();                        // the focus moves on by itself
        break;
      case 'Enter':
      case ' ':
        if (current >= 0) { e.preventDefault(); this._choose(items[current]); }
        break;
      default:
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) this._typeahead(e.key, items, current);
    }
  }

  /**
   * The item an arrow key leads to in columns: Down and Up within the
   * column, at its end on into the next column (the first one after the
   * last), Left and Right to the nearest item of the same row — none at the
   * row's edge.
   */
  _spatial(items, from, key) {
    const columns = columnsOf(items, getComputedStyle(this._panel).direction === 'rtl');
    const ci = columns.findIndex(c => c.cells.some(cell => cell.item === from));
    const column = columns[ci], ri = column.cells.findIndex(cell => cell.item === from);
    if (key === 'ArrowDown') {
      if (ri < column.cells.length - 1) return column.cells[ri + 1].item;
      return columns[(ci + 1) % columns.length].cells[0].item;
    }
    if (key === 'ArrowUp') {
      if (ri > 0) return column.cells[ri - 1].item;
      const prev = columns[(ci - 1 + columns.length) % columns.length].cells;
      return prev[prev.length - 1].item;
    }
    if (key === 'ArrowLeft' || key === 'ArrowRight') {
      const r = column.cells[ri].r, mid = (r.top + r.bottom) / 2;
      const side = key === 'ArrowRight' ? 1 : -1;
      let best = null, gap = Infinity;
      for (const c of columns) for (const cell of c.cells) {
        if (cell.r.top > mid || cell.r.bottom < mid) continue;
        const d = (cell.r.left - r.left) * side;
        if (d > 1 && d < gap) { gap = d; best = cell.item; }
      }
      return best;
    }
    return null;
  }

  /** Letters typed within half a second form one search. */
  _typeahead(key, items, current) {
    clearTimeout(this._typeTimer);
    this._typed = (this._typed || '') + key.toLowerCase();
    this._typeTimer = setTimeout(() => { this._typed = ''; }, 500);
    const order = [...items.slice(current + 1), ...items.slice(0, current + 1)];
    const one = this._typed.length > 1 && [...this._typed].every(c => c === this._typed[0]);
    const term = one ? this._typed[0] : this._typed;
    // A repeated letter moves on; a longer word searches from the current item.
    const from = one || this._typed.length === 1 ? order : [items[current], ...order].filter(Boolean);
    const hit = from.find(item => item.label.toLowerCase().startsWith(term));
    hit?.focus();
  }

  get open() { return this.getBoolAttr('open'); }
  set open(v) { this.setBoolAttr('open', v); }

  get placement() { return PLACEMENTS.includes(this.getAttribute('placement')) ? this.getAttribute('placement') : 'bottom'; }
  set placement(v) { if (PLACEMENTS.includes(v)) this.setAttribute('placement', v); }

  /** The number of columns, 1 without the attribute. */
  get columns() { const n = parseInt(this.getAttribute('columns'), 10); return n > 1 ? n : 1; }
  set columns(v) { const n = parseInt(v, 10); if (n > 1) this.setAttribute('columns', String(n)); else this.removeAttribute('columns'); }
}

customElements.define('glk-menu', GlkMenu);

export { GlkMenu };

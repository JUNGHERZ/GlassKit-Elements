import { fill } from '../words.js';

// Reordering by drag and drop, shared by <glk-list sortable> and
// <glk-tree sortable>, with <glk-breadcrumbs> as drop targets (since
// 1.32.0). By mouse and pen after a few pixels, by touch after a long press
// (before it a swipe scrolls), by keyboard with Space, the arrow keys and
// Escape. Lists of the same group exchange items, and so do trees; both drop
// onto breadcrumbs of that group. Without a group a list or a tree keeps its
// items to itself, while breadcrumbs with drop-target still take them.
//
// The events go to the element that owns the dragged item, all with
// via: 'mouse' | 'touch' | 'keyboard': glk-sort-start { item, from },
// glk-sort-over { item, target, position, container } while the target changes —
// cancelable: cancelled, the target shows that it refuses the item and a
// drop there does nothing — glk-sort { item, from, to, target, position }
// on the drop, cancelable and before anything moves, and glk-sort-cancel
// { item }. Not cancelled, the element moves the dragged node itself;
// cancelled, it leaves the DOM to the page, which renders the new order
// from its state — the items glide into place either way, once the new
// order is in the DOM. A drop on a crumb moves nothing: that level is not
// in the DOM.
//
// Since 1.34.0 the item under the pointer is looked up in the root of each
// list or tree taking part — the document, or the shadow root of an element
// around it — so a sortable list inside another element's shadow root takes
// drags too. Items that stand side by side, tiles in a grid, take the
// horizontal axis: before is the start half, after the end half, inside the
// middle; the line stands upright (GlassKit's .is-sort-inline).
//
// Since 1.42.0 the lists of a group take an item where no item can: an
// empty list — while a drag is on as high as --gl-sort-empty-min-height —
// and a folded one, on its header, at their end; glk-sort then says to:
// { container: the list, index } and target null. A folded list opens when
// the pointer rests on it; the header of an open list takes the item
// before its first one. The keyboard goes on from list to list: ArrowDown
// past the last place into the next list of the group in document order,
// ArrowUp before the first into the one before it — into a folded list at
// its end, and the drop opens it, so that the item keeps the focus.
// glk-sort-over also names the container the item would land in.
//
// Since 1.43.0 a list may take an item as a whole also while it has rows
// (<glk-list drop="list">): a column of a board whose order the page
// keeps. It lights up wherever the item is over it, with no line between
// rows; glk-sort says to: { container, index: null }. The list an item
// comes from takes it back as no move, and the keyboard passes such a list
// in one step.
//
// Since 1.46.1 ArrowRight and ArrowLeft lead into the list on that side of
// the screen, the next column of a board, where they have no level to go
// to: into an item that takes others, out of it, out onto a breadcrumb. The
// item keeps its place in the column, or goes to its end where that is
// shorter. Among tiles the two keys go from tile to tile first. Whatever
// place the keyboard leads to scrolls into view, as the next column of a
// board wider than the screen has to.


const groups = new Map();           // group name → Set of hosts
const DRAG_START = 6;               // px of pointer travel before a drag
const LONG_PRESS = 500;             // ms a finger rests before it lifts an item
const OPEN_DELAY = 600;             // ms over a closed container before it opens
const EDGE = 40;                    // px from a scroller's edge where it scrolls

// Texts said as they are; the others have places to fill.
const PLAIN = ['roleDescription', 'instructions', 'list', 'tree'];

/**
 * What a sortable host says: its messages over the page's words over the
 * English ones (words.js, sort). A message is a function of the values, or
 * since 1.45.0 a text with places for them, "{label} dropped."
 */
function sortMessages(host) {
  const all = { ...host._wordGroup('sort'), ...(host.messages || {}) };
  return Object.fromEntries(Object.entries(all).map(([key, text]) => [
    key, typeof text === 'function' || PLAIN.includes(key) ? text : values => fill(text, values)
  ]));
}

const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const groupOf = host => host.getAttribute('group') || '';

function joinGroup(host) {
  const name = groupOf(host);
  if (!groups.has(name)) groups.set(name, new Set());
  groups.get(name).add(host);
  return () => groups.get(name)?.delete(host);
}

/**
 * The hosts a dragged item of host can land in. Without a group a list or a
 * tree keeps its items to itself; breadcrumbs with drop-target and no group
 * still take them.
 */
const members = host => {
  const name = groupOf(host);
  const all = [...(groups.get(name) ?? [])].filter(h => h.isConnected);
  return name ? all : all.filter(h => h === host || h.localName === 'glk-breadcrumbs');
};

/** A node's ancestors through shadow roots, from the document down to it. */
const pathOf = node => {
  const path = [];
  for (let n = node; n; n = n.parentNode || n.host) path.unshift(n);
  return path;
};

/** Scrolls an element into view, as little as it takes. */
const show = el => el?.scrollIntoView({ block: 'nearest', inline: 'nearest' });

/** Document order, also between shadow roots: a shadow root's content before the host's children. */
const byDocument = (a, b) => {
  const pa = pathOf(a), pb = pathOf(b);
  let i = 0;
  while (i < pa.length && pa[i] === pb[i]) i++;
  const x = pa[i], y = pb[i];
  if (!x || !y) return x ? 1 : y ? -1 : 0;                   // an ancestor first
  if (x instanceof ShadowRoot !== y instanceof ShadowRoot) return x instanceof ShadowRoot ? -1 : 1;
  return x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
};

/** The nearest box that scrolls vertically, or the page. */
function scrollerOf(el) {
  for (let n = el; n; n = n.parentElement || n.getRootNode()?.host) {
    if (!(n instanceof Element)) continue;
    const cs = getComputedStyle(n);
    if (/(auto|scroll)/.test(cs.overflowY) && n.scrollHeight > n.clientHeight + 1) return n;
  }
  return document.scrollingElement;
}

/**
 * Makes host's items sortable. adapter tells the host's own structure:
 *   items()          the draggable items, in order
 *   rowOf(item)      the element that is the item's row (for its box)
 *   focusOf(item)    the element that takes the focus
 *   containerOf(item) the list, the tree, or the parent item
 *   childrenOf(container) the items in a container, in order
 *   canContain(item) whether an item takes others inside it
 *   nameOf(container) a container's name, for the announcements
 *   open(item)       opens a closed container (a tree item; a list opens itself)
 * A host that takes an item as a whole, a list (since 1.42.0), also tells:
 *   zone()           the element that stands for it then — the header of a
 *                    folded list, the body of an empty one — else null
 *   head()           its header, if one shows
 *   folded()         whether it is folded
 *   whole()          whether it takes an item as a whole also while it has
 *                    rows (since 1.43.0)
 *   fill(on)         an empty one grows to a target while a drag is on
 *   shown()          whether it can be seen
 * Returns { keydown(e, item) → handled, dragging, sync(), destroy() }.
 */
function attachSortable(host, adapter) {
  host._sortAdapter = adapter;
  const leave = joinGroup(host);
  let drag = null;              // the drag going on
  let press = null;             // a pointer down, not yet a drag
  let pressTimer = 0, scrollFrame = 0, openTimer = 0, eatClick = false;

  // ── Announcements ──
  const live = document.createElement('div');
  live.setAttribute('aria-live', 'polite');
  // At the start corner of what contains it (since 1.44.4), so a long list
  // in a scrolling body gives the panel around no scroll range of its own.
  live.style.cssText = 'position:absolute;inset-block-start:0;inset-inline-start:0;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap';
  host.shadowRoot.appendChild(live);
  const messages = () => sortMessages(host);
  const say = text => {
    live.textContent = '';
    requestAnimationFrame(() => { live.textContent = text; });
  };

  // ── The ghost that follows the pointer ──
  const ghost = document.createElement('div');
  ghost.className = 'glass-sort__ghost';
  ghost.setAttribute('aria-hidden', 'true');
  ghost.popover = 'manual';
  host.shadowRoot.appendChild(ghost);

  const labelOf = item => item.label || item.title || item.textContent.replace(/\s+/g, ' ').trim();
  const draggable = item => item && !item.hasAttribute('no-drag');
  const handleOf = item => item.querySelector(':scope > [slot="handle"]');
  /**
   * The host a container belongs to: a list or a tree of the group, the
   * container itself or the one around it. The keyboard's place may lie in
   * another list of the group (since 1.42.0).
   */
  const ownerOf = container => members(host).find(h => h === container && h._sortAdapter)
    ?? members(host).find(h => h._sortAdapter?.owns(container)) ?? host;
  const adapterOf = container => ownerOf(container)._sortAdapter;
  /** A list that is folded: it has a place at its end only. */
  const folded = container => Boolean(container._sortAdapter?.zone && container._sortAdapter.folded());
  /** The lists of the group that can be seen; none for a tree. */
  const lists = () => members(host).filter(h => h.localName === host.localName && h._sortAdapter?.zone && h._sortAdapter.shown());
  /** A list that takes an item as a whole, also while it has rows (since 1.43.0). */
  const whole = container => Boolean(container._sortAdapter?.zone && container._sortAdapter.whole?.());
  /** A list with one place only: folded, or whole. */
  const single = container => folded(container) || whole(container);
  const positionIn = (container, item) => {
    const list = adapterOf(container).childrenOf(container);
    return { position: list.indexOf(item) + 1, size: list.length };
  };

  /** Keeps the focusable parts of the items announced as sortable. */
  const sync = () => {
    if (drag && !drag.item.isConnected) cancel();            // the page took it away
    const m = messages();
    for (const item of adapter.items()) {
      adapter.mark?.(item, draggable(item) ? m : null);
      const handle = handleOf(item);
      if (handle) handle.style.touchAction = 'none';          // a finger on the handle drags at once
    }
  };

  // ── Targets ──
  const hostOfItem = item => members(host).find(h => h._sortAdapter?.owns(item));

  /**
   * The roots to ask what lies under the pointer: the document, or the
   * shadow root a list or a tree sits in. document.elementsFromPoint()
   * stops at a shadow host and never returns the items inside; until
   * 1.34.0 a drag in a list in a shadow root found no target at all.
   */
  const roots = () => [...new Set([host, ...members(host).filter(h => h._sortAdapter)].map(h => h.getRootNode()))]
    .filter(root => typeof root.elementsFromPoint === 'function');

  /**
   * Whether the items of a container stand side by side — tiles in a
   * grid, a row of them — so before and after lie on the horizontal axis.
   * Asked of the container, not of one item, so the lone tile of a last
   * row sorts as its neighbours do; kept for the drag while the number of
   * items stays.
   */
  const flowsInline = (a, container) => {
    const items = a.childrenOf(container);
    const known = drag.inline.get(container);
    if (known && known.count === items.length) return known.inline;
    const boxes = items.map(i => a.rowOf(i)?.getBoundingClientRect()).filter(r => r && r.width && r.height);
    let inline = false;
    for (let i = 1; i < boxes.length && !inline; i++) {
      inline = boxes[i].top < boxes[i - 1].bottom - 1 && boxes[i].bottom > boxes[i - 1].top + 1;
    }
    drag.inline.set(container, { count: items.length, inline });
    return inline;
  };

  /**
   * A list of the group under the pointer where no item is (since 1.42.0):
   * folded or empty, it takes the item as a whole, at its end; on the
   * header of an open one the item goes before its first.
   */
  const listTarget = (list, x, y) => {
    const a = list._sortAdapter;
    // The list the item comes from takes it back as no move.
    if (list === host && whole(list)) return null;
    const zone = a.zone();
    if (zone) return { kind: 'list', host: list, item: null, container: list, el: zone, position: 'inside', folded: a.folded(), whole: whole(list) };
    const r = a.head()?.getBoundingClientRect();
    if (!r || x < r.left || x > r.right || y < r.top || y > r.bottom) return null;
    const first = a.items()[0];
    if (!first || first === drag.item) return null;
    return { kind: 'item', host: list, item: first, el: a.rowOf(first), inline: flowsInline(a, list), position: 'before' };
  };

  /** What lies under the pointer: an item of a member, a list of the group, or a crumb. */
  const targetAt = (x, y) => {
    for (const crumbs of members(host)) {
      if (crumbs.localName !== 'glk-breadcrumbs') continue;
      const hit = crumbs._dropTargetAt(x, y);
      // The current crumb stands for the level a list shows: its own.
      if (hit && !(hit.current && host.localName === 'glk-list')) return { kind: 'crumb', host: crumbs, ...hit, position: 'inside' };
    }
    for (const root of roots()) {
      for (const el of root.elementsFromPoint(x, y)) {
        // The list itself: its header, or the body of an empty one.
        if (el._sortAdapter?.zone && el.localName === host.localName && members(host).includes(el)) {
          const hit = listTarget(el, x, y);
          if (hit) return hit;
          continue;
        }
        if (!el.localName.endsWith('-item')) continue;
        const owner = hostOfItem(el);
        if (!owner || el.localName !== drag.item.localName) continue;
        // An item of a list that takes items as a whole stands for its list.
        if (whole(owner)) return listTarget(owner, x, y);
        if (el === drag.item || drag.item.contains(el)) return null;
        const a = owner._sortAdapter;
        const row = a.rowOf(el);
        const r = row.getBoundingClientRect();
        const inline = flowsInline(a, a.containerOf(el));
        const rtl = inline && getComputedStyle(row).direction === 'rtl';
        const rel = inline ? (rtl ? r.right - x : x - r.left) / r.width : (y - r.top) / r.height;
        if (rel > 1) continue;                      // below its row: a child of it is hit next
        const inside = a.canContain(el) && rel > 0.25 && rel < 0.75;
        return { kind: 'item', host: owner, item: el, el: row, inline, position: inside ? 'inside' : rel < 0.5 ? 'before' : 'after' };
      }
    }
    return null;
  };

  /** Where a target puts the item: { container, index } (null for a crumb). */
  const destination = (target, item) => {
    if (!target) return null;
    if (target.kind === 'crumb') return { container: target.item, index: null };
    const a = target.host._sortAdapter;
    if (target.kind === 'list') {
      // Into a list that keeps its own order: no place in it (since 1.43.0).
      return { container: target.container, index: target.whole ? null : a.childrenOf(target.container).filter(i => i !== item).length };
    }
    if (target.position === 'inside') {
      const list = a.childrenOf(target.item).filter(i => i !== item);
      return { container: target.item, index: list.length };
    }
    const container = a.containerOf(target.item);
    const list = a.childrenOf(container).filter(i => i !== item);
    const at = list.indexOf(target.item);
    return { container, index: target.position === 'after' ? at + 1 : at };
  };

  let zoneMark = null;          // a list marked as a whole
  const clearMarks = () => {
    zoneMark?.classList.remove('is-sort-inside', 'is-sort-refused');
    zoneMark = null;
    for (const h of members(host)) {
      if (h.localName === 'glk-breadcrumbs') { h._markDrop(null); h._hoverOverflow(false); continue; }
      for (const item of h._sortAdapter?.items() ?? []) {
        h._sortAdapter.rowOf(item)?.classList.remove('is-sort-before', 'is-sort-after', 'is-sort-inside', 'is-sort-refused', 'is-sort-inline');
      }
    }
  };

  const mark = (target, refused) => {
    clearMarks();
    if (!target) return;
    if (target.kind === 'crumb') {
      if (target.overflow) target.host._hoverOverflow(true);
      else target.host._markDrop(target.el, refused ? 'refused' : 'target');
      return;
    }
    if (target.kind === 'list') zoneMark = target.el;
    target.el.classList.add(`is-sort-${target.position}`);
    if (target.inline && target.position !== 'inside') target.el.classList.add('is-sort-inline');
    if (refused) target.el.classList.add('is-sort-refused');
  };

  /** A new target: glk-sort-over, marks, a container that opens after a while. */
  const aim = target => {
    const same = (a, b) => a?.item === b?.item && a?.el === b?.el && a?.position === b?.position;
    if (same(target, drag.target)) return;
    drag.target = target;
    // container (since 1.42.0): where the item would land — a list taking
    // it as a whole has no target item to tell.
    drag.refused = Boolean(target && !target.overflow
      && !host.emit('glk-sort-over', {
        item: drag.item, target: target.item ?? null, position: target.position,
        container: destination(target, drag.item)?.container ?? null, via: drag.via,
      }, { cancelable: true }));
    mark(target, drag.refused);
    clearTimeout(openTimer);
    if (target?.kind === 'item' && target.position === 'inside') {
      openTimer = setTimeout(() => target.host._sortAdapter.open?.(target.item), OPEN_DELAY);
    } else if (target?.kind === 'list' && target.folded && drag.via !== 'keyboard') {
      // A folded list opens under a resting pointer; what lies there then is the target.
      openTimer = setTimeout(() => {
        target.host._sortAdapter.open?.(target.host);
        if (drag) aim(targetAt(drag.x, drag.y));
      }, OPEN_DELAY);
    }
  };

  // ── FLIP: the items glide from where they were to where they are ──
  const allItems = () => members(host).flatMap(h => h._sortAdapter?.items() ?? []);
  const measure = () => new Map(allItems().map(el => [el, el.getBoundingClientRect()]));
  const glide = before => {
    if (reducedMotion()) return;
    const cs = getComputedStyle(host);
    const duration = parseFloat(cs.getPropertyValue('--gl-sort-duration')) || 180;
    const easing = cs.getPropertyValue('--gl-sort-easing').trim() || 'ease-out';
    for (const el of allItems()) {
      const a = before.get(el);
      if (!a) continue;
      const b = el.getBoundingClientRect();
      const dx = a.left - b.left, dy = a.top - b.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) continue;
      el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration, easing });
    }
  };
  /** Cancelled glk-sort: the page renders the order, the glide follows it. */
  const glideOnNextChange = before => {
    const watched = members(host).filter(h => h._sortAdapter);
    const mo = new MutationObserver(() => {
      mo.disconnect();
      clearTimeout(timer);
      requestAnimationFrame(() => glide(before));
    });
    for (const h of watched) mo.observe(h, { childList: true, subtree: true });
    const timer = setTimeout(() => mo.disconnect(), 1500);
  };

  /**
   * glk-sort, then the move, unless cancelled. Back where it came from is
   * no move: glk-sort-cancel instead. Returns whether it was a move.
   */
  const commit = (item, target, to, via) => {
    const fromContainer = adapter.containerOf(item);
    const from = { container: fromContainer, index: adapter.childrenOf(fromContainer).indexOf(item) };
    if (to.container === from.container && to.index === from.index) {
      host.emit('glk-sort-cancel', { item, via });
      return false;
    }
    const detail = { item, from, to, target: target.item ?? null, position: target.position, via };
    const before = measure();
    if (!host.emit('glk-sort', detail, { cancelable: true })) { glideOnNextChange(before); return true; }
    if (target.kind === 'crumb') return true;                  // that level is the page's
    const a = target.host._sortAdapter;
    const list = a.childrenOf(to.container).filter(i => i !== item);
    if (a.insert(to.container, item, list[to.index] ?? null) === false) return true;
    if (to.container.localName?.endsWith('-item')) a.open?.(to.container);
    requestAnimationFrame(() => glide(before));
    return true;
  };

  // ── Pointer ──
  /** Empty lists of the group grow to targets while a drag is on (since 1.42.0). */
  const fill = on => { for (const h of members(host)) h._sortAdapter?.fill?.(on); };
  const startDrag = (item, via, x, y) => {
    const row = adapter.rowOf(item);
    const r = row.getBoundingClientRect();
    drag = { item, via, target: null, refused: false, grab: { x: x - r.left, y: y - r.top }, x, y, inline: new Map() };
    row.classList.add('is-sort-source');
    fill(true);
    if (via !== 'keyboard') {
      ghost.textContent = labelOf(item);
      ghost.style.width = `${Math.min(r.width, 360)}px`;
      ghost.showPopover();
      placeGhost();
      getSelection()?.removeAllRanges();
    }
    host.emit('glk-sort-start', { item, from: adapter.containerOf(item), via });
    window.addEventListener('touchmove', holdPage, { passive: false });
  };
  const placeGhost = () => {
    ghost.style.left = `${Math.round(drag.x - drag.grab.x)}px`;
    ghost.style.top = `${Math.round(drag.y - drag.grab.y)}px`;
  };
  const holdPage = e => { if (drag) e.preventDefault(); };     // a lifted item, not a scroll

  const autoScroll = () => {
    cancelAnimationFrame(scrollFrame);
    if (!drag || drag.via === 'keyboard') return;
    const scroller = scrollerOf(host);
    const page = scroller === document.scrollingElement;
    const top = page ? 0 : scroller.getBoundingClientRect().top;
    const bottom = page ? innerHeight : scroller.getBoundingClientRect().bottom;
    const v = drag.y < top + EDGE ? -1 : drag.y > bottom - EDGE ? 1 : 0;
    if (!v) return;
    scrollFrame = requestAnimationFrame(() => {
      scroller.scrollTop += v * 8;
      if (drag) { aim(targetAt(drag.x, drag.y)); autoScroll(); }
    });
  };

  const endDrag = () => {
    if (!drag) return;
    adapter.rowOf(drag.item)?.classList.remove('is-sort-source');
    clearMarks();
    fill(false);
    clearTimeout(openTimer);
    cancelAnimationFrame(scrollFrame);
    window.removeEventListener('touchmove', holdPage);
    drag = null;
  };

  const hideGhost = (to) => {
    if (!ghost.matches(':popover-open')) return;
    if (!to || reducedMotion()) { ghost.hidePopover(); return; }
    const g = ghost.getBoundingClientRect();
    const anim = ghost.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${to.left - g.left}px, ${to.top - g.top}px)`, opacity: 0.6 }],
      { duration: 160, easing: 'ease-out' });
    anim.onfinish = () => { if (ghost.matches(':popover-open')) ghost.hidePopover(); };
  };

  const cancel = () => {
    if (!drag) return;
    const item = drag.item;
    const container = adapter.containerOf(item);
    const { position, size } = positionIn(container, item);
    host.emit('glk-sort-cancel', { item, via: drag.via });
    const keyboard = drag.via === 'keyboard';
    if (keyboard) say(messages().cancelled({ label: labelOf(item), position, size }));
    hideGhost(null);
    endDrag();
    if (keyboard) show(adapter.rowOf(item));                 // back where the focus is
  };

  const down = e => {
    if (drag || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const path = e.composedPath();
    const item = path.find(n => n.localName?.endsWith('-item') && adapter.owns(n));
    if (!draggable(item)) return;
    const handle = handleOf(item);
    if (handle && !path.includes(handle)) return;               // with a handle, only the handle
    if (path.some(n => n.matches?.('input, textarea, select, [contenteditable]'))) return;
    press = { item, id: e.pointerId, x: e.clientX, y: e.clientY, touch: e.pointerType === 'touch', onHandle: Boolean(handle) };
    if (press.touch && !press.onHandle) {
      clearTimeout(pressTimer);
      pressTimer = setTimeout(() => {
        if (!press) return;
        startDrag(press.item, 'touch', press.x, press.y);
        navigator.vibrate?.(10);
      }, LONG_PRESS);
    }
  };
  const move = e => {
    if (press && e.pointerId === press.id && !drag) {
      const far = Math.hypot(e.clientX - press.x, e.clientY - press.y) > DRAG_START;
      if (press.touch && !press.onHandle) {
        if (far) { clearTimeout(pressTimer); press = null; }   // a swipe: the page scrolls
        return;
      }
      if (!far) return;
      startDrag(press.item, press.touch ? 'touch' : 'mouse', press.x, press.y);
    }
    if (!drag || drag.via === 'keyboard' || (press && e.pointerId !== press.id)) return;
    drag.x = e.clientX;
    drag.y = e.clientY;
    placeGhost();
    aim(targetAt(drag.x, drag.y));
    autoScroll();
  };
  const up = e => {
    clearTimeout(pressTimer);
    if (!press || e.pointerId !== press.id) return;
    press = null;
    if (!drag || drag.via === 'keyboard') return;
    eatClick = true;
    setTimeout(() => { eatClick = false; }, 400);
    if (e.type === 'pointercancel') { cancel(); return; }
    const { item, target, refused, via } = drag;
    const to = destination(target, item);
    if (!target || refused || !to || target.overflow) { cancel(); return; }
    endDrag();
    commit(item, target, to, via);
    // It glides to the item's row — into a folded list, to its header; one
    // the page took away or put out of sight leaves no place to go.
    const row = item.isConnected ? adapter.rowOf(item)?.getBoundingClientRect() : null;
    const land = row?.width ? row : target.kind === 'list' && target.el.isConnected ? target.el.getBoundingClientRect() : null;
    hideGhost(land?.width ? land : null);
  };
  const click = e => { if (eatClick) { eatClick = false; e.stopPropagation(); e.preventDefault(); } };
  const escape = e => { if (e.key === 'Escape' && drag && drag.via !== 'keyboard') { e.preventDefault(); cancel(); } };
  // A held mouse selects no text and drags no link or image of its own.
  const still = e => { if (press || (drag && drag.via !== 'keyboard')) e.preventDefault(); };

  host.addEventListener('pointerdown', down);
  document.addEventListener('selectstart', still);
  host.addEventListener('dragstart', still);
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', up);
  host.addEventListener('click', click, true);
  document.addEventListener('keydown', escape, true);

  // ── Keyboard ──
  /** The keyboard's place: a container and an index in it, without the item. */
  const kbTarget = () => {
    const { container, index } = drag.kb;
    if (container.localName === 'glk-breadcrumb') {
      const crumbs = members(host).find(h => h.localName === 'glk-breadcrumbs' && h._entries?.some(x => x.item === container));
      const entry = crumbs?._entries.find(x => x.item === container);
      return entry ? { kind: 'crumb', host: crumbs, item: container, el: entry.el, position: 'inside' } : null;
    }
    const owner = ownerOf(container);
    const a = owner._sortAdapter;
    // A list that takes the item as a whole (since 1.42.0): folded, or empty.
    const zone = container === owner && a.zone?.();
    if (zone && container === host && whole(container)) return null;      // home: no move
    if (zone) return { kind: 'list', host: owner, item: null, container, el: zone, position: 'inside', folded: a.folded(), whole: whole(container) };
    const list = a.childrenOf(container).filter(i => i !== drag.item);
    if (list.length === 0) return container === owner ? null : { kind: 'item', host: owner, item: container, el: a.rowOf(container), position: 'inside' };
    const inline = flowsInline(a, container);
    return index < list.length
      ? { kind: 'item', host: owner, item: list[index], el: a.rowOf(list[index]), inline, position: 'before' }
      : { kind: 'item', host: owner, item: list[list.length - 1], el: a.rowOf(list[list.length - 1]), inline, position: 'after' };
  };
  /**
   * The list on that side of the screen, 1 right and -1 left (since
   * 1.46.1): of those that lie wholly beside the current one, first those
   * at its height, then the nearest column; of several in that column, one
   * below the other, the one next to the item's place.
   */
  const beside = (list, side) => {
    const box = el => el.getBoundingClientRect();
    const from = box(list), at = box(drag.target?.kind === 'item' ? drag.target.el : adapter.rowOf(drag.item));
    const gap = r => (side > 0 ? r.left - from.right : from.left - r.right);
    const off = r => Math.max(0, r.top - at.bottom, at.top - r.bottom);
    let found = lists().filter(h => h !== list).map(h => ({ h, r: box(h) })).filter(({ r }) => r.width && gap(r) > -2);
    const level = found.filter(({ r }) => r.top < from.bottom && r.bottom > from.top);
    if (level.length) found = level;
    const near = found.reduce((a, b) => (a && gap(a.r) <= gap(b.r) ? a : b), null);
    return found.filter(({ r }) => r.left < near.r.right && r.right > near.r.left)
      .sort((a, b) => off(a.r) - off(b.r) || gap(a.r) - gap(b.r))[0]?.h ?? null;
  };
  /**
   * The keyboard's place comes into view (since 1.46.1): the row its line
   * stands at, or the item's own at home. Of a list lit as a whole the row
   * at the item's height, not the list: a column higher than the screen
   * would scroll to its start.
   */
  const reveal = () => {
    const { target, item, kb } = drag;
    const rows = target?.whole ? target.host._sortAdapter.items() : [];
    const el = rows.length ? target.host._sortAdapter.rowOf(rows[Math.min(kb.line, rows.length - 1)]) : target?.el ?? adapter.rowOf(item);
    show(el);
  };
  /** The place, said; into another list by name (since 1.42.0, also back home). */
  const announcePlace = (crossed = false) => {
    const { container, index } = drag.kb;
    const m = messages();
    if (container.localName === 'glk-breadcrumb') { say(m.onto({ container: labelOf(container) })); return; }
    const a = adapterOf(container);
    // A list that keeps its own order has no position to say (since 1.43.0).
    if (whole(container)) {
      if (container === host) { say(m.moved(positionIn(container, drag.item))); return; }
      say(m.onto({ container: a.nameOf(container) }));
      return;
    }
    const size = a.childrenOf(container).filter(i => i !== drag.item).length + 1;
    const where = { position: index + 1, size };
    say(container === drag.kb.home && !crossed ? m.moved(where) : m.into({ ...where, container: a.nameOf(container) }));
  };

  const keydown = (e, item) => {
    if (!drag) {
      if (e.key !== ' ' || !draggable(item)) return false;
      // Space on the item itself, or on a handle that takes the focus; a
      // handle limits only where a pointer starts, so one that cannot take
      // the focus (an <svg>) still leaves the keyboard a way.
      const handle = handleOf(item);
      const path = e.composedPath();
      if (!(handle && path.includes(handle)) && path[0] !== adapter.focusOf(item)) return false;
      e.preventDefault();
      const container = adapter.containerOf(item);
      startDrag(item, 'keyboard', 0, 0);
      ghost.hidePopover();                                    // the line shows the place
      const index = adapter.childrenOf(container).indexOf(item);
      drag.kb = { container, index, home: container, line: index };
      const { position, size } = positionIn(container, item);
      say(messages().pickedUp({ label: labelOf(item), position, size, container: adapter.nameOf(container) }));
      aim(kbTarget());
      return true;
    }
    if (drag.via !== 'keyboard') return false;
    const kb = drag.kb;
    const list = () => adapterOf(kb.container).childrenOf(kb.container).filter(i => i !== drag.item);
    const rtl = getComputedStyle(host).direction === 'rtl';
    const key = e.key === 'ArrowRight' ? (rtl ? 'out' : 'in') : e.key === 'ArrowLeft' ? (rtl ? 'in' : 'out') : e.key;
    if (kb.container.localName === 'glk-breadcrumb' && ['ArrowUp', 'ArrowDown', 'Home', 'End', 'in', 'out'].includes(key)) {
      e.preventDefault();
      if (key !== 'in') return true;
      kb.container = kb.home;                                 // back down into the list
      kb.index = kb.line = adapter.childrenOf(kb.home).indexOf(drag.item);
      aim(kbTarget());
      reveal();
      announcePlace();
      return true;
    }
    /**
     * Past the first or the last place, into the list before or after
     * (since 1.42.0): the lists of the group that can be seen, in document
     * order — from above at the start of an open one, from below at its
     * end; a folded one has its end only.
     */
    let crossed = false, aside = false;
    const cross = dir => {
      const all = lists().sort(byDocument);
      const at = all.indexOf(kb.container);
      const next = at < 0 ? null : all[at + dir];
      if (!next) return;
      kb.container = next;
      kb.index = dir > 0 && !single(next) ? 0 : list().length;
      crossed = true;
    };
    /**
     * ArrowRight and ArrowLeft without a level to go to (since 1.46.1):
     * from tile to tile, else into the list on that side, at the place the
     * item had last (kb.line), or at its end where it is shorter. At the
     * edge the place is said again. Not for a tree: false.
     */
    const sideways = () => {
      const here = ownerOf(kb.container), a = here._sortAdapter;
      if (!a.zone) return false;
      const step = kb.index + (key === 'in' ? 1 : -1);
      const tiles = here === kb.container && !single(here) && flowsInline(a, here);
      if (tiles && step >= 0 && step <= list().length) { kb.index = step; return true; }
      const next = beside(here, e.key === 'ArrowRight' ? 1 : -1);
      if (next) {
        kb.container = next;
        kb.index = single(next) ? list().length : Math.min(kb.line, list().length);
        crossed = aside = true;
      }
      return true;
    };
    switch (key) {
      case 'ArrowUp':
        if (kb.index > 0 && !single(kb.container)) kb.index -= 1;
        else cross(-1);
        break;
      case 'ArrowDown':
        if (kb.index < list().length && !single(kb.container)) kb.index += 1;
        else cross(1);
        break;
      case 'Home': if (!single(kb.container)) kb.index = 0; break;
      case 'End': if (!single(kb.container)) kb.index = list().length; break;
      case 'in': {
        const above = single(kb.container) ? null : list()[kb.index - 1];
        const a = adapterOf(kb.container);
        if (!above || !a.canContain(above)) {
          if (sideways()) break;
          e.preventDefault();
          return true;
        }
        kb.container = above;
        kb.index = a.childrenOf(above).filter(i => i !== drag.item).length;
        a.open?.(above);
        break;
      }
      case 'out': {
        if (kb.container === ownerOf(kb.container)) {
          // The top of a list: the level above is the crumb before the current one.
          const crumbs = members(host).find(h => h.localName === 'glk-breadcrumbs');
          const parent = crumbs?._parentTarget;
          if (!parent) {
            if (sideways()) break;
            e.preventDefault();
            return true;
          }
          kb.container = parent.item;
          kb.index = null;
          break;
        }
        const outer = adapterOf(kb.container).containerOf(kb.container);
        kb.index = adapterOf(outer).childrenOf(outer).filter(i => i !== drag.item).indexOf(kb.container) + 1;
        kb.container = outer;
        break;
      }
      case ' ': {
        e.preventDefault();
        const { item: it, target, refused } = drag;
        const to = destination(target, it);
        if (!target || refused || !to) { cancel(); return true; }
        endDrag();
        const moved = commit(it, target, to, 'keyboard');
        // Into a folded list: it opens, and the item keeps the focus.
        if (moved && target.kind === 'list' && target.folded) target.host._sortAdapter.open?.(target.host);
        if (moved) say(messages().dropped({ label: labelOf(it) }));
        else {
          const { position, size } = positionIn(adapter.containerOf(it), it);
          say(messages().cancelled({ label: labelOf(it), position, size }));
        }
        requestAnimationFrame(() => adapter.focusOf(it)?.focus?.());
        return true;
      }
      case 'Escape':
        e.preventDefault();
        cancel();
        return true;
      case 'Tab':
        cancel();
        return true;                                          // the focus moves on
      default:
        return false;
    }
    e.preventDefault();
    // The place to keep on the way to other lists: the last one of its own.
    if (!aside && kb.container === ownerOf(kb.container) && !single(kb.container)) kb.line = kb.index;
    aim(kbTarget());
    reveal();
    announcePlace(crossed);
    return true;
  };

  sync();

  return {
    keydown,
    sync,
    get dragging() { return Boolean(drag) || eatClick; },
    destroy() {
      if (drag) cancel();
      leave();
      host.removeEventListener('pointerdown', down);
      document.removeEventListener('selectstart', still);
      host.removeEventListener('dragstart', still);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      host.removeEventListener('click', click, true);
      document.removeEventListener('keydown', escape, true);
      clearTimeout(pressTimer);
      for (const item of adapter.items()) adapter.mark?.(item, null);
      live.remove();
      ghost.remove();
      delete host._sortAdapter;
    },
  };
}

export { attachSortable as a, joinGroup as j, sortMessages as s };

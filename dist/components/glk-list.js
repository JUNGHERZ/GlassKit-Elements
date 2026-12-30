import { GlkElement } from './base.js';
import { a as attachSortable, s as sortMessages } from './shared/sortable-CTftcgRC.js';
import { k as keepFocus } from './shared/keep-focus-G4BvcQC6.js';
import { s as setText } from './shared/patch-DwCYIpay.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';
import './haptics.js';

// sortable (since 1.32.0): the items can be reordered by mouse, touch and
// keyboard; lists with the same group exchange items, and drop them onto
// breadcrumbs of that group. See sortable.js for the events. An item with `container` takes a
// dropped item inside it (a submenu): that level is not in this list, so
// the page moves it. `messages` words the announcements, setWords() for
// every list and tree of a language (sort, since 1.45.0).
//
// Single items change in place (since 1.32.0): the page appends, removes,
// moves and updates items with the DOM's own methods, without rendering the
// list again; an item moves as the same element and the focus stays on it,
// or, where it went, goes to its neighbour. highlight() on an item flashes
// it.
//
// grid (since 1.34.0) lays the items out as tiles side by side, each a
// pane of glass of its own (GlassKit's .glass-list--grid and
// .glass-list__item--tile): components, apps, choices. Sorted, they move
// on the horizontal axis, and an item with `container` takes one dropped
// in its middle. handle="start" (since 1.34.0) puts the handle of every
// item before its icon; an item's own handle attribute wins.
//
// collapsible (since 1.42.0) makes the header a button that folds the list
// — GlassKit's .glass-list__fold, with a chevron and, at its end,
// .glass-list__count: the number of items, or the count the page sets (a
// list that loads its rows later knows their number before it has them;
// count="" shows none).
// collapsed folds it. A press on the header toggles it and emits
// glk-toggle { collapsed }; so does a drag that opens it. Folded, the items
// stay in the DOM, out of sight and out of the tab order; the focus in a
// list that folds goes to its header.
//
// Sorted (since 1.42.0), the lists of a group take an item where no item
// can: an empty list on its body and its header, and a folded one on its
// header, both at their end; the header of an open list takes it before
// its first item. A folded list opens when the pointer rests on it during
// a drag. The keyboard goes on from list to list: ArrowDown past the last
// place into the next list of the group, ArrowUp before the first into the
// one before it — into a folded one at its end, and the drop opens it.
// ArrowRight and ArrowLeft lead into the list on that side of the screen
// (since 1.46.1).
//
// cards (since 1.43.0) makes every row a pane of glass of its own, with a
// gap between them, keeping the row's layout — GlassKit's
// .glass-list--cards and .glass-list__item--card; a chosen row wears a
// ring in the accent colour. A column of choices that each need a
// sentence.
//
// stack-below (since 1.43.0), a width such as "400px": below it — the
// list's own width, measured — the trailing content of every row moves
// under its text, GlassKit's .glass-list__item--stacked, where it kept its
// width and cut the title to nothing.
//
// drop="list" (since 1.43.0), with sortable and a group: the list takes a
// dragged item as a whole, also while it has rows — a column of a board
// whose order the page keeps. It lights up wherever the item is over it,
// with no line between rows; glk-sort says to: { container: the list,
// index: null } and target null. Not cancelled, the item goes to its end
// and the page puts it where its order says; cancelled, it stays where it
// came from. Its own items cannot land in it again; the keyboard goes on
// from list to list, past such a list in one step. drop-label words what
// the drop does ("Set to Done"), shown in the lit list: since 1.47.0 at the
// top edge of what is in sight of it, under its header, on as many lines as
// it needs (GlassKit's .glass-list__drop), and the dragged item's ghost
// makes way for it.
//
// An item with selected (since 1.47.0) gives every row of the list the shape
// of its pill for hover, press and the keyboard's ring: the list looks for
// one and marks its rows, .glass-list__item--pill, as no rule reaches from
// the chosen row to the others across their shadow roots. Not in cards and
// tiles. pill (since 1.50.0, #133) does it without one: a navigation in
// groups is a list each, and only one of them holds the chosen row.
//
// Items with a <glk-swipe-action> uncover it when they are swiped (since
// 1.51.0, #134), see <glk-list-item>. mouse and actions="menu" here hold for
// all of them, and so does menu="<id>" (since 1.52.0): one <glk-menu> of the
// page's own that every row opens, on a right click, on the context menu key
// and under a finger that rests on it; its source is the row. Meanwhile the
// other rows step back.
//
// Attributes: flush, bare, header, sortable, group, handle, grid,
//             collapsible, collapsed, count; since 1.43.0 cards,
//             stack-below, drop, drop-label; since 1.50.0 pill; since
//             1.51.0 mouse, actions (menu); since 1.52.0 menu
// Parts:      header, list, fold (the header's button), count, drop-label
// Events:     glk-toggle { collapsed } (since 1.42.0); glk-sort-start,
//             glk-sort-over, glk-sort, glk-sort-cancel (see sortable.js)

const CHEVRON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

/** Whether node lies in host, through shadow roots. */
const within = (node, host) => {
  for (let n = node; n; n = n.parentNode || n.host) if (n === host) return true;
  return false;
};

class GlkList extends GlkElement {
  static get observedAttributes() {
    return ['flush', 'bare', 'header', 'sortable', 'group', 'handle', 'grid', 'collapsible', 'collapsed', 'count', 'cards', 'stack-below', 'drop', 'drop-label', 'pill', 'menu'];
  }

  render() {
    // Optional section header — sits before the <ul>.
    this._header = this.createElement('div', ['glass-list__section-header'], { part: 'header' });
    this._wrapper.appendChild(this._header);

    this._ul = this.createElement('ul', ['glass-list'], { part: 'list', id: 'list' });
    if (this.getBoolAttr('flush')) this._ul.classList.add('glass-list--flush');
    if (this.getBoolAttr('bare')) this._ul.classList.add('glass-list--bare');
    if (this.getBoolAttr('grid')) this._ul.classList.add('glass-list--grid');
    this._ul.classList.toggle('glass-list--cards', this._cards());
    this._ul.classList.toggle('glass-list--pill', this.pill);
    this._ul.appendChild(document.createElement('slot'));
    this._wrapper.appendChild(this._ul);
    this._applyHeader();
    this._applyDropLabel();
  }

  /** Cards: a pane of glass per row; tiles win where both are set. */
  _cards() { return this.getBoolAttr('cards') && !this.getBoolAttr('grid'); }

  /** The list takes a dragged item as a whole (drop="list", since 1.43.0). */
  _dropsWhole() { return this.getAttribute('drop') === 'list'; }

  _applyDropLabel() {
    const label = this.getAttribute('drop-label');
    if (!label) { this._drop?.remove(); return; }
    // The announcements say it for assistive technology.
    if (!this._drop) {
      this._drop = this.createElement('li', ['glass-list__drop'], { 'aria-hidden': 'true' });
      this._drop.appendChild(this.createElement('span', ['glass-list__drop-label'], { part: 'drop-label' }));
    }
    this._drop.firstChild.textContent = label;
    if (!this._drop.isConnected) this._ul.prepend(this._drop);
  }

  /**
   * Whether an item is chosen, for the shape of all rows (since 1.47.0).
   * Asked once the page's turn is over: it takes selected from one item and
   * gives it to another.
   */
  _checkSelected() {
    if (this._selectedCheck) return;
    this._selectedCheck = true;
    queueMicrotask(() => {
      this._selectedCheck = false;
      const some = Boolean(this.querySelector(':scope > glk-list-item[selected]'));
      if (some === Boolean(this._someSelected)) return;
      this._someSelected = some;
      for (const item of this.querySelectorAll(':scope > glk-list-item')) item._applyTile?.();
    });
  }

  /** While the menu of a row is open under a finger, the others in sight step back (since 1.52.0). */
  _stepBack(row) {
    for (const item of this.querySelectorAll(':scope > glk-list-item')) {
      const box = row && item !== row ? item.getBoundingClientRect() : null;
      item._item?.classList.toggle('is-behind', Boolean(box) && box.bottom > 0 && box.top < innerHeight);
    }
  }

  /** stack-below: whether the list is narrower than that width (since 1.43.0). */
  _measureStack() {
    const raw = this.getAttribute('stack-below');
    let stacked = false;
    if (raw) {
      const probe = this._stackProbe ??= this.createElement('div', [], { 'aria-hidden': 'true', style: 'position:absolute;visibility:hidden;height:0;overflow:hidden' });
      if (!probe.isConnected) this._wrapper.appendChild(probe);
      probe.style.width = /^\d+(\.\d+)?$/.test(raw.trim()) ? `${raw.trim()}px` : raw;
      const limit = probe.getBoundingClientRect().width;
      const width = this._widthProbe?.getBoundingClientRect().width ?? this.getBoundingClientRect().width;
      stacked = width > 0 && limit > 0 && width < limit;
    }
    if (stacked === this._stacked) return;
    this._stacked = stacked;
    for (const item of this.querySelectorAll(':scope > glk-list-item')) item._applyTile?.();
  }

  /** The header: its text, or with collapsible a button that folds the list (since 1.42.0). */
  _applyHeader() {
    const text = this.header;
    if (this.collapsible) {
      if (!this._fold) {
        this._fold = this.createElement('button', ['glass-list__fold'], { type: 'button', part: 'fold', 'aria-controls': 'list' });
        this._fold.innerHTML = CHEVRON;
        this._foldText = document.createElement('span');
        this._count = this.createElement('span', ['glass-list__count'], { part: 'count' });
        this._fold.append(this._foldText, this._count);
        this._fold.addEventListener('click', () => this._toggle(!this.collapsed));
      }
      setText(this._foldText, text);
      if (this._fold.parentNode !== this._header) this._header.replaceChildren(this._fold);
      this._header.hidden = false;
    } else {
      this._header.textContent = text;
      this._header.hidden = !text;
    }
    this._applyFold();
    this._applyCount();
  }

  /** Folded: collapsible and collapsed. */
  _folded() { return this.collapsible && this.collapsed; }

  _applyFold() {
    const folded = this._folded();
    if (folded && !this._ul.hidden && this._fold?.isConnected) {
      // The focus in a list that folds goes to its header.
      let active = document.activeElement;
      while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
      if (active && active !== this._fold && within(active, this)) this._fold.focus();
    }
    this._ul.hidden = folded;
    this._fold?.setAttribute('aria-expanded', String(!folded));
  }

  /** The count on the header: the page's — an empty one hides it — or the number of items. */
  _applyCount() {
    if (!this._count) return;
    const text = this.getAttribute('count') ?? String(this._items().length);
    setText(this._count, text);
    this._count.hidden = !text;
  }

  /** Folds or opens the list as the user does: on its header, by a drag (since 1.42.0). */
  _toggle(collapsed) {
    if (!this.collapsible || collapsed === this.collapsed) return;
    this.collapsed = collapsed;
    this.emit('glk-toggle', { collapsed });
  }

  setupEvents() {
    this._syncLast();
    this._applyCount();
    this._checkSelected();
    // The items, and an item hidden or shown: the count follows (since 1.42.0).
    this._mutObserver = new MutationObserver((records) => {
      if (!records.some(r => (r.type === 'childList' ? r.target === this : r.target.parentElement === this))) return;
      this._syncLast();
      this._applyCount();
      this._checkSelected();
      this._sort?.sync();
    });
    this._mutObserver.observe(this, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
    this._onKeydown = (e) => {
      const item = e.composedPath().find(n => n.localName === 'glk-list-item' && n.parentElement === this);
      if (item) this._sort?.keydown(e, item);
    };
    this.addEventListener('keydown', this._onKeydown);
    this._keep = keepFocus(this, {
      isItem: (n) => n.localName === 'glk-list-item' && n.parentElement === this,
      focusOf: (item) => (item._item && item._item.tabIndex >= 0 ? item._item : null),
      shown: (item) => !item.hidden,
    });
    this._applySortable();
    this._applyStackObserver();
  }

  /**
   * stack-below watches the list's width, through a probe of no height:
   * stacked rows change the list's height, and an observer of the list
   * itself reported a loop in WebKit. Only a list with stack-below has it.
   */
  _applyStackObserver() {
    const on = this.hasAttribute('stack-below') && this.isConnected;
    if (on && !this._resize) {
      this._widthProbe ??= this.createElement('div', [], { 'aria-hidden': 'true', style: 'height:0;overflow:hidden' });
      if (!this._widthProbe.isConnected) this._wrapper.prepend(this._widthProbe);
      this._resize = new ResizeObserver(() => this._measureStack());
      this._resize.observe(this._widthProbe);
    } else if (!on && this._resize) {
      this._resize.disconnect();
      this._resize = null;
      this._widthProbe?.remove();
      this._stackProbe?.remove();
    }
    this._measureStack();
  }

  teardownEvents() {
    this._resize?.disconnect();
    this._resize = null;
    this._mutObserver?.disconnect();
    this._keep?.destroy();
    this._keep = null;
    this.removeEventListener('keydown', this._onKeydown);
    this._sort?.destroy();
    this._sort = null;
  }

  _items() {
    return [...this.children].filter(el => el.localName === 'glk-list-item' && !el.hidden);
  }

  _applySortable() {
    const on = this.getBoolAttr('sortable') && this.isConnected;
    if (on && !this._sort) {
      this._sort = attachSortable(this, {
        owns: (item) => item.localName === 'glk-list-item' && item.parentElement === this,
        items: () => this._items(),
        rowOf: (item) => item.shadowRoot?.querySelector('.glass-list__item'),
        focusOf: (item) => item.shadowRoot?.querySelector('.glass-list__item'),
        containerOf: () => this,
        childrenOf: (container) => (container === this ? this._items() : []),
        canContain: (item) => item.hasAttribute('container'),
        nameOf: (container) => (container === this ? this.header || this.getAttribute('aria-label') || sortMessages(this).list : container.title),
        // Into a container item: that level is elsewhere, the page moves it.
        insert: (container, item, ref) => (container === this ? this.insertBefore(item, ref) && undefined : false),
        mark: (item, messages) => item._setSortable?.(messages),
        // The list as a whole (since 1.42.0): folded, its header takes an
        // item; empty, its body, which grows while a drag is on.
        open: (container) => { if (container === this) this._toggle(false); },
        // drop="list" (since 1.43.0): the body also while it has rows.
        zone: () => (this._folded() ? this._fold : this._items().length && !this._dropsWhole() ? null : this._ul),
        whole: () => this._dropsWhole() && !this._folded(),
        head: () => (this._header.hidden ? null : this._header),
        folded: () => this._folded(),
        fill: (on) => this._ul.classList.toggle('is-sort-empty', on && !this._items().length),
        shown: () => (this._folded() ? this._fold : this._ul).checkVisibility?.() ?? true,
      });
    } else if (!on && this._sort) {
      this._sort.destroy();
      this._sort = null;
    }
  }

  _syncLast() {
    const items = this.querySelectorAll(':scope > glk-list-item');
    const lastIndex = items.length - 1;
    items.forEach((item, i) => {
      if (i === lastIndex) item.setAttribute('data-last', '');
      else item.removeAttribute('data-last');
    });
  }

  onAttributeChanged(name) {
    if (!this._ul) return;
    switch (name) {
      case 'flush':
        this._ul.classList.toggle('glass-list--flush', this.getBoolAttr('flush'));
        break;
      case 'bare':
        this._ul.classList.toggle('glass-list--bare', this.getBoolAttr('bare'));
        break;
      case 'sortable':
        this._applySortable();
        break;
      case 'handle':
        for (const item of this.querySelectorAll(':scope > glk-list-item')) item._applyHandle?.();
        break;
      case 'grid':
      case 'cards':
        this._ul.classList.toggle('glass-list--grid', this.getBoolAttr('grid'));
        this._ul.classList.toggle('glass-list--cards', this._cards());
        for (const item of this.querySelectorAll(':scope > glk-list-item')) item._applyTile?.();
        break;
      case 'pill':
        this._ul.classList.toggle('glass-list--pill', this.pill);
        for (const item of this.querySelectorAll(':scope > glk-list-item')) item._applyTile?.();
        break;
      case 'menu':
        for (const item of this.querySelectorAll(':scope > glk-list-item')) item._applySwipe?.();
        break;
      case 'stack-below':
        this._applyStackObserver();
        break;
      case 'drop-label':
        this._applyDropLabel();
        break;
      case 'group':
        // A new group: join it afresh.
        if (this._sort) { this._sort.destroy(); this._sort = null; this._applySortable(); }
        break;
      case 'header':
      case 'collapsible':
        this._applyHeader();
        break;
      case 'collapsed':
        this._applyFold();
        break;
      case 'count':
        this._applyCount();
        break;
    }
  }

  get flush() { return this.getBoolAttr('flush'); }
  set flush(v) { this.setBoolAttr('flush', v); }

  get bare() { return this.getBoolAttr('bare'); }
  set bare(v) { this.setBoolAttr('bare', v); }

  get grid() { return this.getBoolAttr('grid'); }
  set grid(v) { this.setBoolAttr('grid', v); }

  /** Every row a pane of glass of its own (since 1.43.0). */
  get cards() { return this.getBoolAttr('cards'); }
  set cards(v) { this.setBoolAttr('cards', v); }

  /** Hover, press and the keyboard's ring have the shape of the chosen pill, without a chosen row too (since 1.50.0). */
  get pill() { return this.getBoolAttr('pill'); }
  set pill(v) { this.setBoolAttr('pill', v); }

  /** The width below which the rows stack their trailing content (since 1.43.0), or null. */
  get stackBelow() { return this.getAttribute('stack-below'); }
  set stackBelow(v) { if (v) this.setAttribute('stack-below', String(v)); else this.removeAttribute('stack-below'); }

  /** Whether the rows are stacked now (since 1.43.0). */
  get stacked() { return Boolean(this._stacked); }

  /** "list": a dragged item lands in the list as a whole (since 1.43.0); null otherwise. */
  get drop() { return this._dropsWhole() ? 'list' : null; }
  set drop(v) { if (v === 'list') this.setAttribute('drop', 'list'); else this.removeAttribute('drop'); }

  /** What a drop into the list does, shown while it is the target (since 1.43.0). */
  get dropLabel() { return this.getAttribute('drop-label'); }
  set dropLabel(v) { if (v) this.setAttribute('drop-label', v); else this.removeAttribute('drop-label'); }

  get sortable() { return this.getBoolAttr('sortable'); }
  set sortable(v) { this.setBoolAttr('sortable', v); }

  /** Where the items' handles stand, unless an item says otherwise: "start" or "end". */
  get handle() { return this.getAttribute('handle') === 'start' ? 'start' : 'end'; }
  set handle(v) {
    if (v === 'start' || v === 'end') this.setAttribute('handle', v);
    else this.removeAttribute('handle');
  }

  _wordsChanged() { this._sort?.sync(); }

  /** The texts of the announcements, over the page's words (see sortMessages); the items take them at once. */
  get messages() { return this._messages ?? null; }
  set messages(v) {
    this._messages = v || null;
    this._sort?.sync();
  }

  /** Whether all items are swiped with a mouse too (since 1.51.0). Not while the list sorts: there the mouse drags. */
  get mouse() { return this.getBoolAttr('mouse'); }
  set mouse(v) { this.setBoolAttr('mouse', v); }

  /** "menu" (since 1.51.0): the swipe actions of all items lie in a menu as well. */
  get actions() { return this.getAttribute('actions') === 'menu' ? 'menu' : null; }
  set actions(v) { if (v === 'menu') this.setAttribute('actions', 'menu'); else this.removeAttribute('actions'); }

  /** The id of the <glk-menu> that every row opens (since 1.52.0). */
  get menu() { return this.getAttribute('menu') || ''; }
  set menu(v) { if (v) this.setAttribute('menu', v); else this.removeAttribute('menu'); }

  get group() { return this.getAttribute('group') || ''; }
  set group(v) {
    if (v) this.setAttribute('group', v);
    else this.removeAttribute('group');
  }

  get header() { return this.getAttribute('header') || ''; }
  set header(v) {
    if (v) this.setAttribute('header', v);
    else this.removeAttribute('header');
  }

  /** The header folds the list (since 1.42.0). */
  get collapsible() { return this.getBoolAttr('collapsible'); }
  set collapsible(v) { this.setBoolAttr('collapsible', v); }

  /** Folded, with collapsible (since 1.42.0). Set by the page, no glk-toggle. */
  get collapsed() { return this.getBoolAttr('collapsed'); }
  set collapsed(v) { this.setBoolAttr('collapsed', v); }

  /** The count on the header (since 1.42.0); null shows the number of items, '' none. */
  get count() { return this.getAttribute('count'); }
  set count(v) {
    if (v === null || v === undefined) this.removeAttribute('count');
    else this.setAttribute('count', String(v));
  }
}

customElements.define('glk-list', GlkList);

export { GlkList };

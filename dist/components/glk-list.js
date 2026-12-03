import { GlkElement } from './base.js';
import { a as attachSortable } from './shared/sortable-DygGgqW4.js';
import { k as keepFocus } from './shared/keep-focus-G4BvcQC6.js';
import '@jungherz-de/glasskit/glasskit-styles.js';

// sortable (since 1.32.0): the items can be reordered by mouse, touch and
// keyboard; lists with the same group exchange items, and drop them onto
// breadcrumbs of that group. See sortable.js for the events. An item with `container` takes a
// dropped item inside it (a submenu): that level is not in this list, so
// the page moves it. `messages` translates the announcements.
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
//
// Attributes: flush, bare, header, sortable, group, handle, grid,
//             collapsible, collapsed, count
// Parts:      header, list, fold (the header's button), count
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
    return ['flush', 'bare', 'header', 'sortable', 'group', 'handle', 'grid', 'collapsible', 'collapsed', 'count'];
  }

  render() {
    // Optional section header — sits before the <ul>.
    this._header = this.createElement('div', ['glass-list__section-header'], { part: 'header' });
    this._wrapper.appendChild(this._header);

    this._ul = this.createElement('ul', ['glass-list'], { part: 'list', id: 'list' });
    if (this.getBoolAttr('flush')) this._ul.classList.add('glass-list--flush');
    if (this.getBoolAttr('bare')) this._ul.classList.add('glass-list--bare');
    if (this.getBoolAttr('grid')) this._ul.classList.add('glass-list--grid');
    this._ul.appendChild(document.createElement('slot'));
    this._wrapper.appendChild(this._ul);
    this._applyHeader();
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
      this._foldText.textContent = text;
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
    if (this._count.textContent !== text) this._count.textContent = text;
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
    // The items, and an item hidden or shown: the count follows (since 1.42.0).
    this._mutObserver = new MutationObserver((records) => {
      if (!records.some(r => (r.type === 'childList' ? r.target === this : r.target.parentElement === this))) return;
      this._syncLast();
      this._applyCount();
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
  }

  teardownEvents() {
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
        nameOf: (container) => (container === this ? this.header || this.getAttribute('aria-label') || 'list' : container.title),
        // Into a container item: that level is elsewhere, the page moves it.
        insert: (container, item, ref) => (container === this ? this.insertBefore(item, ref) && undefined : false),
        mark: (item, messages) => item._setSortable?.(messages),
        // The list as a whole (since 1.42.0): folded, its header takes an
        // item; empty, its body, which grows while a drag is on.
        open: (container) => { if (container === this) this._toggle(false); },
        zone: () => (this._folded() ? this._fold : this._items().length ? null : this._ul),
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
        this._ul.classList.toggle('glass-list--grid', this.getBoolAttr('grid'));
        for (const item of this.querySelectorAll(':scope > glk-list-item')) item._applyTile?.();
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

  get sortable() { return this.getBoolAttr('sortable'); }
  set sortable(v) { this.setBoolAttr('sortable', v); }

  /** Where the items' handles stand, unless an item says otherwise: "start" or "end". */
  get handle() { return this.getAttribute('handle') === 'start' ? 'start' : 'end'; }
  set handle(v) {
    if (v === 'start' || v === 'end') this.setAttribute('handle', v);
    else this.removeAttribute('handle');
  }

  /** The texts of the announcements, translated (see SORT_MESSAGES); the items take them at once. */
  get messages() { return this._messages ?? null; }
  set messages(v) {
    this._messages = v || null;
    this._sort?.sync();
  }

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

import { GlkElement } from './base.js';
import '@jungherz-de/glasskit/glasskit-styles.js';

// A native <table class="glass-table"> in its light DOM, kept a table — its
// semantics, copy and paste, find in page, markup rendered on the server —
// with what a list of invoices or users needs around it (since 1.32.0):
//
// Sorting: a header cell with data-sort="<key>" gets a button inside it
// and aria-sort on itself (ascending, descending, none). A click, Enter or
// Space cycles the direction and emits glk-table-sort { key, direction },
// cancelable; the page sorts the rows — often on the server — and renders
// them, the element only shows the state. sort and direction set it.
//
// sticky-header: the wrap scrolls both ways, as high as
// --gl-table-max-height (60vh), and the header cells stick to its top on
// the header's own surface. The wrap's edges shade where more columns wait.
//
// Row actions: cells with class="glass-table__actions" stay at the row's
// end while the table scrolls sideways — a <glk-menu> or icon buttons with
// a <glk-tooltip>.
//
// Empty: while the body has no rows, the slot="empty" content (a
// <glk-empty>) shows below the header.
//
// list-below="640px": narrower than that — measured on the element, not
// the viewport — each row becomes a card with the column's name before each
// value; the element copies each header's text into its cells as
// data-label, and keeps the table's roles explicit so assistive technology
// still meets a table.
//
// sticky-first (since 1.42.0): the first column, the one that names the
// rows, stays at the inline start while the table scrolls sideways —
// GlassKit's .glass-table--sticky-first —, on a ground of its own once it
// does (--gl-table-sticky-bg, else the header's, else the theme's middle
// background, solid) and with the shade at its end edge, where the other
// columns pass under it; the frame then draws no shade at its start. With sticky-header the corner lies above both.
// Not as cards.
//
// Rows to choose (since 1.42.0): selectable adds a first cell with a
// checkbox to each body row — GlassKit's .glass-table__select — and one to
// the header that chooses all rows of the body, mixed while some are. A
// row is known by its data-key, else by its place in the body (give rows
// that are sorted or paged a data-key). A click toggles a row, Shift+click
// the range from the last row clicked, Space on a focused box as on any
// checkbox; each change by the user emits glk-table-select { keys, via }
// (via "row", "range" or "all"). selected holds the keys — also of rows
// not shown, another page of results or rows that come back after a
// re-render — and the page sets it as well. A chosen row has the class
// is-selected, tinted by GlassKit's --gl-table-selected-bg; the box is
// what assistive technology reads. Each box is named after its row's first
// cell, "Select Spring opening" (select-label, with {row} where the name
// goes), the header's "Select all rows" (select-all-label). As cards the
// box stands at the card's start, without a label.
//
// Attributes: sort, direction (ascending | descending), sticky-header,
//             list-below, sticky-first, selectable, select-label,
//             select-all-label (the last four since 1.42.0)
// Properties: sort, direction, stickyHeader, listBelow, stickyFirst,
//             selectable, selected (an array of keys)
// Slots:      default (the table), empty
// Events:     glk-table-sort, glk-table-select (since 1.42.0)
// Parts:      wrap, empty

const ARROW = '<svg class="glass-table__sort-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
const DIRECTIONS = ['ascending', 'descending'];
const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

/** The cell of the checkbox column; one in the foot stays empty. */
function selectCell(tag, box) {
  const cell = document.createElement(tag);
  cell.className = 'glass-table__select';
  cell.setAttribute('data-glk-select', '');
  if (box) cell.innerHTML = `<label class="glass-checkbox"><input class="glass-checkbox__input" type="checkbox"><span class="glass-checkbox__box">${CHECK}</span></label>`;
  return cell;
}

const text = el => el.textContent.replace(/\s+/g, ' ').trim();

/** Sets an attribute only where it changes: each write would wake the observer. */
function put(el, name, value) {
  if (value == null) { if (el.hasAttribute(name)) el.removeAttribute(name); }
  else if (el.getAttribute(name) !== value) el.setAttribute(name, value);
}

class GlkTable extends GlkElement {
  static get observedAttributes() { return ['sort', 'direction', 'sticky-header', 'list-below', 'sticky-first', 'selectable', 'select-label', 'select-all-label']; }

  static get observesLightDom() { return true; }

  constructor() {
    super();
    this._selected = new Set();
  }

  render() {
    this._frame = this.createElement('div', ['glass-table-frame']);
    this._wrap = this.createElement('div', ['glass-table-wrap'], { part: 'wrap' });
    this._empty = this.createElement('div', ['glass-table__empty'], { part: 'empty' });
    this._emptySlot = this.createElement('slot', [], { name: 'empty' });
    this._empty.appendChild(this._emptySlot);
    this._wrap.append(document.createElement('slot'), this._empty);
    this._frame.appendChild(this._wrap);
    this._wrapper.appendChild(this._frame);
    this.projectLightDom();
  }

  get _table() { return this.querySelector(':scope > table'); }

  /** Everything the element adds to the table, again after each change. */
  projectLightDom() {
    const table = this._table;
    if (!table || !this._wrap) return;
    if (!table.classList.contains('glass-table')) table.classList.add('glass-table');
    // A table can grow wider than the element — longer rows, a column more —
    // while the element keeps its size: the edges follow the table too.
    if (this._resize && this._observed !== table) {
      if (this._observed) this._resize.unobserve(this._observed);
      this._resize.observe(table);
      this._observed = table;
    }
    this._applySelect(table);
    this._applySort(table);
    this._applyLabels(table);
    this._applyEmpty(table);
    this._applyLayout(table);
    this._applyEdges();
  }

  _headers(table) { return [...(table.tHead?.rows[table.tHead.rows.length - 1]?.cells ?? [])]; }

  _applySort(table) {
    const key = this.getAttribute('sort');
    const direction = DIRECTIONS.includes(this.getAttribute('direction')) ? this.getAttribute('direction') : 'ascending';
    for (const th of this._headers(table)) {
      if (!th.dataset.sort) continue;
      let button = th.querySelector(':scope > .glass-table__sort');
      if (!button) {
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'glass-table__sort';
        button.append(...th.childNodes);
        button.insertAdjacentHTML('beforeend', ARROW);
        th.appendChild(button);
      }
      put(th, 'aria-sort', th.dataset.sort === key ? direction : 'none');
    }
  }

  /** Each cell knows its column's name, for the cards; the checkbox column has none. */
  _applyLabels(table) {
    const names = this._headers(table).filter(th => !th.hasAttribute('data-glk-select'))
      .map(th => th.classList.contains('glass-table__actions') ? '' : text(th));
    for (const body of table.tBodies) {
      for (const row of body.rows) {
        let col = 0;
        for (const cell of row.cells) {
          if (cell.hasAttribute('data-glk-select')) { put(cell, 'data-label', null); continue; }
          put(cell, 'data-label', names[col] ?? '');
          col += cell.colSpan || 1;
        }
      }
    }
  }

  _bodyRows(table) { return [...table.tBodies].flatMap(body => [...body.rows]); }

  _key(row, index) { return row.dataset.key ?? String(index); }

  /** The checkbox column: added while selectable, taken out after. */
  _applySelect(table) {
    if (!this.hasAttribute('selectable')) {
      for (const cell of table.querySelectorAll(':scope > * > tr > [data-glk-select]')) cell.remove();
      for (const row of this._bodyRows(table)) if (row.classList.contains('is-selected')) row.classList.remove('is-selected');
      return;
    }
    const head = table.tHead;
    if (head?.rows.length) {
      const row = head.rows[0];
      let cell = row.cells[0];
      if (!cell?.hasAttribute('data-glk-select')) { cell = selectCell('th', true); row.insertBefore(cell, row.cells[0] ?? null); }
      put(cell, 'rowspan', head.rows.length > 1 ? String(head.rows.length) : null);
      put(cell, 'scope', 'col');
    }
    for (const row of this._bodyRows(table)) {
      if (!row.cells[0]?.hasAttribute('data-glk-select')) row.insertBefore(selectCell('td', true), row.cells[0] ?? null);
    }
    for (const row of table.tFoot?.rows ?? []) {
      if (!row.cells[0]?.hasAttribute('data-glk-select')) row.insertBefore(selectCell('td', false), row.cells[0] ?? null);
    }
    this._applyChecks(table);
  }

  /** The boxes, the rows' tint and the header's box follow the keys chosen. */
  _applyChecks(table) {
    if (!this.hasAttribute('selectable')) return;
    const rows = this._bodyRows(table);
    const pattern = this.getAttribute('select-label') || 'Select {row}';
    let chosen = 0;
    rows.forEach((row, i) => {
      const on = this._selected.has(this._key(row, i));
      if (on) chosen++;
      const box = row.cells[0]?.hasAttribute('data-glk-select') ? row.cells[0].querySelector('input') : null;
      if (box) {
        if (box.checked !== on) box.checked = on;
        const name = [...row.cells].find(cell => !cell.hasAttribute('data-glk-select'));
        put(box, 'aria-label', pattern.replace('{row}', name ? text(name) : String(i + 1)));
      }
      if (row.classList.contains('is-selected') !== on) row.classList.toggle('is-selected', on);
    });
    const all = table.tHead?.rows[0]?.cells[0]?.hasAttribute('data-glk-select') ? table.tHead.rows[0].cells[0].querySelector('input') : null;
    if (all) {
      const every = rows.length > 0 && chosen === rows.length, some = chosen > 0 && !every;
      if (all.checked !== every) all.checked = every;
      if (all.indeterminate !== some) all.indeterminate = some;
      if (all.disabled !== (rows.length === 0)) all.disabled = rows.length === 0;
      put(all, 'aria-label', this.getAttribute('select-all-label') || 'Select all rows');
    }
  }

  /** A box clicked: the row, the range from the last one, or all rows of the body. */
  _onSelect(input, shift) {
    const table = this._table;
    if (!table) return;
    const rows = this._bodyRows(table), keys = rows.map((row, i) => this._key(row, i));
    let via;
    if (input.closest('thead')) {
      const every = keys.length > 0 && keys.every(key => this._selected.has(key));
      for (const key of keys) { if (every) this._selected.delete(key); else this._selected.add(key); }
      via = 'all';
    } else {
      const i = rows.indexOf(input.closest('tr'));
      if (i < 0) return;
      const on = input.checked, from = keys.indexOf(this._anchor);
      if (shift && from >= 0 && from !== i) {
        const [a, b] = from < i ? [from, i] : [i, from];
        for (const key of keys.slice(a, b + 1)) { if (on) this._selected.add(key); else this._selected.delete(key); }
        via = 'range';
      } else {
        if (on) this._selected.add(keys[i]); else this._selected.delete(keys[i]);
        via = 'row';
      }
      this._anchor = keys[i];
    }
    this._applyChecks(table);
    this.emit('glk-table-select', { keys: this.selected, via });
  }

  _applyEmpty(table) {
    const rows = [...table.tBodies].reduce((n, body) => n + body.rows.length, 0);
    this._empty.hidden = rows > 0 || this._emptySlot.assignedNodes().length === 0;
  }

  _applyLayout(table) {
    const below = parseFloat(this.getAttribute('list-below'));
    const list = Number.isFinite(below) && this.clientWidth > 0 && this.clientWidth < below;
    if (table.classList.contains('glass-table--list') !== list) table.classList.toggle('glass-table--list', list);
    // As cards the header is hidden, and the page scrolls them, not a box.
    const sticky = this.hasAttribute('sticky-header') && !list;
    this._wrap.classList.toggle('glass-table-wrap--sticky', sticky);
    if (table.classList.contains('glass-table--sticky') !== sticky) table.classList.toggle('glass-table--sticky', sticky);
    const first = this.hasAttribute('sticky-first') && !list;
    this._frame.classList.toggle('glass-table-frame--sticky-first', first);
    if (table.classList.contains('glass-table--sticky-first') !== first) table.classList.toggle('glass-table--sticky-first', first);
    this._applyRoles(table, list);
  }

  /** As cards the table drops its display; the roles stay explicit. */
  _applyRoles(table, on) {
    const parts = [[table, 'table'], ...[table.tHead, ...table.tBodies, table.tFoot].filter(Boolean).flatMap(group => [
      [group, 'rowgroup'],
      ...[...group.rows].flatMap(row => [[row, 'row'], ...[...row.cells].map(cell => [cell, cell.localName === 'th' ? (group === table.tHead ? 'columnheader' : 'rowheader') : 'cell'])]),
    ])];
    for (const [el, role] of parts) {
      if (on) { put(el, 'role', role); put(el, 'data-glk-role', ''); }
      else if (el.hasAttribute('data-glk-role')) { el.removeAttribute('role'); el.removeAttribute('data-glk-role'); }
    }
  }

  /** Shades the edges where more columns wait. */
  _applyEdges() {
    const w = this._wrap;
    const table = this._table;
    const scrolls = w.scrollWidth > w.clientWidth + 1;
    if (table && table.classList.contains('glass-table--scrolls') !== scrolls) table.classList.toggle('glass-table--scrolls', scrolls);
    const x = Math.abs(w.scrollLeft);
    this._frame.toggleAttribute('data-more-start', scrolls && x > 1);
    this._frame.toggleAttribute('data-more-end', scrolls && x + w.clientWidth < w.scrollWidth - 1);
  }

  setupEvents() {
    this._onClick = (e) => {
      // A box of the checkbox column; a click on its label reaches the input as well.
      const input = e.target;
      if (input?.localName === 'input' && input.closest('[data-glk-select]') && input.closest('glk-table') === this) {
        this._onSelect(input, e.shiftKey);
        return;
      }
      const button = e.composedPath().find(n => n.classList?.contains('glass-table__sort'));
      const th = button?.closest('th');
      if (!th || th.closest('glk-table') !== this) return;
      const key = th.dataset.sort;
      const current = th.getAttribute('aria-sort');
      const direction = current === 'ascending' ? 'descending' : 'ascending';
      if (!this.emit('glk-table-sort', { key, direction }, { cancelable: true })) return;
      this.setAttribute('sort', key);
      this.setAttribute('direction', direction);
    };
    this.addEventListener('click', this._onClick);
    // Shift+click on a box must not select the text between it and the last one.
    this._onMouseDown = (e) => {
      if (e.shiftKey && e.target.closest?.('[data-glk-select]') && e.target.closest('glk-table') === this) e.preventDefault();
    };
    this.addEventListener('mousedown', this._onMouseDown);
    this._onScroll = () => this._applyEdges();
    this._wrap.addEventListener('scroll', this._onScroll, { passive: true });
    this._onSlotChange = () => { const t = this._table; if (t) this._applyEmpty(t); };
    this._emptySlot.addEventListener('slotchange', this._onSlotChange);
    this._resize = new ResizeObserver(() => {
      const t = this._table;
      if (t) this._applyLayout(t);
      this._applyEdges();
    });
    this._resize.observe(this);
    this.projectLightDom();
  }

  teardownEvents() {
    this.removeEventListener('click', this._onClick);
    this.removeEventListener('mousedown', this._onMouseDown);
    this._wrap?.removeEventListener('scroll', this._onScroll);
    this._emptySlot?.removeEventListener('slotchange', this._onSlotChange);
    this._resize?.disconnect();
    this._observed = null;
  }

  onAttributeChanged() { this.projectLightDom(); }

  get sort() { return this.getAttribute('sort') || ''; }
  set sort(v) {
    if (v) this.setAttribute('sort', v);
    else this.removeAttribute('sort');
  }

  get direction() { return this.getAttribute('direction') === 'descending' ? 'descending' : 'ascending'; }
  set direction(v) { this.setAttribute('direction', v === 'descending' ? 'descending' : 'ascending'); }

  get stickyHeader() { return this.getBoolAttr('sticky-header'); }
  set stickyHeader(v) { this.setBoolAttr('sticky-header', v); }

  get listBelow() { return this.getAttribute('list-below') || ''; }
  set listBelow(v) {
    if (v) this.setAttribute('list-below', v);
    else this.removeAttribute('list-below');
  }

  get stickyFirst() { return this.getBoolAttr('sticky-first'); }
  set stickyFirst(v) { this.setBoolAttr('sticky-first', v); }

  get selectable() { return this.getBoolAttr('selectable'); }
  set selectable(v) { this.setBoolAttr('selectable', v); }

  /** The keys of the chosen rows: those shown in their order, then the others. */
  get selected() {
    const table = this._table;
    const shown = table ? this._bodyRows(table).map((row, i) => this._key(row, i)).filter(key => this._selected.has(key)) : [];
    return [...shown, ...[...this._selected].filter(key => !shown.includes(key))];
  }
  set selected(v) {
    this._selected = new Set([].concat(v ?? []).map(String));
    const table = this._table;
    if (table && this._wrap) this._applyChecks(table);
  }
}

customElements.define('glk-table', GlkTable);

export { GlkTable };

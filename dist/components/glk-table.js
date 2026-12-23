import { GlkElement } from './base.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';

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
// Sorted by more than one column (since 1.43.0): sort takes a list of
// keys, "status due", and direction a list to match, "ascending
// descending". From two keys on each sorted header shows its rank,
// GlassKit's .glass-table__sort-rank; aria-sort stands on the first key's
// header only — ARIA allows one —, and each sorted button is described by
// rank-label ("sort key {rank}, ascending|sort key {rank}, descending":
// the text for each direction, split at |). A click sorts by that column
// alone; Shift+click — Shift+Enter, Shift+Space — adds it as the next key,
// turns it round, and takes it out again. glk-table-sort { key, direction,
// keys: [{ key, direction }] }, cancelable as before.
//
// An action beside a header's label (since 1.43.0): children of a header
// cell that are controls — a <glk-menu> for the column, a button, a link —
// or marked with slot="header-action" or data-header-action stay out of
// the sort button, after it, on GlassKit's
// .glass-table__head; until 1.43.0 they were moved into the button, a
// button in a button. Content of a sortable header that arrives later
// joins its button, so the result no longer depends on how the page
// renders.
//
// sticky-footer (since 1.43.0) keeps the rows of <tfoot> — a total, an
// average — at the bottom of the wrap while the body scrolls, GlassKit's
// .glass-table--sticky-foot, on the header's ground. With sticky-header a
// second header row sticks below the first: the element measures the rows
// and sets --gl-table-head-offset on each. A summary row in <thead> carries
// data-summary, so that the column names are taken from the row above it.
//
// The current row (since 1.47.0): current="<data-key>" marks the row whose
// details stand beside the table, as selected does on a <glk-list-item> —
// GlassKit's tint, .is-selected, and aria-current="true" —, also after the
// rows were rendered again, and as a card. The page sets it, a click does
// not. In a table with boxes the tint is that of a chosen row; the box says
// which rows are chosen. A row the page itself gives .is-selected keeps it:
// without selectable the element takes back only its own.
//
// Attributes: sort, direction (ascending | descending), sticky-header,
//             list-below, sticky-first, selectable, select-label,
//             select-all-label (the last four since 1.42.0), rank-label,
//             sticky-footer (both since 1.43.0), current (since 1.47.0)
// Properties: sort, direction, stickyHeader, listBelow, stickyFirst,
//             selectable, selected (an array of keys), sortKeys (an array
//             of { key, direction }, since 1.43.0), stickyFooter, current
// Slots:      default (the table), empty
// Events:     glk-table-sort, glk-table-select (since 1.42.0)
// Parts:      wrap, empty

const ARROW = '<svg class="glass-table__sort-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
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

/**
 * An action of a header cell, beside its label (since 1.43.0): marked as
 * one, or a control of its own — a control cannot lie in the sort button.
 */
const ACTION = '[slot="header-action"], [data-header-action], button, a[href], input, select, textarea, [tabindex], glk-menu, glk-button, glk-popover, glk-select, glk-checkbox, glk-toggle, glk-pill';
const isAction = node => node.nodeType === Node.ELEMENT_NODE && !node.classList.contains('glass-table__sort') && node.matches(ACTION);

/** A header's name: its label, without its actions and the sort rank. */
function headerName(th) {
  const label = th.querySelector(':scope > .glass-table__head > :first-child') ?? th;
  const copy = label.cloneNode(true);
  for (const el of copy.querySelectorAll('.glass-table__sort-rank')) el.remove();
  for (const el of [...copy.children]) if (isAction(el)) el.remove();
  return text(copy);
}

/** Sets an attribute only where it changes: each write would wake the observer. */
function put(el, name, value) {
  if (value == null) { if (el.hasAttribute(name)) el.removeAttribute(name); }
  else if (el.getAttribute(name) !== value) el.setAttribute(name, value);
}

class GlkTable extends GlkElement {
  static get observedAttributes() { return ['sort', 'direction', 'sticky-header', 'list-below', 'sticky-first', 'selectable', 'select-label', 'select-all-label', 'rank-label', 'sticky-footer', 'current']; }

  static get observesLightDom() { return true; }

  constructor() {
    super();
    this._selected = new Set();
    this._tinted = new WeakSet();            // rows whose .is-selected is the element's
    this._current = new WeakSet();           // and whose aria-current is
  }

  render() {
    // What the observer watches: the element's width, not its height.
    this._probe = this.createElement('div', [], { 'aria-hidden': 'true', style: 'height:0;overflow:hidden' });
    this._frame = this.createElement('div', ['glass-table-frame']);
    this._wrap = this.createElement('div', ['glass-table-wrap'], { part: 'wrap' });
    this._empty = this.createElement('div', ['glass-table__empty'], { part: 'empty' });
    this._emptySlot = this.createElement('slot', [], { name: 'empty' });
    this._empty.appendChild(this._emptySlot);
    this._wrap.append(document.createElement('slot'), this._empty);
    this._frame.appendChild(this._wrap);
    this._wrapper.append(this._probe, this._frame);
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

  /**
   * The row that names the columns: the last header row with a sortable
   * cell, else the last one — a summary row (data-summary) does not count.
   */
  _headerRow(table) {
    const rows = [...(table.tHead?.rows ?? [])].filter(row => !row.hasAttribute('data-summary'));
    return rows.findLast(row => [...row.cells].some(cell => cell.dataset.sort)) ?? rows[rows.length - 1] ?? null;
  }

  _headers(table) { return [...(this._headerRow(table)?.cells ?? [])]; }

  /** The keys sorted by, in their order (since 1.43.0). */
  _sortKeys() {
    const keys = (this.getAttribute('sort') || '').split(/\s+/).filter(Boolean);
    const directions = (this.getAttribute('direction') || '').split(/\s+/).filter(Boolean);
    return keys.map((key, i) => ({ key, direction: directions[i] === 'descending' ? 'descending' : 'ascending' }));
  }

  _applySort(table) {
    const keys = this._sortKeys();
    const [ascText, descText] = this._word('table.rank', 'rank-label').split('|');
    for (const th of this._headers(table)) {
      if (th.hasAttribute('data-glk-select')) continue;
      const actions = [...th.childNodes].filter(isAction);
      let head = th.querySelector(':scope > .glass-table__head');
      if (!th.dataset.sort) {
        // A plain header with an action: its label and the action side by side.
        if (!actions.length && !head) continue;
        if (!head) {
          head = Object.assign(document.createElement('span'), { className: 'glass-table__head' });
          const label = Object.assign(document.createElement('span'), { className: 'glass-table__label' });
          label.append(...[...th.childNodes].filter(n => !isAction(n)));
          head.append(label, ...actions);
          th.appendChild(head);
        } else {
          const label = head.firstElementChild;
          for (const node of [...th.childNodes]) if (node !== head) (isAction(node) ? head : label).append(node);
        }
        continue;
      }
      let button = th.querySelector(':scope > .glass-table__sort, :scope > .glass-table__head > .glass-table__sort');
      if (!button) {
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'glass-table__sort';
        button.append(...[...th.childNodes].filter(n => !isAction(n) && n !== head));
        button.insertAdjacentHTML('beforeend', ARROW);
        const rank = Object.assign(document.createElement('span'), { className: 'glass-table__sort-rank', hidden: true });
        rank.setAttribute('aria-hidden', 'true');
        button.appendChild(rank);
        th.appendChild(button);
      }
      // What arrived after the button was made: actions beside it, the rest into it.
      const arrow = button.querySelector('.glass-table__sort-icon');
      for (const node of [...th.childNodes]) {
        if (node === button || node === head) continue;
        if (isAction(node)) continue;
        if (node.nodeType === Node.TEXT_NODE && !node.textContent.trim()) continue;
        button.insertBefore(node, arrow);
      }
      const allActions = [...th.childNodes, ...(head ? head.childNodes : [])].filter(isAction);
      if (allActions.length && !head) {
        head = Object.assign(document.createElement('span'), { className: 'glass-table__head' });
        th.appendChild(head);
      }
      if (head) {
        if (button.parentNode !== head || head.firstElementChild !== button) head.insertBefore(button, head.firstChild);
        for (const action of allActions) if (action.parentNode !== head) head.appendChild(action);
      }
      const index = keys.findIndex(k => k.key === th.dataset.sort);
      const sorted = index >= 0 ? keys[index] : null;
      put(th, 'aria-sort', index === 0 ? sorted.direction : 'none');
      put(button, 'data-direction', sorted ? sorted.direction : null);
      let rank = button.querySelector('.glass-table__sort-rank');
      if (!rank) {
        rank = Object.assign(document.createElement('span'), { className: 'glass-table__sort-rank', hidden: true });
        rank.setAttribute('aria-hidden', 'true');
        button.appendChild(rank);
      }
      const ranked = sorted && keys.length > 1;
      if (rank.hidden === Boolean(ranked)) rank.hidden = !ranked;
      if (ranked && rank.textContent !== String(index + 1)) rank.textContent = String(index + 1);
      const said = ranked ? (sorted.direction === 'descending' ? (descText ?? ascText) : ascText).replace('{rank}', String(index + 1)).trim() : null;
      put(button, 'aria-description', said);
    }
  }

  /** Each cell knows its column's name, for the cards; the checkbox column has none. */
  _applyLabels(table) {
    const names = this._headers(table).filter(th => !th.hasAttribute('data-glk-select'))
      .map(th => th.classList.contains('glass-table__actions') ? '' : headerName(th));
    // The foot too (since 1.43.0): as cards its row is a card of its own.
    for (const body of [...table.tBodies, ...(table.tFoot ? [table.tFoot] : [])]) {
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
      this._applyTint(table);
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

  /**
   * The tint of the chosen rows and of the current one (since 1.47.0).
   * Without selectable a class the page set itself stays; until 1.46.1 the
   * element took it off every row (#117).
   */
  _applyTint(table) {
    const selectable = this.hasAttribute('selectable'), current = this.getAttribute('current');
    this._bodyRows(table).forEach((row, i) => {
      const key = this._key(row, i), open = current !== null && key === current;
      if (open || (selectable && this._selected.has(key))) {
        if (!row.classList.contains('is-selected')) row.classList.add('is-selected');
        this._tinted.add(row);
      } else if (selectable || this._tinted.has(row)) {
        if (row.classList.contains('is-selected')) row.classList.remove('is-selected');
        this._tinted.delete(row);
      }
      if (open) { put(row, 'aria-current', 'true'); this._current.add(row); }
      else if (this._current.has(row)) { put(row, 'aria-current', null); this._current.delete(row); }
    });
  }

  /** The boxes, the rows' tint and the header's box follow the keys chosen. */
  _applyChecks(table) {
    if (!this.hasAttribute('selectable')) return;
    const rows = this._bodyRows(table);
    const pattern = this._word('table.select', 'select-label');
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
    });
    this._applyTint(table);
    const all = table.tHead?.rows[0]?.cells[0]?.hasAttribute('data-glk-select') ? table.tHead.rows[0].cells[0].querySelector('input') : null;
    if (all) {
      const every = rows.length > 0 && chosen === rows.length, some = chosen > 0 && !every;
      if (all.checked !== every) all.checked = every;
      if (all.indeterminate !== some) all.indeterminate = some;
      if (all.disabled !== (rows.length === 0)) all.disabled = rows.length === 0;
      put(all, 'aria-label', this._word('table.selectAll', 'select-all-label'));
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
    const foot = this.hasAttribute('sticky-footer') && !list;
    this._wrap.classList.toggle('glass-table-wrap--sticky', sticky || foot);
    if (table.classList.contains('glass-table--sticky') !== sticky) table.classList.toggle('glass-table--sticky', sticky);
    if (table.classList.contains('glass-table--sticky-foot') !== foot) table.classList.toggle('glass-table--sticky-foot', foot);
    this._applyHeadOffsets(table, sticky);
    const first = this.hasAttribute('sticky-first') && !list;
    this._frame.classList.toggle('glass-table-frame--sticky-first', first);
    if (table.classList.contains('glass-table--sticky-first') !== first) table.classList.toggle('glass-table--sticky-first', first);
    this._applyRoles(table, list);
  }

  /**
   * Each header row sticks below the ones above it (since 1.43.0): their
   * height, measured, as --gl-table-head-offset on the row.
   */
  _applyHeadOffsets(table, sticky) {
    const rows = [...(table.tHead?.rows ?? [])];
    let top = 0;
    for (const row of rows) {
      const value = sticky && rows.length > 1 ? `${top}px` : '';
      if (row.style.getPropertyValue('--gl-table-head-offset') !== value) {
        if (value) row.style.setProperty('--gl-table-head-offset', value);
        else row.style.removeProperty('--gl-table-head-offset');
      }
      top += row.getBoundingClientRect().height;
    }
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
      const keys = this._sortKeys();
      const at = keys.findIndex(k => k.key === key);
      let next;
      if (e.shiftKey) {
        // Shift: the next key; again, turned round; once more, taken out.
        if (at < 0) next = [...keys, { key, direction: 'ascending' }];
        else if (keys[at].direction === 'ascending') next = keys.map((k, i) => (i === at ? { key, direction: 'descending' } : k));
        else next = keys.filter((_, i) => i !== at);
      } else {
        next = [{ key, direction: at >= 0 && keys[at].direction === 'ascending' ? 'descending' : 'ascending' }];
      }
      const mine = next.find(k => k.key === key);
      const direction = mine ? mine.direction : 'none';
      if (!this.emit('glk-table-sort', { key, direction, keys: next.map(k => ({ ...k })) }, { cancelable: true })) return;
      this.sortKeys = next;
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
    // Its width, on a probe of no height (since 1.47.0): the rows turned into
    // cards, or the height limit of a sticky header off, change the element's
    // own height, and an observer of the element then reported a loop to the
    // page's error log (#119).
    this._resize.observe(this._probe);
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

  _wordsChanged() { this.projectLightDom(); }

  get sort() { return this.getAttribute('sort') || ''; }
  set sort(v) {
    if (v) this.setAttribute('sort', v);
    else this.removeAttribute('sort');
  }

  /** The direction of the first key. */
  get direction() { return this._sortKeys()[0]?.direction ?? (this.getAttribute('direction') === 'descending' ? 'descending' : 'ascending'); }
  set direction(v) { this.setAttribute('direction', v === 'descending' ? 'descending' : 'ascending'); }

  /** The keys sorted by, [{ key, direction }], in their order (since 1.43.0). */
  get sortKeys() { return this._sortKeys(); }
  set sortKeys(v) {
    const keys = [].concat(v ?? []).filter(k => k && k.key);
    if (!keys.length) { this.removeAttribute('sort'); this.removeAttribute('direction'); return; }
    this.setAttribute('sort', keys.map(k => String(k.key)).join(' '));
    this.setAttribute('direction', keys.map(k => (k.direction === 'descending' ? 'descending' : 'ascending')).join(' '));
  }

  get stickyFooter() { return this.getBoolAttr('sticky-footer'); }
  set stickyFooter(v) { this.setBoolAttr('sticky-footer', v); }

  get stickyHeader() { return this.getBoolAttr('sticky-header'); }
  set stickyHeader(v) { this.setBoolAttr('sticky-header', v); }

  get listBelow() { return this.getAttribute('list-below') || ''; }
  set listBelow(v) {
    if (v) this.setAttribute('list-below', v);
    else this.removeAttribute('list-below');
  }

  /** The key of the row whose details are open (since 1.47.0), or null. */
  get current() { return this.getAttribute('current'); }
  set current(v) {
    if (v === null || v === undefined) this.removeAttribute('current');
    else this.setAttribute('current', String(v));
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

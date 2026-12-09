import { GlkElement } from './base.js';
import { r as resolveLocale } from './shared/dates-DKTSft7C.js';
import './glk-menu.js';
import './glk-menu-item.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './shared/overlay-Cqo4TAXj.js';

// A pager (since 1.44.0) — GlassKit's .glass-pager: the foot of a long
// list or table that says where the user is and moves them on. The page
// loads the rows, usually from a server; the pager shows the state and
// reports the user's wish. A <nav> landmark named by label ("Pages").
//
// At its start the range, "1–50 of 1,238" (range-label), a polite status:
// a new page is said once. At its end, previous, the page numbers and
// next. At most `numbers` slots (7), the gaps counted, and once there are
// more pages always that many: the first and the last page stay, the
// current one between its neighbours — "1 2 3 4 5 … 25", "1 … 11 12 13 …
// 25", "1 … 21 22 23 24 25" — so the row keeps its width and next stays
// where it was while paging. The current page carries aria-current="page";
// previous and next are dimmed at the ends, with aria-disabled, and stay in
// the tab order. Numbers follow locale (else the lang around the element).
//
// jump adds "Go to page" and a field (from that many pages on, when it
// holds a number): Enter goes, Escape restores the current page, a number
// out of range goes to the first or the last page, and the field selects
// its content when it takes the focus. page-sizes ("25,50,100") adds
// "50 per page", a button that opens a <glk-menu> of the sizes.
//
// glk-page-change { page, via } — via "prev", "next", "number", "jump", or
// "total" where a smaller total left the page beyond the last one — comes
// first and is cancelable: not cancelled, the element sets page itself;
// cancelled, the page loads the rows and then sets page. A choice in the
// sizes' menu emits glk-page-size-change { pageSize, page }, cancelable the
// same way, page being the one that shows the first row of the current one.
//
// total-approx: the total is a lower bound, "more than 10,000"
// (approx-label): the last page is not shown and next stays on.
//
// Below narrow-below (600px; "0" never) of its own width — measured on a
// probe without height, so the row's own height never wakes the observer —
// it keeps the range, previous and next. size="lg" makes the buttons 44px,
// as a coarse pointer does.
//
// Attributes: page (from 1), page-size (default the first of page-sizes,
//             else 25), total, total-approx, page-sizes, jump (Boolean, or
//             a number of pages), numbers (default 7, at least 5), label,
//             locale, size (lg), narrow-below, range-label (default
//             "{from}–{to} of {total}"), approx-label ("more than
//             {total}"), jump-label ("Go to page"), size-label ("{n} per
//             page"), prev-label ("Previous page"), next-label ("Next
//             page"), page-label ("Page {page}")
// Properties: page, pageSize, total, totalApprox, pageSizes (an array),
//             pages (read-only: the pages known), narrow (read-only)
// Events:     glk-page-change { page, via }, glk-page-size-change
//             { pageSize, page } — both cancelable
// Parts:      bar (the row), range, jump, sizes, prev, next, page, current

const PREV = '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>';
const NEXT = '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';
const CHEVRON = '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';
const GAP = 0;

// One pair of number formats per locale, with and without grouping.
const formats = new Map();
function numberFormat(locale) {
  let f = formats.get(locale);
  if (!f) {
    try {
      f = { grouped: new Intl.NumberFormat(locale), plain: new Intl.NumberFormat(locale, { useGrouping: false }) };
    } catch {
      return numberFormat('en');   // an unknown locale tag throws a RangeError
    }
    formats.set(locale, f);
  }
  return f;
}

/** Digits typed in another script — Arabic-Indic, Persian, full width — as ASCII digits. */
const asciiDigits = text => String(text)
  .replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x660))
  .replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0) - 0x6F0))
  .replace(/[\uFF10-\uFF19]/g, d => String(d.charCodeAt(0) - 0xFF10));

const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);

/**
 * The slots of the row: page numbers, and GAP for the pages left out. Up to
 * `slots` of them, and once the pages are more, always that many: the first
 * and the last page stay, the current one stands between its neighbours,
 * and a gap stands only for two pages or more. An even number of slots
 * gives one less. Open (a total that is a lower bound): no last page, the
 * last slot is a gap.
 */
function pageSlots(page, last, slots, open) {
  const side = Math.floor((slots - 5) / 2);
  if (open) {
    const room = 2 * side + 4;                      // the slots before the last gap
    if (last <= room) return [...range(1, last), GAP];
    let from = page - side;
    if (from <= 3) return [...range(1, room), GAP];
    let to = from + room - 3;
    if (to > last) { to = last; from = last - room + 3; }
    return [1, GAP, ...range(from, to), GAP];
  }
  if (last <= slots) return range(1, last);
  const start = Math.max(Math.min(page - side, last - 2 * side - 2), 3);
  const end = Math.min(Math.max(page + side, 2 * side + 3), last - 2);
  return [
    1,
    start > 3 ? GAP : 2,
    ...range(start, end),
    end < last - 2 ? GAP : last - 1,
    last,
  ];
}

class GlkPager extends GlkElement {
  static get observedAttributes() {
    return ['page', 'page-size', 'total', 'total-approx', 'page-sizes', 'jump', 'numbers', 'label', 'locale', 'size', 'narrow-below',
      'range-label', 'approx-label', 'jump-label', 'size-label', 'prev-label', 'next-label', 'page-label'];
  }

  render() {
    this._bar = this.createElement('nav', ['glass-pager'], { part: 'bar' });
    this._range = this.createElement('span', ['glass-pager__range'], { part: 'range', role: 'status' });
    this._jump = this.createElement('label', ['glass-pager__jump'], { part: 'jump', hidden: '' });
    this._jumpText = document.createTextNode('');
    this._field = this.createElement('input', ['glass-pager__field'], {
      type: 'text', inputmode: 'numeric', enterkeyhint: 'go', autocomplete: 'off', spellcheck: 'false'
    });
    this._jump.append(this._jumpText, this._field);
    this._sizes = this.createElement('span', ['glass-pager__sizes'], { hidden: '' });
    this._menu = document.createElement('glk-menu');
    this._menu.setAttribute('placement', 'end');
    this._sizeBtn = this.createElement('button', ['glass-pager__size'], { type: 'button', slot: 'trigger', part: 'sizes' });
    this._sizeText = document.createElement('span');
    this._sizeBtn.append(this._sizeText);
    this._sizeBtn.insertAdjacentHTML('beforeend', CHEVRON);
    this._menu.append(this._sizeBtn);
    this._sizes.append(this._menu);
    this._nav = this.createElement('div', ['glass-pager__nav']);
    this._prev = this.createElement('button', ['glass-pager__page', 'glass-pager__page--prev'], { type: 'button', part: 'prev' });
    this._prev.innerHTML = PREV;
    this._next = this.createElement('button', ['glass-pager__page', 'glass-pager__page--next'], { type: 'button', part: 'next' });
    this._next.innerHTML = NEXT;
    this._nav.append(this._prev, this._next);
    this._bar.append(this._range, this._jump, this._sizes, this._nav);
    // The element's own width, on a probe of no height (see _measure).
    this._probe = this.createElement('div', [], { 'aria-hidden': 'true', style: 'height:0;overflow:hidden' });
    this._wrapper.append(this._probe, this._bar);
    this._update();
  }

  /** What the attributes say, read once per update. */
  _state() {
    const size = this.pageSize, total = this.total, approx = this.totalApprox;
    const known = Math.max(1, Math.ceil(total / size));
    const asked = Math.max(1, parseInt(this.getAttribute('page'), 10) || 1);
    const page = approx ? asked : Math.min(asked, known);
    const last = approx ? Math.max(known, page) : known;   // the highest page known to exist
    const locale = resolveLocale(this.getAttribute('locale'), this);
    return { size, total, approx, known, asked, page, last, locale, f: numberFormat(locale) };
  }

  _update() {
    if (!this._bar) return;
    const s = this._state(), n = v => s.f.grouped.format(v);
    this._bar.setAttribute('aria-label', this.getAttribute('label') || 'Pages');
    this._bar.classList.toggle('glass-pager--lg', this.getAttribute('size') === 'lg');

    // The range: the rows shown, emphasised, and the total.
    const from = s.total > 0 || s.approx ? (s.page - 1) * s.size + 1 : 0;
    const to = s.approx ? s.page * s.size : Math.min(s.total, s.page * s.size);
    const total = s.approx ? (this.getAttribute('approx-label') || 'more than {total}').replace('{total}', n(s.total)) : n(s.total);
    this._renderRange(this.getAttribute('range-label') || '{from}\u2013{to} of {total}', { from: n(from), to: n(to), total });

    // The jump: from `jump` pages on, never for a single page.
    const raw = this.getAttribute('jump');
    const threshold = raw === null ? Infinity : (parseInt(raw, 10) || 0);
    this._jump.hidden = !(s.approx || (s.known > 1 && s.known >= threshold)) || raw === null;
    const jumpLabel = this.getAttribute('jump-label') || 'Go to page';
    this._jumpText.data = jumpLabel;
    this._field.setAttribute('aria-label', s.approx ? jumpLabel : `${jumpLabel}, ${n(1)}\u2013${n(s.last)}`);
    this._field.style.setProperty('--gl-pager-field-chars', String(Math.max(2, String(s.last).length)));
    this._shown = s.f.plain.format(s.page);
    if (!this._typing) this._field.value = this._shown;

    // The sizes.
    const sizes = this.pageSizes;
    this._sizes.hidden = sizes.length < 2;
    this._sizeText.textContent = (this.getAttribute('size-label') || '{n} per page').replace('{n}', n(s.size));
    const signature = `${sizes.join(',')}|${s.size}|${s.locale}`;
    if (signature !== this._sizesSignature) {
      this._sizesSignature = signature;
      const items = sizes.map(v => {
        const item = document.createElement('glk-menu-item');
        item.setAttribute('type', 'radio');
        item.setAttribute('value', String(v));
        if (v === s.size) item.setAttribute('checked', '');
        item.textContent = n(v);
        return item;
      });
      // The button stays where it is: moved, it would lose the focus.
      for (const item of this._menu.querySelectorAll('glk-menu-item')) item.remove();
      this._menu.append(...items);
    }

    // Previous, the numbers, next.
    this._prev.setAttribute('aria-label', this.getAttribute('prev-label') || 'Previous page');
    this._next.setAttribute('aria-label', this.getAttribute('next-label') || 'Next page');
    this._prev.setAttribute('aria-disabled', String(s.page <= 1));
    this._next.setAttribute('aria-disabled', String(!s.approx && s.page >= s.known));
    const slots = pageSlots(s.page, s.last, this.numbers, s.approx);
    this._renderNumbers(slots, s.page, n, this.getAttribute('page-label') || 'Page {page}', s.locale);
    this._measure();
  }

  /** The range's text: the rows shown in __shown. Untouched while it says the same, so the status speaks once. */
  _renderRange(template, values) {
    const fill = text => text.replace(/\{(from|to|total)\}/g, (_, key) => values[key]);
    const a = template.indexOf('{from}'), b = template.indexOf('{to}');
    const pieces = a >= 0 && b > a
      ? [fill(template.slice(0, a)), fill(template.slice(a, b + 4)), fill(template.slice(b + 4))]
      : [fill(template)];
    const key = pieces.join('\u0001');
    if (key === this._rangeKey) return;
    this._rangeKey = key;
    const nodes = pieces.map((text, i) => {
      if (pieces.length < 3 || i !== 1) return document.createTextNode(text);
      const shown = this.createElement('span', ['glass-pager__shown']);
      shown.textContent = text;
      return shown;
    });
    this._range.replaceChildren(...nodes);
  }

  /**
   * The page buttons and gaps between previous and next, made again only
   * when they change. A page button that had the focus hands it to the
   * button of the same page, else to the current one.
   */
  _renderNumbers(slots, page, n, pageLabel, locale) {
    const signature = `${slots.join(',')}|${page}|${locale}|${pageLabel}`;
    if (signature === this._numbersSignature) return;
    this._numbersSignature = signature;
    const focused = this.shadowRoot.activeElement?.dataset?.page;
    for (const el of this._nav.querySelectorAll('[data-page], .glass-pager__gap')) el.remove();
    const items = slots.map(v => {
      if (v === GAP) {
        const gap = this.createElement('span', ['glass-pager__gap'], { 'aria-hidden': 'true' });
        gap.textContent = '\u2026';
        return gap;
      }
      const current = v === page;
      const button = this.createElement('button', ['glass-pager__page'], { type: 'button', part: current ? 'page current' : 'page', 'data-page': String(v) });
      button.textContent = n(v);
      button.setAttribute('aria-label', pageLabel.replace('{page}', n(v)));
      if (current) {
        button.classList.add('glass-pager__page--current');
        button.setAttribute('aria-current', 'page');
      }
      return button;
    });
    this._nav.insertBefore(this._fragment(items), this._next);
    if (focused) (this._nav.querySelector(`[data-page="${focused}"]`) ?? this._nav.querySelector('[aria-current]'))?.focus();
  }

  _fragment(nodes) {
    const fragment = document.createDocumentFragment();
    fragment.append(...nodes);
    return fragment;
  }

  /**
   * Narrow below narrow-below of the element's own width. The probe has no
   * height and spans the host, so it changes only with the host's width;
   * what narrow takes away changes the row's height, which no observer
   * watches — the loop WebKit reports cannot start.
   */
  _measure() {
    if (!this._probe?.isConnected) return;
    const raw = (this.getAttribute('narrow-below') ?? '600').trim();
    let limit = 0;
    if (raw && raw !== '0' && raw !== 'none') {
      const probe = this._limitProbe ??= this.createElement('div', [], { 'aria-hidden': 'true', style: 'position:absolute;visibility:hidden;height:0;overflow:hidden' });
      if (!probe.isConnected) this._wrapper.appendChild(probe);
      probe.style.width = /^\d+(\.\d+)?$/.test(raw) ? `${raw}px` : raw;
      limit = probe.getBoundingClientRect().width;
    }
    const width = this._probe.getBoundingClientRect().width;
    const narrow = width > 0 && limit > 0 && width < limit;
    if (narrow === Boolean(this._narrow)) return;
    this._narrow = narrow;
    const active = this.shadowRoot.activeElement;
    this._bar.classList.toggle('glass-pager--narrow', narrow);
    if (narrow) this._menu.close();
    // A control that went out of sight hands the focus to next.
    if (narrow && active && active !== this._prev && active !== this._next && this._bar.contains(active)) this._next.focus();
  }

  /** A page within reach: from 1 to the last page, or the last known one with total-approx. */
  _clamp(page, s = this._state()) {
    return Math.max(1, Math.min(Math.floor(page) || 1, s.last));
  }

  /** The user's wish: glk-page-change first; not cancelled, the page goes there. */
  _go(target, via) {
    const s = this._state();
    const page = via === 'next' && s.approx ? Math.max(1, Math.floor(target)) : this._clamp(target, s);
    if (page === s.page) return;
    if (this.emit('glk-page-change', { page, via }, { cancelable: true })) this.setAttribute('page', String(page));
  }

  /** The field shows the current page again. */
  _restoreField() {
    this._typing = false;
    if (this._field && this._field.value !== this._shown) this._field.value = this._shown;
  }

  /** The jump field's number, or NaN: digits, in any script, with grouping marks. */
  _typed() {
    const text = asciiDigits(this._field.value).trim();
    if (!/^[\d\s.,'\u2019\u00A0\u202F]+$/.test(text)) return NaN;
    const digits = text.replace(/\D/g, '');
    return digits ? parseInt(digits, 10) : NaN;
  }

  /**
   * A smaller total — or a larger page size set by the page — can leave the
   * page beyond the last one. Checked once the attributes of a change have
   * all arrived; glk-page-change { via: "total" } names the last page.
   */
  _queueCheck() {
    if (this._checkQueued) return;
    this._checkQueued = true;
    queueMicrotask(() => {
      this._checkQueued = false;
      if (!this.isConnected) return;
      const s = this._state();
      if (s.approx || s.asked <= s.known) return;
      if (this.emit('glk-page-change', { page: s.known, via: 'total' }, { cancelable: true })) this.setAttribute('page', String(s.known));
    });
  }

  setupEvents() {
    this._onClick = (e) => {
      const button = e.composedPath().find(node => node.classList?.contains('glass-pager__page'));
      if (!button || button.getAttribute('aria-disabled') === 'true') return;
      const { page } = this._state();
      if (button === this._prev) this._go(page - 1, 'prev');
      else if (button === this._next) this._go(page + 1, 'next');
      else this._go(Number(button.dataset.page), 'number');
    };
    this._nav.addEventListener('click', this._onClick);

    // The jump field: Enter goes, Escape restores, the focus selects.
    this._onFieldKey = (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const typed = this._typed();
        this._typing = false;
        if (Number.isFinite(typed)) this._go(typed, 'jump');
        this._restoreField();
        this._field.select();
      } else if (e.key === 'Escape' && this._field.value !== this._shown) {
        e.preventDefault();
        e.stopPropagation();                 // a dialog around stays open
        this._restoreField();
        this._field.select();
      }
    };
    this._onFieldDown = () => { this._fresh = this.shadowRoot.activeElement !== this._field; };
    this._onFieldFocus = () => this._field.select();
    // A click that gave the focus keeps the selection: the browser would
    // put the caret where the pointer was let go.
    this._onFieldUp = (e) => { if (this._fresh) { e.preventDefault(); this._fresh = false; } };
    this._onFieldBlur = () => this._restoreField();
    this._onFieldInput = () => { this._typing = true; };
    this._field.addEventListener('keydown', this._onFieldKey);
    this._field.addEventListener('mousedown', this._onFieldDown);
    this._field.addEventListener('focus', this._onFieldFocus);
    this._field.addEventListener('mouseup', this._onFieldUp);
    this._field.addEventListener('blur', this._onFieldBlur);
    this._field.addEventListener('input', this._onFieldInput);

    // A size from the menu. The menu's own event stays inside; the item is
    // checked here, once the page has not cancelled the change.
    this._onMenuSelect = (e) => {
      if (!e.composedPath().includes(this._menu)) return;
      e.stopPropagation();
      e.preventDefault();
      this._menu.close({ focus: true });
      const size = parseInt(e.detail?.value, 10);
      const s = this._state();
      if (!(size > 0) || size === s.size) return;
      const page = Math.floor(((s.page - 1) * s.size) / size) + 1;
      if (!this.emit('glk-page-size-change', { pageSize: size, page }, { cancelable: true })) return;
      this.setAttribute('page-size', String(size));
      this.setAttribute('page', String(page));
    };
    this._wrapper.addEventListener('glk-select', this._onMenuSelect);

    this._resize = new ResizeObserver(() => this._measure());
    this._resize.observe(this._probe);
    this._measure();
  }

  teardownEvents() {
    this._nav?.removeEventListener('click', this._onClick);
    this._field?.removeEventListener('keydown', this._onFieldKey);
    this._field?.removeEventListener('mousedown', this._onFieldDown);
    this._field?.removeEventListener('focus', this._onFieldFocus);
    this._field?.removeEventListener('mouseup', this._onFieldUp);
    this._field?.removeEventListener('blur', this._onFieldBlur);
    this._field?.removeEventListener('input', this._onFieldInput);
    this._wrapper?.removeEventListener('glk-select', this._onMenuSelect);
    this._resize?.disconnect();
  }

  onAttributeChanged(name) {
    this._update();
    if (name === 'total' || name === 'page-size' || name === 'total-approx') this._queueCheck();
  }

  /** The page shown, from 1; a page beyond the last reads as the last. */
  get page() { return this._state().page; }
  set page(v) { this.setAttribute('page', String(Math.max(1, Math.floor(Number(v)) || 1))); }

  /** Rows per page: the attribute, else the first of page-sizes, else 25. */
  get pageSize() {
    const n = parseInt(this.getAttribute('page-size'), 10);
    return n > 0 ? n : (this.pageSizes[0] || 25);
  }
  set pageSize(v) { this.setAttribute('page-size', String(v)); }

  get total() {
    const n = parseInt(this.getAttribute('total'), 10);
    return n > 0 ? n : 0;
  }
  set total(v) { this.setAttribute('total', String(v)); }

  /** The total is a lower bound. */
  get totalApprox() { return this.getBoolAttr('total-approx'); }
  set totalApprox(v) { this.setBoolAttr('total-approx', v); }

  /** The sizes of the menu, in their order. */
  get pageSizes() {
    return (this.getAttribute('page-sizes') || '').split(/[\s,]+/).map(v => parseInt(v, 10)).filter(v => v > 0);
  }
  set pageSizes(v) {
    const list = Array.isArray(v) ? v.join(',') : String(v ?? '');
    if (list) this.setAttribute('page-sizes', list); else this.removeAttribute('page-sizes');
  }

  /** The most slots of the row, the gaps counted: 7, at least 5. */
  get numbers() {
    const n = parseInt(this.getAttribute('numbers'), 10);
    return Number.isFinite(n) ? Math.max(5, n) : 7;
  }
  set numbers(v) { this.setAttribute('numbers', String(v)); }

  /** The pages the total makes; with total-approx, those known so far. */
  get pages() { return this._state().known; }

  /** Whether the row is narrower than narrow-below now. */
  get narrow() { return Boolean(this._narrow); }
}

customElements.define('glk-pager', GlkPager);

export { GlkPager };

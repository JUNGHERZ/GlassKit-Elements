import { GlkElement } from './base.js';
import { a as place } from './shared/patch-DwCYIpay.js';
import { resolveLocale, ownWord, ENGLISH, isEnglish } from './words.js';
import '@jungherz-de/glasskit/glasskit-styles.js';

// A few periods side by side (since 1.44.0) — the records per week under a
// date column, the orders per month in a tile: GlassKit's .glass-columns,
// one small column per period, every one in the quiet grey and the current
// one in --gl-palette-1, without text of its own. The figure in text beside
// it is the information ("96 per week"); the columns repeat it and are
// named from their data as an image: "Records per week: W38 84, W39 86, …,
// W49 41 (current)" — label, then each period (period-labels) with its
// value in the page's language, the current one marked (current-label).
// The role sits on the element itself (img; group with interactive, named
// by label), so aria-label or aria-labelledby on it name it directly.
// --gl-columns-height sets the height of the small mark (16px; 20px in a
// tile), --gl-columns-axis-height that of the plot with an axis (80px).
//
// A column is as high as its share of max — the largest value without
// one; a value above zero is at least 2px high, a value at zero has its
// place and no column. axis draws the scale: a taller plot whose columns
// share its width, lines at the half and the top, the figures of 0, the
// half and the top at its end, and the first and the last period below;
// without max the top is the next round figure above the largest (94 →
// 100).
//
// interactive turns the columns into buttons as high as the plot, named
// by column-label ("{period}, {value}"; the current one adds its mark),
// with GlassKit's focus ring; a click emits glk-column {index, period,
// value, current}. Without it the columns take no focus. In the small
// mark a column is 6px wide: give interactive columns the axis, or the
// same choice elsewhere on the page.
//
// Attributes: values (JSON array, or numbers with commas between), current
//             (the index of the current period; negative counts from the
//             end), period-labels (JSON array), max, axis, interactive,
//             label, current-label ("current"), column-label, locale
// Properties: values, current, periodLabels, max, axis, interactive, label
// Events:     glk-column
// Parts:      columns (the well; with axis the whole), plot, column (each;
//             the current one also current), axis, periods

const formats = new Map();
function numberFormat(locale, options = {}) {
  const key = `${locale}|${JSON.stringify(options)}`;
  let f = formats.get(key);
  if (!f) {
    try { f = new Intl.NumberFormat(locale, options); } catch { f = new Intl.NumberFormat('en', options); }
    formats.set(key, f);
  }
  return f;
}

function parseList(text) {
  if (text === null || text === undefined) return [];
  if (Array.isArray(text)) return text;
  try {
    const v = JSON.parse(text);
    if (Array.isArray(v)) return v;
  } catch { /* numbers with commas between */ }
  return String(text).split(',').map(s => s.trim()).filter(Boolean);
}

/** The next round figure at or above n: 1, 2, 2.5 or 5 times a power of ten. */
function roundUp(n) {
  if (!(n > 0)) return 1;
  const p = 10 ** Math.floor(Math.log10(n));
  for (const m of [1, 2, 2.5, 5, 10]) if (m * p >= n - 1e-9) return m * p;
  return 10 * p;
}

class GlkColumns extends GlkElement {
  static get observedAttributes() {
    return ['values', 'current', 'period-labels', 'max', 'axis', 'interactive', 'label', 'current-label', 'column-label', 'locale'];
  }

  constructor() {
    super();
    this._internals = this.attachInternals();
  }

  render() {
    this._root = this.createElement('div', ['glass-columns'], { part: 'columns' });
    this._plot = this.createElement('div', ['glass-columns__plot'], { part: 'plot' });
    this._axis = this.createElement('div', ['glass-columns__axis'], { part: 'axis', 'aria-hidden': 'true' });
    this._periods = this.createElement('div', ['glass-columns__periods'], { part: 'periods', 'aria-hidden': 'true' });
    this._wrapper.appendChild(this._root);
    this._cols = [];
    this._keys = [];
    this._apply();
  }

  setupEvents() {
    this._onClick = (e) => {
      const el = e.target.closest?.('[data-index]');
      if (!el || !this.interactive || !this._model) return;
      const i = Number(el.dataset.index), m = this._model;
      this.emit('glk-column', { index: i, period: m.periods[i] ?? null, value: m.values[i], current: i === m.current });
    };
    this._root.addEventListener('click', this._onClick);
  }

  teardownEvents() {
    this._root?.removeEventListener('click', this._onClick);
  }

  onAttributeChanged() { this._apply(); }

  _wordsChanged() { this._apply(); }

  _apply() {
    if (!this._root) return;
    const values = this.values;
    const periods = this.periodLabels;
    const current = this.current;
    const axis = this.axis, interactive = this.interactive;
    const largest = values.reduce((m, v) => Math.max(m, v), 0);
    const maxAttr = Number(this.getAttribute('max'));
    const max = maxAttr > 0 ? maxAttr : (axis ? roundUp(largest) : largest || 1);
    this._model = { values, periods, current };

    const locale = resolveLocale(this.getAttribute('locale'), this);
    const fmt = numberFormat(locale);
    // The mark: current-label, the page's word, or English. The English word
    // stands beside German figures only where it is needed, in the name; the
    // line below the plot shows it on an English page (since 1.45.0, #111).
    // There the colour of the column marks it already.
    const own = this.getAttribute('current-label') || ownWord('current', locale);
    const mark = own || ENGLISH.current;
    const shown = own || isEnglish(locale) ? ` (${mark})` : '';
    const periodOf = i => (periods[i] !== undefined && periods[i] !== null ? String(periods[i]) : '');
    const said = i => [periodOf(i), fmt.format(values[i])].filter(Boolean).join(' ') + (i === current ? ` (${mark})` : '');

    // Small: the columns lie in the root, the well; with the axis the
    // root is a grid of the plot, the figures and the periods.
    this._root.className = ['glass-columns', ...(axis ? ['glass-columns--axis'] : [])].join(' ');
    const holder = axis ? this._plot : this._root;
    const tag = interactive ? 'button' : 'span';
    const pattern = this.getAttribute('column-label') || '{period}, {value}';
    // A period that is still there, known by its label, keeps its column
    // (since 1.47.0): a press on it and the focus outlive a row that moves
    // on by a month.
    const there = new Map();
    this._cols.forEach((el, i) => there.set(this._keys[i], [...(there.get(this._keys[i]) ?? []), el]));
    this._keys = values.map((_, i) => periodOf(i) || `#${i}`);
    const cols = values.map((v, i) => {
      let el = there.get(this._keys[i])?.shift();
      if (!el || el.localName !== tag) {
        el = document.createElement(tag);
        if (interactive) el.type = 'button';
      }
      el.dataset.index = String(i);
      el.className = ['glass-columns__col', ...(i === current ? ['glass-columns__col--current'] : [])].join(' ');
      el.setAttribute('part', i === current ? 'column current' : 'column');
      const share = Math.min(1, v / max);
      el.style.blockSize = v > 0 ? `max(2px, ${share * 100}%)` : '0px';
      if (interactive) {
        const name = pattern.replaceAll('{period}', periodOf(i) || String(i + 1)).replaceAll('{value}', fmt.format(v));
        el.setAttribute('aria-label', i === current ? `${name} (${mark})` : name);
      } else {
        el.removeAttribute('aria-label');
      }
      return el;
    });
    const lost = this._cols.includes(this._shadow.activeElement) && !cols.includes(this._shadow.activeElement);
    this._cols = cols;
    place(holder, cols);
    if (lost) this.focus({ preventScroll: true });

    if (axis) {
      const compact = max >= 10000 ? numberFormat(locale, { notation: 'compact' }) : fmt;
      const ticks = [max, max / 2, 0].map(n => {
        const s = document.createElement('span');
        s.textContent = compact.format(n);
        return s;
      });
      this._axis.replaceChildren(...ticks);
      const first = document.createElement('span'), last = document.createElement('span');
      first.textContent = periodOf(0);
      const end = values.length - 1;
      last.textContent = end > 0 ? periodOf(end) + (end === current && periodOf(end) ? shown : '') : '';
      this._periods.replaceChildren(first, last);
      this._periods.hidden = !(periodOf(0) || periodOf(end));
      if (this._plot.parentNode !== this._root) this._root.replaceChildren(this._plot, this._axis, this._periods);
    } else if (this._plot.parentNode === this._root) {
      this._root.replaceChildren(...cols);
    }

    // The element is the mark: an image named from its data, or a group
    // of buttons named by label.
    const label = this.getAttribute('label') || '';
    const data = values.map((_, i) => said(i)).join(', ');
    this._internals.role = interactive ? 'group' : 'img';
    this._internals.ariaLabel = interactive ? (label || null) : ([label, data].filter(Boolean).join(': ') || null);
  }

  /** The values, as numbers; anything else counts as 0. */
  get values() {
    return parseList(this.getAttribute('values')).map(v => Math.max(0, Number(v) || 0));
  }
  set values(v) { this.setAttribute('values', typeof v === 'string' ? v : JSON.stringify(v ?? [])); }

  get periodLabels() { return parseList(this.getAttribute('period-labels')).map(v => String(v ?? '')); }
  set periodLabels(v) {
    if (v === null || v === undefined) this.removeAttribute('period-labels');
    else this.setAttribute('period-labels', typeof v === 'string' ? v : JSON.stringify(v));
  }

  /** The index of the current period, or null; a negative one counts from the end. */
  get current() {
    const n = Number.parseInt(this.getAttribute('current'), 10);
    if (!Number.isInteger(n)) return null;
    const count = this.values.length, i = n < 0 ? count + n : n;
    return i >= 0 && i < count ? i : null;
  }
  set current(v) {
    if (v === null || v === undefined) this.removeAttribute('current');
    else this.setAttribute('current', String(v));
  }

  get max() {
    const n = Number(this.getAttribute('max'));
    return n > 0 ? n : null;
  }
  set max(v) {
    if (v === null || v === undefined) this.removeAttribute('max');
    else this.setAttribute('max', String(v));
  }

  get axis() { return this.getBoolAttr('axis'); }
  set axis(v) { this.setBoolAttr('axis', v); }

  get interactive() { return this.getBoolAttr('interactive'); }
  set interactive(v) { this.setBoolAttr('interactive', v); }

  get label() { return this.getAttribute('label') || ''; }
  set label(v) { if (v) this.setAttribute('label', v); else this.removeAttribute('label'); }

  /** The first column takes the focus when they are buttons. */
  focus(options) {
    if (this.interactive && this._cols?.[0]) this._cols[0].focus(options);
    else super.focus(options);
  }
}

customElements.define('glk-columns', GlkColumns);

export { GlkColumns };

import { GlkElement } from './base.js';
import { s as setText, a as place } from './shared/patch-DwCYIpay.js';
import { resolveLocale } from './words.js';
import '@jungherz-de/glasskit/glasskit-styles.js';

// How a whole splits into its values (since 1.44.0) — the status of the
// records under a table, the answers to a question: GlassKit's
// .glass-distribution, one thin bar split into parts in proportion to
// their counts, without text of its own. The figure in text beside it is
// the information ("79 % Open"); the bar repeats it and is named from its
// data as an image: "Status of 1,238 records: Open 980, Pending 221, Done
// 37" — label, then each part with its count in the page's language. The
// role sits on the element itself (img; list with variant="list"; group
// with interactive, named by label), so aria-label or aria-labelledby on
// it name it directly.
//
// parts is a list of {label, value, tone?}. The first three take the
// palette, --gl-palette-1 to -3 (colored, 0 to 3), every further one the
// quiet grey of "other". The colour follows the value's place in the list,
// never its rank: the page passes the values in their own order (Open,
// Pending, Done) and keeps a filtered one with value 0 — a part at zero
// draws nothing and keeps its colour, and so do the others. tone pins a
// colour: 1, 2 or 3 for the palette, "other", or a CSS colour. With more
// than max-parts values the largest max-parts − 1 keep a part of their
// own, in their order, and the rest is one part "Other" (other-label) at
// the end.
//
// variant="list" shows the same parts as rows, the detail behind the bar
// — in a <glk-popover> at a summary cell, say: each value's name in a
// badge of its colour, a bar as long as its share of the largest, the
// count and the share, in tabular figures; a value at zero has its row.
//
// interactive turns parts and rows into buttons, named by part-label
// ("{label}, {value}, {share}"; "{label}, {value} records, filter"), with
// GlassKit's focus ring; a click emits glk-part {index, label, value,
// share} — index -1 and indexes [...] for the part that holds the rest.
// Without it the marks take no focus.
//
// Attributes: parts (JSON), label, colored (3), max-parts (20),
//             other-label ("Other"), variant (list), interactive,
//             part-label, size (sm: 4px parts), locale (default the page's
//             language)
// Properties: parts (an array, or JSON), label, colored, maxParts,
//             variant, interactive, total (read-only: the sum)
// Events:     glk-part
// Parts:      bar (the well), part (each part of the bar), list, row,
//             name, row-bar, count, share

const PALETTE = 3;
const formats = new Map();

/** A cached Intl.NumberFormat; an unknown locale falls back to English. */
function numberFormat(locale, options = {}) {
  const key = `${locale}|${JSON.stringify(options)}`;
  let f = formats.get(key);
  if (!f) {
    try { f = new Intl.NumberFormat(locale, options); } catch { f = new Intl.NumberFormat('en', options); }
    formats.set(key, f);
  }
  return f;
}

/** A share as a percentage: one decimal below 1 %, none above. */
function percent(locale, share) {
  return numberFormat(locale, { style: 'percent', maximumFractionDigits: share > 0 && share < 0.01 ? 1 : 0 }).format(share);
}

function parseParts(value) {
  let list = value;
  if (typeof value === 'string') {
    try { list = JSON.parse(value); } catch { list = []; }
  }
  if (!Array.isArray(list)) return [];
  return list.map(p => ({
    label: String(p?.label ?? ''),
    value: Math.max(0, Number(p?.value) || 0),
    tone: p?.tone ?? null
  }));
}

/** A part's colour: a palette place (1–3), "other", or a CSS colour. */
function toneOf(tone, index, colored) {
  const t = typeof tone === 'string' ? tone.trim() : tone;
  if (t === 1 || t === 2 || t === 3 || t === '1' || t === '2' || t === '3') return { slot: Number(t) };
  if (t === 'other') return { slot: 'other' };
  if (typeof t === 'string' && t && CSS.supports('color', t)) return { color: t };
  return { slot: index < colored ? index + 1 : 'other' };
}

class GlkDistribution extends GlkElement {
  static get observedAttributes() {
    return ['parts', 'label', 'colored', 'max-parts', 'other-label', 'variant', 'interactive', 'part-label', 'size', 'locale'];
  }

  constructor() {
    super();
    this._internals = this.attachInternals();
    this._data = null;
  }

  render() {
    this._data ??= parseParts(this.getAttribute('parts'));
    this._box = this.createElement('div', ['glass-distribution']);
    this._wrapper.appendChild(this._box);
    this._els = [];
    this._names = [];
    this._apply();
  }

  setupEvents() {
    this._onClick = (e) => {
      const el = e.target.closest?.('[data-index]');
      if (!el || !this.interactive || !this._model) return;
      const item = this._model.items[Number(el.dataset.index)];
      if (!item) return;
      const detail = { index: item.index, label: item.label, value: item.value, share: this._model.total ? item.value / this._model.total : 0 };
      if (item.indexes) detail.indexes = item.indexes.slice();
      this.emit('glk-part', detail);
    };
    this._box.addEventListener('click', this._onClick);
  }

  teardownEvents() {
    this._box?.removeEventListener('click', this._onClick);
  }

  onAttributeChanged(name) {
    if (name === 'parts') this._data = parseParts(this.getAttribute('parts'));
    this._apply();
  }

  _wordsChanged() { this._apply(); }

  /** The parts as drawn: their colour, and the rest folded into one part past max-parts. */
  _computeModel() {
    const colored = Math.min(PALETTE, Math.max(0, this.colored));
    let items = (this._data ?? []).map((p, index) => ({ index, label: p.label, value: p.value, tone: toneOf(p.tone, index, colored) }));
    const maxParts = this.maxParts;
    if (items.length > maxParts) {
      const keep = new Set(items.slice().sort((a, b) => b.value - a.value || a.index - b.index)
        .slice(0, maxParts - 1).map(it => it.index));
      const rest = items.filter(it => !keep.has(it.index));
      items = items.filter(it => keep.has(it.index));
      items.push({
        index: -1, label: this._word('other', 'other-label'),
        value: rest.reduce((s, it) => s + it.value, 0), tone: { slot: 'other' }, indexes: rest.map(it => it.index)
      });
    }
    const total = items.reduce((s, it) => s + it.value, 0);
    const largest = items.reduce((m, it) => Math.max(m, it.value), 0);
    return { items, total, largest };
  }

  _apply() {
    if (!this._box) return;
    const model = this._model = this._computeModel();
    const locale = resolveLocale(this.getAttribute('locale'), this);
    const count = v => numberFormat(locale).format(v);
    const share = v => percent(locale, model.total ? v / model.total : 0);
    const list = this.variant === 'list', interactive = this.interactive;
    const label = this.getAttribute('label') || '';

    this._box.className = ['glass-distribution', ...(list ? ['glass-distribution--list'] : []),
      ...(this.getAttribute('size') === 'sm' ? ['glass-distribution--sm'] : [])].join(' ');
    this._box.setAttribute('part', list ? 'list' : 'bar');

    const pattern = this.getAttribute('part-label') || '{label}, {value}, {share}';
    const nameOf = it => pattern.replaceAll('{label}', it.label).replaceAll('{value}', count(it.value)).replaceAll('{share}', share(it.value));
    const tag = interactive ? 'button' : (list ? 'div' : 'span');
    // A part that is still there, known by its label, keeps its node (since
    // 1.47.0): a press on it and the focus outlive one part more or less.
    const there = new Map();
    this._els.forEach((el, i) => there.set(this._names[i], [...(there.get(this._names[i]) ?? []), el]));
    this._names = model.items.map(it => it.label);
    const els = model.items.map((it, i) => {
      let el = there.get(it.label)?.shift();
      if (!el || el.localName !== tag || el.dataset.kind !== (list ? 'row' : 'part')) {
        el = document.createElement(tag);
        el.dataset.kind = list ? 'row' : 'part';
        if (interactive) el.type = 'button';
        if (list) {
          const name = this.createElement('span', ['glass-badge', 'glass-badge--tone', 'glass-distribution__name'], { part: 'name' });
          name.appendChild(document.createElement('span'));
          el.append(name,
            this.createElement('span', ['glass-distribution__bar'], { part: 'row-bar', 'aria-hidden': 'true' }),
            this.createElement('span', ['glass-distribution__count'], { part: 'count' }),
            this.createElement('span', ['glass-distribution__share'], { part: 'share' }));
        }
      }
      el.dataset.index = String(i);
      const base = list ? 'glass-distribution__row' : 'glass-distribution__part';
      el.className = [base, ...(it.tone.slot && it.tone.slot !== 1 ? [`${base}--${it.tone.slot}`] : [])].join(' ');
      if (it.tone.color) el.style.setProperty('--gl-figure-tone', it.tone.color);
      else el.style.removeProperty('--gl-figure-tone');
      el.setAttribute('part', list ? 'row' : 'part');
      if (list) {
        const [name, bar, num, pct] = el.children;
        setText(name.firstChild, it.label);
        bar.hidden = it.value <= 0;
        bar.style.inlineSize = `${model.largest ? it.value / model.largest * 100 : 0}%`;
        setText(num, count(it.value));
        setText(pct, share(it.value));
        el.hidden = false;
        if (interactive) el.removeAttribute('role'); else el.setAttribute('role', 'listitem');
      } else {
        // Grown by its share of the total: a sum below 1 would leave room.
        el.style.flexGrow = String(model.total ? it.value / model.total * 1000 : 0);
        el.hidden = it.value <= 0;
      }
      if (interactive) el.setAttribute('aria-label', nameOf(it));
      else el.removeAttribute('aria-label');
      return el;
    });
    const lost = this._els.includes(this._shadow.activeElement) && !els.includes(this._shadow.activeElement);
    place(this._box, els);
    this._els = els;
    if (lost) this.focus({ preventScroll: true });

    // The element is the mark (role and name on the host, so aria-label
    // or aria-labelledby on it name it directly): an image named from its
    // data; a list of rows; a group of buttons.
    const data = model.items.map(it => `${it.label} ${count(it.value)}`).join(', ');
    this._internals.role = interactive ? 'group' : (list ? 'list' : 'img');
    this._internals.ariaLabel = interactive || list ? (label || null) : ([label, data].filter(Boolean).join(': ') || null);
  }

  /** The parts as set: an array of {label, value, tone?}. */
  get parts() { return (this._data ?? []).map(p => ({ ...p })); }
  set parts(v) {
    this._data = parseParts(v ?? []);
    this._apply();
  }

  /** The sum of the values. */
  get total() { return (this._data ?? []).reduce((s, p) => s + p.value, 0); }

  get label() { return this.getAttribute('label') || ''; }
  set label(v) { if (v) this.setAttribute('label', v); else this.removeAttribute('label'); }

  /** How many values take a palette colour, 0 to 3 (default 3). */
  get colored() {
    const n = Number.parseInt(this.getAttribute('colored'), 10);
    return Number.isInteger(n) ? Math.min(PALETTE, Math.max(0, n)) : PALETTE;
  }
  set colored(v) { this.setAttribute('colored', String(v)); }

  /** At most this many parts, the last one holding the rest (default 20, least 2). */
  get maxParts() {
    const n = Number.parseInt(this.getAttribute('max-parts'), 10);
    return Number.isInteger(n) ? Math.max(2, n) : 20;
  }
  set maxParts(v) { this.setAttribute('max-parts', String(v)); }

  /** "list", or null for the bar. */
  get variant() { return this.getAttribute('variant') === 'list' ? 'list' : null; }
  set variant(v) { if (v === 'list') this.setAttribute('variant', 'list'); else this.removeAttribute('variant'); }

  get interactive() { return this.getBoolAttr('interactive'); }
  set interactive(v) { this.setBoolAttr('interactive', v); }

  /** The first part or row takes the focus when they are buttons. */
  focus(options) {
    const first = this.interactive && this._els?.find(el => !el.hidden);
    if (first) first.focus(options);
    else super.focus(options);
  }
}

customElements.define('glk-distribution', GlkDistribution);

export { GlkDistribution };

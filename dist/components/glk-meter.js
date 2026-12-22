import { GlkElement } from './base.js';
import { resolveLocale } from './words.js';
import '@jungherz-de/glasskit/glasskit-styles.js';

// One share against its whole (since 1.44.0) — "92 % yes" in a table's
// summary row, a quota in a tile: GlassKit's .glass-meter, a fill in a
// track tinted in its tone, without text of its own. The figure in text
// beside it is the information; the meter repeats it. A measure, not the
// progress of a task: role="meter" on the element itself, with
// aria-valuenow, -min, -max and -valuetext, so aria-label or
// aria-labelledby on it name it directly. <glk-progress> stays the bar of
// a task that runs.
//
// The fill is (value − min) / (max − min) of the track; value is held
// between min and max. The value text is value-text when there is one
// ("3 of 4 seats"), the share as a percentage in the page's language
// otherwise ("92%", "92 %").
//
// tone: the colour of the fill — GlassKit's --gl-palette-1 without one;
// success, warning, error or info, the state colours in the step that
// reads on surfaces; neutral, the quiet grey of the palette; or a colour
// of the page's own, tone="#7c3aed" or tone="var(--gl-palette-2)". The
// track takes a tint of it. size="sm" draws a 4px fill (8px without).
//
// Attributes: value, min (default 0), max (default 100), label,
//             value-text, tone, size (sm), locale (default the page's
//             language)
// Properties: value, min, max, valueText, tone, size
// Parts:      meter (the track), fill

const TONES = ['success', 'warning', 'error', 'info', 'neutral'];

class GlkMeter extends GlkElement {
  static get observedAttributes() {
    return ['value', 'min', 'max', 'label', 'value-text', 'tone', 'size', 'locale'];
  }

  constructor() {
    super();
    this._internals = this.attachInternals();
    this._internals.role = 'meter';
  }

  render() {
    this._meter = this.createElement('div', ['glass-meter'], { part: 'meter' });
    this._fill = this.createElement('div', ['glass-meter__fill'], { part: 'fill' });
    this._meter.appendChild(this._fill);
    this._wrapper.appendChild(this._meter);
    this._apply();
  }

  onAttributeChanged() { this._apply(); }

  _wordsChanged() { this._apply(); }

  _apply() {
    if (!this._meter) return;
    const { min, max } = this._range();
    const value = Math.min(max, Math.max(min, this._number('value', min)));
    const share = (value - min) / (max - min);
    this._fill.style.inlineSize = `${share * 100}%`;

    const tone = (this.getAttribute('tone') || '').trim();
    const named = TONES.includes(tone);
    this._meter.className = ['glass-meter',
      ...(named ? [`glass-meter--${tone}`] : []),
      ...(this.getAttribute('size') === 'sm' ? ['glass-meter--sm'] : [])].join(' ');
    if (tone && !named && CSS.supports('color', tone)) this._meter.style.setProperty('--gl-meter-tone', tone);
    else this._meter.style.removeProperty('--gl-meter-tone');

    const text = this.getAttribute('value-text');
    const locale = resolveLocale(this.getAttribute('locale'), this);
    let percent;
    try {
      percent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: share > 0 && share < 0.01 ? 1 : 0 }).format(share);
    } catch {
      percent = `${Math.round(share * 100)}%`;
    }
    this._internals.ariaValueMin = String(min);
    this._internals.ariaValueMax = String(max);
    this._internals.ariaValueNow = String(value);
    this._internals.ariaValueText = text || percent;
    this._internals.ariaLabel = this.getAttribute('label') || null;
  }

  /** min and max; max falls back to min + 100 when it is missing, not a number or not above min. */
  _range() {
    const min = this._number('min', 0);
    const rawMax = this._number('max', NaN);
    return { min, max: rawMax > min ? rawMax : min + 100 };
  }

  _number(name, fallback) {
    const raw = this.getAttribute(name);
    const n = raw === null || raw.trim() === '' ? NaN : Number(raw);
    return Number.isFinite(n) ? n : fallback;
  }

  get value() { return this._number('value', this._range().min); }
  set value(v) { this.setAttribute('value', String(v)); }

  get min() { return this._range().min; }
  set min(v) { this.setAttribute('min', String(v)); }

  get max() { return this._range().max; }
  set max(v) { this.setAttribute('max', String(v)); }

  get valueText() { return this.getAttribute('value-text'); }
  set valueText(v) {
    if (v === null || v === undefined) this.removeAttribute('value-text');
    else this.setAttribute('value-text', String(v));
  }

  /** success, warning, error, info, neutral, a colour, or null for the palette's first. */
  get tone() { return this.getAttribute('tone'); }
  set tone(v) {
    if (v === null || v === undefined || v === '') this.removeAttribute('tone');
    else this.setAttribute('tone', String(v));
  }

  /** "sm", or null. */
  get size() { return this.getAttribute('size') === 'sm' ? 'sm' : null; }
  set size(v) {
    if (v === 'sm') this.setAttribute('size', 'sm');
    else this.removeAttribute('size');
  }
}

customElements.define('glk-meter', GlkMeter);

export { GlkMeter };

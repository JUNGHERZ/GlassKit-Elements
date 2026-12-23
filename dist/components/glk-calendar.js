import { GlkFormElement } from './base.js';
import { i as isoDate, f as formatters, p as parseIso, k as firstWeekday, a as parseJsonObject, c as weekdayShort, b as addDays, l as isTone } from './shared/dates-BpVj78Wi.js';
import { k as keyed, p as patch } from './shared/patch-DwCYIpay.js';
import { resolveLocale, ENGLISH } from './words.js';
import '@jungherz-de/glasskit/glasskit-styles.js';

// One month with a day to pick. Came back from EhrenPfoten in 1.16.0.
//
// Attributes: month (YYYY-MM; without it the month of the value, else of
//             today), value (YYYY-MM-DD), today (YYYY-MM-DD), min, max
//             (YYYY-MM-DD; days outside cannot be picked), marks (JSON
//             {date: tone | [tone, …]}, up to three dots), locale (default
//             the page language, else the browser's), week-start (0 = Sunday … 6 = Saturday;
//             default from the locale, Monday where the browser cannot say),
//             label (aria-label of the day group), prev-label / next-label
//             (names of the nav buttons, English by default), disabled
//             (since 1.22.3, as is a disabled fieldset around it)
// Properties: month, value, marks, locale, label, disabled
// Form:       associated — a surrounding <form> receives name=value, reset
//             restores the initial value, like <glk-segmented>
// Events:     glk-change { value } — on a pick by the user
//             glk-month { month } — when the user moves to another month
// Parts:      calendar, head, title, grid
//
// The days are buttons in a role="group" with aria-pressed on the chosen
// one, each named with its full date; the weekday row is decorative. One tab
// stop (roving tabindex): arrows move by a day or a week, Home/End to the
// ends of the week, PageUp/PageDown by a month; moving past the month's edge
// shows that month and emits glk-month. Arrows only move focus — Enter or
// Space picks — so a calendar that opens a sheet on every pick stays quiet
// while the user looks around. Days outside min/max carry aria-disabled
// rather than disabled: they stay in the arrow path and are announced, but
// neither click nor Enter picks them. A value set to another month flips the
// calendar to that month.
//
// range (since 1.43.0) picks a span: the first click — or Enter, Space —
// sets one end, the second the other, in either order; the days between are
// tinted, and while the second end waits the pointer previews the span.
// Shift with an arrow key extends the span from the day the focus left.
// value is an ISO 8601 interval, "2026-11-01/2026-11-30", the properties
// from and to its ends; glk-change { value, from, to } once both are set.
// GlassKit's .glass-calendar__day--range-start, --range-end, --in-range and
// --in-preview draw it; the two ends are pressed, and the span is said in
// a live region. presets — "today,last-7,this-month,last-month" — puts
// chips above the month that choose their span and show its month
// (today, yesterday, last-7, last-30, last-90, this-week, last-week,
// this-month, last-month, this-year, last-year; preset-labels names them,
// a JSON object by key), the chosen one marked while the span is its own;
// slot="presets" takes chips of the page's own in the same row.

const CHEVRON_LEFT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
const CHEVRON_RIGHT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
const STEPS = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
const CELLS = 42;
const MONTH = /^\d{4}-\d{2}$/;

/** "from/to" → [from, to] in order, or null. */
function parseRange(text) {
  const [a, b] = String(text ?? '').split('/');
  if (!parseIso(a) || !parseIso(b ?? a)) return null;
  const from = a, to = b ?? a;
  return from <= to ? [from, to] : [to, from];
}

/** The span of a preset, relative to today, with the week starting on weekStart. */
function presetRange(key, todayIso, weekStart) {
  const t = parseIso(todayIso);
  const day = (d) => isoDate(d);
  const startOfWeek = addDays(t, -((t.getDay() - weekStart + 7) % 7));
  switch (key) {
    case 'today': return [day(t), day(t)];
    case 'yesterday': return [day(addDays(t, -1)), day(addDays(t, -1))];
    case 'last-7': return [day(addDays(t, -6)), day(t)];
    case 'last-30': return [day(addDays(t, -29)), day(t)];
    case 'last-90': return [day(addDays(t, -89)), day(t)];
    case 'this-week': return [day(startOfWeek), day(addDays(startOfWeek, 6))];
    case 'last-week': return [day(addDays(startOfWeek, -7)), day(addDays(startOfWeek, -1))];
    case 'this-month': return [day(new Date(t.getFullYear(), t.getMonth(), 1)), day(new Date(t.getFullYear(), t.getMonth() + 1, 0))];
    case 'last-month': return [day(new Date(t.getFullYear(), t.getMonth() - 1, 1)), day(new Date(t.getFullYear(), t.getMonth(), 0))];
    case 'this-year': return [`${t.getFullYear()}-01-01`, `${t.getFullYear()}-12-31`];
    case 'last-year': return [`${t.getFullYear() - 1}-01-01`, `${t.getFullYear() - 1}-12-31`];
    default: return null;
  }
}

const hiddenText = new CSSStyleSheet();
hiddenText.replaceSync(`
  .glk-hidden-text {
    position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
    overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
    /* At the start corner of what contains it, not at its place in the
       flow (since 1.44.4): far down a long form in a scrolling body it gave
       the panel around a scroll range of its own (#107). */
    inset-block-start: 0; inset-inline-start: 0;
  }
`);

function tonesOf(entry) {
  const list = Array.isArray(entry) ? entry : [entry];
  return list.filter(isTone).slice(0, 3);
}

class GlkCalendar extends GlkFormElement {
  static get observedAttributes() {
    return ['month', 'value', 'today', 'min', 'max', 'marks', 'locale', 'week-start', 'label', 'prev-label', 'next-label', 'range', 'presets', 'preset-labels'];
  }

  static get hostStyles() { return hiddenText; }

  // Delegated focus would land on the month arrow, not on the chosen day.
  static get delegatesFocus() { return false; }

  render() {
    this._root = this.createElement('div', ['glass-calendar'], { part: 'calendar' });
    const head = this.createElement('div', ['glass-calendar__head'], { part: 'head' });
    this._prev = this.createElement('button', ['glass-calendar__nav'], { type: 'button' });
    this._prev.innerHTML = CHEVRON_LEFT;
    this._title = this.createElement('div', ['glass-calendar__title'], { part: 'title', 'aria-live': 'polite' });
    this._next = this.createElement('button', ['glass-calendar__nav'], { type: 'button' });
    this._next.innerHTML = CHEVRON_RIGHT;
    head.append(this._prev, this._title, this._next);
    this._grid = this.createElement('div', ['glass-calendar__grid'], { role: 'group', part: 'grid' });
    // Spans one click away and the span said (since 1.43.0).
    this._presets = this.createElement('div', ['glass-calendar__presets'], { part: 'presets', role: 'group', hidden: '' });
    this._presetSlot = this.createElement('slot', [], { name: 'presets' });
    this._presets.appendChild(this._presetSlot);
    this._live = this.createElement('span', ['glk-hidden-text'], { 'aria-live': 'polite' });
    this._root.append(this._presets, head, this._grid, this._live);
    this._wrapper.appendChild(this._root);
    this._initialValue = this.value;
    this._applyLabels();
    this._build();
  }

  get _todayIso() { return this.getAttribute('today') || isoDate(new Date()); }

  _build() {
    const locale = resolveLocale(this.getAttribute('locale'), this);
    const f = formatters(locale);
    const month = this.month;
    const first = parseIso(month);
    const weekStartAttr = this.hasAttribute('week-start') ? Number(this.getAttribute('week-start')) : NaN;
    this._weekStart = Number.isInteger(weekStartAttr) && weekStartAttr >= 0 && weekStartAttr <= 6 ? weekStartAttr : firstWeekday(locale);
    const marks = parseJsonObject(this.getAttribute('marks'));
    const today = this._todayIso;
    const min = this.getAttribute('min') || '';
    const max = this.getAttribute('max') || '';
    this._shown = month;
    this._title.textContent = f.month.format(first);
    const cells = [];
    const offset = (first.getDay() - this._weekStart + 7) % 7;   // cells before the 1st
    for (let i = 0; i < 7; i += 1) {
      const wd = this.createElement('span', ['glass-calendar__wd'], { 'aria-hidden': 'true' });
      wd.textContent = weekdayShort(f, addDays(first, i - offset));
      cells.push(wd);
    }
    for (let i = 0; i < CELLS; i += 1) {
      const date = addDays(first, i - offset);
      const iso = isoDate(date);
      const day = keyed(this.createElement('button', ['glass-calendar__day'], { type: 'button', 'data-value': iso, 'aria-label': f.day.format(date) }), iso);
      if (date.getMonth() !== first.getMonth()) day.classList.add('glass-calendar__day--other');
      if (iso === today) day.classList.add('glass-calendar__day--today');
      if ((min && iso < min) || (max && iso > max)) day.setAttribute('aria-disabled', 'true');
      const num = this.createElement('span');
      num.textContent = String(date.getDate());
      const dots = this.createElement('span', ['glass-calendar__marks']);
      for (const tone of tonesOf(marks[iso])) {
        dots.appendChild(this.createElement('span', ['glass-calendar__mark', `glass-calendar__mark--${tone}`]));
      }
      day.append(num, dots);
      cells.push(day);
    }
    // Days that stay keep their node: the focus, and a press that began on
    // one while the page set new marks.
    patch(this._grid, cells);
    this.applyDisabled(this._actuallyDisabled);
    this._syncValue();
    // The chips are made once and kept across months: one may hold the focus.
    if (!this._presetsBuilt) { this._presetsBuilt = true; this._buildPresets(); }
  }

  /** The preset chips (since 1.43.0), the page's own beside them. */
  _buildPresets() {
    const keys = (this.getAttribute('presets') || '').split(',').map(k => k.trim()).filter(k => Object.hasOwn(ENGLISH.presets, k));
    for (const chip of [...this._presets.querySelectorAll('button[data-preset]')]) chip.remove();
    for (const key of keys) {
      const chip = this.createElement('button', ['glass-badge', 'glass-badge--interactive'], { type: 'button', 'data-preset': key, 'aria-pressed': 'false' });
      this._presets.insertBefore(chip, this._presetSlot);
    }
    this._labelPresets();
    this._applyPresets();
  }

  /** The chips' texts: preset-labels, the page's words, English. */
  _labelPresets() {
    let labels = {};
    try { labels = JSON.parse(this.getAttribute('preset-labels') || '{}') || {}; } catch { labels = {}; }
    for (const chip of this._presets.querySelectorAll('button[data-preset]')) {
      chip.textContent = String(labels[chip.dataset.preset] ?? this._word(`presets.${chip.dataset.preset}`));
    }
  }

  _wordsChanged(lang) {
    this._applyLabels();
    this._labelPresets();
    if (!lang) return;
    // The days are made anew: the one that held the focus takes it again.
    const { activeElement } = this._shadow;
    const iso = this._grid.contains(activeElement) ? activeElement.dataset.value : '';
    this._build();
    if (!iso) return;
    const day = this._dayFor(iso);
    if (day) this._setTabStop(day);
    this.focus({ preventScroll: true });
  }

  /** The chips show while there are any; the one whose span is the value is pressed. */
  _applyPresets() {
    if (!this._presets) return;
    const chips = [...this._presets.querySelectorAll('button[data-preset]')];
    this._presets.hidden = !this.range || (!chips.length && this._presetSlot.assignedElements().length === 0);
    const range = parseRange(this.value);
    for (const chip of chips) {
      const span = presetRange(chip.dataset.preset, this._todayIso, this._weekStart ?? 1);
      const on = Boolean(range && span && range[0] === span[0] && range[1] === span[1]);
      chip.setAttribute('aria-pressed', String(on));
      chip.classList.toggle('glass-badge--selected', on);
      chip.disabled = this._actuallyDisabled;
    }
  }

  // Disabled as a whole: the arrows and every day. The days of another month
  // are built again, so _build() hands the state on to them too.
  applyDisabled(disabled) {
    for (const button of [this._prev, this._next, ...this._days()]) button.disabled = disabled;
    this._applyPresets?.();
  }

  _days() { return [...this._grid.querySelectorAll('button[data-value]')]; }
  _dayFor(iso) { return this._grid.querySelector(`button[data-value="${iso}"]`); }

  _syncValue() {
    const value = this.value;
    let pressed = null;
    if (this.range) {
      // A span: its ends pressed, the days between on the band; a first end
      // that waits for the second, and the span the pointer would choose.
      const range = this._pending ? [this._pending, this._pending] : parseRange(value);
      const preview = this._pending && this._hover ? [this._pending, this._hover].sort() : null;
      // While previewing, the ends drawn are the preview's.
      const ends = preview ?? range;
      for (const day of this._days()) {
        const iso = day.dataset.value;
        const start = Boolean(ends && iso === ends[0]), end = Boolean(ends && iso === ends[1]);
        const inside = Boolean(!preview && range && iso > range[0] && iso < range[1]);
        const previewed = Boolean(preview && iso > preview[0] && iso < preview[1]);
        day.classList.toggle('glass-calendar__day--range-start', start);
        day.classList.toggle('glass-calendar__day--range-end', end);
        day.classList.toggle('glass-calendar__day--in-range', inside);
        day.classList.toggle('glass-calendar__day--in-preview', previewed);
        const chosen = Boolean(range && (iso === range[0] || iso === range[1]));
        day.setAttribute('aria-pressed', String(chosen));
        if (chosen && !pressed) pressed = day;
      }
      if (this._focusAt) pressed = this._dayFor(this._focusAt) ?? pressed;
    } else {
      for (const day of this._days()) {
        const on = day.dataset.value === value;
        day.setAttribute('aria-pressed', String(on));
        for (const c of ['glass-calendar__day--range-start', 'glass-calendar__day--range-end', 'glass-calendar__day--in-range', 'glass-calendar__day--in-preview']) day.classList.remove(c);
        if (on) pressed = day;
      }
    }
    const today = this._todayIso;
    const fallback = today.startsWith(this._shown) ? this._dayFor(today) : this._dayFor(`${this._shown}-01`);
    this._setTabStop(pressed ?? fallback ?? this._days()[0]);
    this.setFormValue(value);
    this._applyPresets();
  }

  _setTabStop(target) {
    for (const day of this._days()) day.tabIndex = day === target ? 0 : -1;
  }

  _applyLabels() {
    const label = this.getAttribute('label');
    if (label) this._grid.setAttribute('aria-label', label);
    else this._grid.removeAttribute('aria-label');
    this._prev.setAttribute('aria-label', this._word('calendar.prev', 'prev-label'));
    this._next.setAttribute('aria-label', this._word('calendar.next', 'next-label'));
  }

  // Show another month because the user asked for it — nav buttons or a key
  // that crossed the month's edge. Setting the attribute rebuilds the grid.
  _show(month) {
    this.month = month;
    this.emit('glk-month', { month });
  }

  _shift(delta) {
    const first = parseIso(this.month);
    const next = new Date(first.getFullYear(), first.getMonth() + delta, 1);
    this._show(isoDate(next).slice(0, 7));
  }

  _focusDay(date) {
    const iso = isoDate(date);
    if (!iso.startsWith(this._shown)) this._show(iso.slice(0, 7));
    const day = this._dayFor(iso);
    if (!day) return;
    this._setTabStop(day);
    day.focus();
  }

  _pick(value) {
    if (this.range) { this._pickEnd(value); return; }
    if (value === this.value) return;
    this.value = value;
    this.emit('glk-change', { value });
  }

  /** One end of a span (since 1.43.0): the first waits, the second sets it. */
  _pickEnd(iso) {
    this._focusAt = iso;
    if (!this._pending) {
      this._pending = iso;
      this._hover = null;
      this._syncValue();
      return;
    }
    const [from, to] = [this._pending, iso].sort();
    this._pending = null;
    this._hover = null;
    this._setRange(from, to);
  }

  /** Sets a span as the user's choice: value, the live region, glk-change. */
  _setRange(from, to, extra = {}) {
    const value = `${from}/${to}`;
    const f = formatters(resolveLocale(this.getAttribute('locale'), this));
    this._live.textContent = from === to ? f.day.format(parseIso(from)) : `${f.day.format(parseIso(from))} – ${f.day.format(parseIso(to))}`;
    if (value === this.value) { this._syncValue(); return; }
    this.value = value;
    this.emit('glk-change', { value, from, to, ...extra });
  }

  setupEvents() {
    this._onPrev = () => this._shift(-1);
    this._onNext = () => this._shift(1);
    this._onClick = (event) => {
      const day = event.target.closest('button[data-value]');
      if (!day) return;
      this._setTabStop(day);
      if (day.getAttribute('aria-disabled') === 'true') return;
      this._pick(day.dataset.value);
    };
    // The span the pointer would choose while the first end waits.
    this._onOver = (event) => {
      if (!this.range || !this._pending) return;
      const day = event.target.closest?.('button[data-value]');
      const iso = day && day.getAttribute('aria-disabled') !== 'true' ? day.dataset.value : null;
      if (iso === this._hover) return;
      this._hover = iso;
      this._syncValue();
    };
    this._onPreset = (event) => {
      const chip = event.target.closest?.('button[data-preset]');
      if (!chip) return;
      const span = presetRange(chip.dataset.preset, this._todayIso, this._weekStart ?? 1);
      if (!span) return;
      this._pending = null;
      this._hover = null;
      this._focusAt = null;
      if (span[1].slice(0, 7) !== this._shown) this._show(span[1].slice(0, 7));
      this._setRange(span[0], span[1], { preset: chip.dataset.preset });
    };
    this._onPresetSlot = () => this._applyPresets();
    this._onKeydown = (event) => {
      const from = event.target.closest('button[data-value]');
      if (!from) return;
      const date = parseIso(from.dataset.value);
      // Escape lets go of a first end that waits.
      if (event.key === 'Escape' && this.range && this._pending) {
        event.preventDefault();
        this._pending = null;
        this._hover = null;
        this._syncValue();
        return;
      }
      const weekday = (date.getDay() - this._weekStart + 7) % 7;
      let target;
      if (event.key in STEPS) target = addDays(date, STEPS[event.key]);
      else if (event.key === 'Home') target = addDays(date, -weekday);
      else if (event.key === 'End') target = addDays(date, 6 - weekday);
      else if (event.key === 'PageUp' || event.key === 'PageDown') {
        const months = event.key === 'PageUp' ? -1 : 1;
        const last = new Date(date.getFullYear(), date.getMonth() + months + 1, 0).getDate();
        target = new Date(date.getFullYear(), date.getMonth() + months, Math.min(date.getDate(), last));
      } else return;
      event.preventDefault();
      // Shift with a key extends the span from the day the focus leaves.
      if (this.range && event.shiftKey && from.getAttribute('aria-disabled') !== 'true') {
        if (!this._pending) this._pending = from.dataset.value;
        this._hover = isoDate(target);
      }
      this._focusDay(target);
      if (this.range && event.shiftKey) this._syncValue();
    };
    this._prev.addEventListener('click', this._onPrev);
    this._next.addEventListener('click', this._onNext);
    this._grid.addEventListener('click', this._onClick);
    this._grid.addEventListener('pointerover', this._onOver);
    this._grid.addEventListener('keydown', this._onKeydown);
    this._presets.addEventListener('click', this._onPreset);
    this._presetSlot.addEventListener('slotchange', this._onPresetSlot);
  }

  teardownEvents() {
    this._prev?.removeEventListener('click', this._onPrev);
    this._next?.removeEventListener('click', this._onNext);
    this._grid?.removeEventListener('click', this._onClick);
    this._grid?.removeEventListener('pointerover', this._onOver);
    this._grid?.removeEventListener('keydown', this._onKeydown);
    this._presets?.removeEventListener('click', this._onPreset);
    this._presetSlot?.removeEventListener('slotchange', this._onPresetSlot);
  }

  onAttributeChanged(name) {
    if (!this._grid) return;
    switch (name) {
      case 'value': {
        const value = this.value;
        // A span flips the month only when neither end lies in the one shown.
        const ends = this.range ? (parseRange(value) ?? []) : [value];
        if (value && ends.length && !ends.some(end => end.startsWith(this._shown))) this.month = ends[0].slice(0, 7);   // rebuilds via 'month'
        else this._syncValue();
        break;
      }
      case 'range':
        this._pending = null;
        this._hover = null;
        this._build();
        break;
      case 'presets':
      case 'preset-labels':
        this._buildPresets();
        break;
      case 'label':
      case 'prev-label':
      case 'next-label':
        this._applyLabels();
        break;
      default:
        this._build();
    }
  }

  resetValue() { this.value = this._initialValue; }
  restoreValue(state) { if (typeof state === 'string') this.value = state; }

  /** The day that is the tab stop takes the focus, the one Tab reaches (since 1.33.2). */
  focus(options) {
    const day = this._grid && this._days().find(button => button.tabIndex === 0 && !button.disabled);
    if (day) day.focus(options);
    else super.focus(options);
  }

  get month() {
    const attr = this.getAttribute('month');
    if (attr && MONTH.test(attr) && parseIso(attr)) return attr;
    const value = this.range ? (parseRange(this.value)?.[1] ?? '') : this.value;
    return (value && parseIso(value) ? value : this._todayIso).slice(0, 7);
  }
  set month(v) {
    if (v && MONTH.test(String(v))) this.setAttribute('month', String(v));
    else this.removeAttribute('month');
  }

  get value() { return this.getAttribute('value') ?? ''; }
  set value(v) {
    if (v == null || v === '') this.removeAttribute('value');
    else this.setAttribute('value', String(v));
  }

  /** A span is picked (since 1.43.0). */
  get range() { return this.getBoolAttr('range'); }
  set range(v) { this.setBoolAttr('range', v); }

  /** The span's first day, or null (since 1.43.0). */
  get from() { return this.range ? (parseRange(this.value)?.[0] ?? null) : null; }

  /** The span's last day, or null (since 1.43.0). */
  get to() { return this.range ? (parseRange(this.value)?.[1] ?? null) : null; }

  get marks() { return parseJsonObject(this.getAttribute('marks')); }
  set marks(v) { this.setAttribute('marks', typeof v === 'string' ? v : JSON.stringify(v ?? {})); }

  get locale() { return resolveLocale(this.getAttribute('locale'), this); }
  set locale(v) {
    if (v) this.setAttribute('locale', v);
    else this.removeAttribute('locale');
  }

  get label() { return this.getAttribute('label') || ''; }
  set label(v) {
    if (v) this.setAttribute('label', v);
    else this.removeAttribute('label');
  }
}

customElements.define('glk-calendar', GlkCalendar);

export { GlkCalendar };

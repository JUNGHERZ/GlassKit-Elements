import { GlkFormElement, CONTROL_NAME_ATTRS, fieldLabelSheet, applyControlName } from './base.js';
import { o as openPanel } from './shared/overlay-Cqo4TAXj.js';
import { p as patch, s as setText, a as place, k as keyed } from './shared/patch-DwCYIpay.js';
import { fill } from './words.js';
import '@jungherz-de/glasskit/glasskit-styles.js';

// A field that holds its chosen values as chips (since 1.44.0), with a text
// input after the last one — GlassKit's .glass-chip-field: links to other
// records ("Order 3105"), the values of a choice that allows several, tags,
// recipients. Typing shows suggestions under the field, a .glass-menu in the
// top layer (the popover API), so a card or a sheet that clips does not cut
// it off; Enter or a click adds the highlighted one.
//
// The input is a combobox as in ARIA 1.2: role="combobox", aria-expanded,
// aria-controls, aria-autocomplete="list", and the highlighted suggestion in
// aria-activedescendant. Down and Up move through the list (Alt+Down opens
// it, Alt+Up closes it), Enter adds, Escape closes the list, then clears the
// text. A chosen value shows a check and stays in the list; with multiple,
// choosing it again removes it. Typing emits glk-input { query }: the
// element filters options by label and detail itself, filter="none" leaves
// that to the page, which may fetch them and say so with loading (two
// skeleton rows meanwhile). No match is a row of its own (empty-label,
// slot="empty"). A press on the field opens the list where it has rows.
//
// The chips are a list named by the label and their count, "Linked orders,
// 3 chosen". Left at the start of the input moves onto the last chip (Right
// from right to left), Left and Right move between them and back into the
// input, Backspace or Delete removes the focused chip and moves to its
// neighbour, and Backspace in the empty input removes the last one. A link
// chip takes the focus on its link, the others on their ×. The × of a chip,
// "Remove Order 2988" (remove-label), shows while the field has the focus,
// on a 24px target. Additions and removals are said politely ("Order 2988
// added"). Tab from a chip leaves the field, as from the input.
//
// kind: link — references to records, GlassKit's .glass-chip--link, and a
// magnifier at the end; a click on a chip follows the option's href and
// emits glk-chip, which a listener may cancel to route by itself. choice —
// the values of a choice: pills in the option's tone (GlassKit's
// .glass-badge--tone, as <glk-badge tone> draws them — the colour follows
// the value, never its place) and a chevron. tag (the default) — pills,
// toned where an option has a tone. free makes typed text a value: Enter
// adds it, and the list offers a last row "Create “…”" (create-label).
// slot="footer" holds rows of the page's own under the suggestions; Tab
// moves into them while the list is open, Escape there returns to the
// input. The list is as wide as the field, below it, or above it where the
// window leaves no room below.
//
// fold: without the focus, the chips past the first line fold into "+n", a
// button named "2 more" (more-label) that opens the field. The element
// reads the widths once per change and writes once; it watches its width
// through a probe of no height, so a fold, which changes its height, starts
// no ResizeObserver loop. Give it its room: a block of its own, or a flex
// item that grows. max-rows: the rows of chips the field shows before it
// scrolls.
//
// Form-associated: one form entry per value under name; reset returns to
// the value attribute, or to the value at the start. required: with no
// value the field reports valueMissing, and after a submit — or once the
// last chip is removed — shows the error edge of .glass-input--error and
// required-label below. readonly: chips without ×, no input, no icon; link
// chips still follow their links, and "+n" unfolds them. disabled, or in a
// disabled fieldset: nothing reacts, and link chips are no links.
//
// Attributes: label, label-hidden, name, value (a JSON array, or one value),
//             options (JSON), kind (link | choice | tag), multiple, free,
//             fold, max-rows, placeholder, filter ("none"), loading, hint,
//             error, required, readonly, disabled; the texts remove-label
//             ("Remove {label}"), more-label ("{count} more"), count-label
//             ("{count} chosen"), empty-label ("No match"), create-label
//             ("Create “{text}”"), added-label ("{label} added"),
//             removed-label ("{label} removed"), required-label ("Choose
//             at least one")
// Properties: value (an array of strings), options ([{ value, label,
//             detail?, tone?, href?, icon?, disabled? }] — icon an element
//             to copy or an image URL; tone a colour or primary, success,
//             warning, error, info), selected (the chosen options with
//             their labels; set it for values that are not among the
//             options), query (the typed text), loading, kind, multiple,
//             free, fold, maxRows, filter, placeholder, label, readOnly,
//             required, name, labelHidden
// Methods:    focus() — the input, or in a read-only field the first link
// Events:     glk-input { query } — typing; glk-change { value, added,
//             removed } and change — an addition or removal by the user;
//             glk-chip { value, option } — a click on a link chip,
//             cancelable
// Slots:      icon (replaces the magnifier or the chevron), empty (the row
//             of no match), footer (rows under the suggestions), label-end
// Parts:      label, field, chips, chip, chip-remove, more, input, icon,
//             hint, menu, listbox, option, empty, footer, label-end

const KINDS = ['link', 'choice', 'tag'];
const TONE_NAMES = ['primary', 'success', 'warning', 'error', 'info'];
const ICONS = {
  link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="20.5" y1="20.5" x2="16" y2="16"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',
  remove: '<svg viewBox="0 0 24 24" aria-hidden="true"><line x1="7" y1="7" x2="17" y2="17"/><line x1="17" y1="7" x2="7" y2="17"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="5 12 10 17 19 7"/></svg>',
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
};
const OFFSET = 6;   // between the field and its list, as a menu below its button
const EDGE = 8;     // kept from the window's edges, as by overlay.js

// The live region and the count, out of sight; the probe that measures the
// field's width without a height of its own.
const sheet = new CSSStyleSheet();
sheet.replaceSync(`
  .glk-hidden-text {
    position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
    overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
    /* At the start corner of what contains it, not at its place in the
       flow (since 1.44.4): far down a long form in a scrolling body it gave
       the panel around a scroll range of its own (#107). */
    inset-block-start: 0; inset-inline-start: 0;
  }
  .glk-probe { position: absolute; inset-inline: 0; top: 0; height: 0; visibility: hidden; pointer-events: none; }
`);

function parseJson(text, fallback) {
  try { return JSON.parse(text); } catch { return fallback; }
}

/** An option with its value and label as text. */
function normalize(option) {
  if (option == null) return null;
  if (typeof option !== 'object') return { value: String(option), label: String(option) };
  const value = String(option.value ?? option.label ?? '');
  return { ...option, value, label: option.label == null ? value : String(option.label) };
}

/** Options as given: an array, or JSON text of one. */
function optionList(v) {
  const list = typeof v === 'string' ? parseJson(v || '[]', []) : v;
  return Array.isArray(list) ? list.map(normalize).filter(Boolean) : [];
}

/** Values as given: an array, JSON text of one, or one value. */
function valueList(v) {
  if (v == null || v === '') return [];
  let list = v;
  if (typeof v === 'string') list = v.trim().startsWith('[') ? parseJson(v, [v]) : [v];
  if (!Array.isArray(list)) list = [list];
  return [...new Set(list.filter(x => x != null && x !== '').map(String))];
}

/** A tone as a colour: one of GlassKit's state names, or a CSS colour. */
function toneColor(tone) {
  const t = String(tone ?? '').trim();
  if (!t) return '';
  if (TONE_NAMES.includes(t)) return `var(--gl-color-${t})`;
  return CSS.supports('color', t) ? t : '';
}

/** "{label} added" with its placeholders filled. */

/** Whether node lies in host, through shadow roots. */
const within = (node, host) => {
  for (let n = node; n; n = n.parentNode || n.host) if (n === host) return true;
  return false;
};

function svg(markup) {
  const t = document.createElement('template');
  t.innerHTML = markup;
  return t.content.firstElementChild;
}

class GlkChipField extends GlkFormElement {
  static get observedAttributes() {
    return ['label', 'name', 'value', 'options', 'kind', 'multiple', 'free', 'fold', 'max-rows', 'placeholder',
      'filter', 'loading', 'hint', 'error', 'required', 'readonly',
      'remove-label', 'more-label', 'count-label', 'empty-label', 'create-label', 'added-label', 'removed-label', 'required-label',
      ...CONTROL_NAME_ATTRS];
  }

  static get hostStyles() { return [sheet, fieldLabelSheet]; }

  // Chips, "+n" and the input: the input is the tab stop, and focus() hands
  // the focus there. Delegated, it would land on the first chip.
  static get delegatesFocus() { return false; }

  constructor() {
    super();
    this._values = [];
    this._known = new Map();     // value → option: the labels of the chips
    this._options = [];
    this._chipEls = new Map();   // value → chip
    this._ids = new Map();       // value → id of its row
    this._nextId = 0;
    this._rows = [];
    this._active = -1;
    this._query = '';
    this._open = false;
  }

  render() {
    const group = this.createElement('div', ['glass-input-group']);
    this._labelEl = this.createElement('label', ['glass-label'], { for: 'input', id: 'label', part: 'label' });

    this._field = this.createElement('div', ['glass-input', 'glass-chip-field'], { part: 'field' });
    this._chips = this.createElement('div', ['glass-chip-field__chips']);
    this._list = this.createElement('div', ['glass-chip-field__values'], { role: 'list', part: 'chips', hidden: '' });
    this._more = this.createElement('button', ['glass-chip-field__more'], { type: 'button', tabindex: '-1', part: 'more', hidden: '' });
    this._input = this.createElement('input', ['glass-chip-field__input'], {
      id: 'input', type: 'text', role: 'combobox', part: 'input',
      'aria-autocomplete': 'list', 'aria-expanded': 'false', 'aria-controls': 'listbox',
      autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false',
    });
    this._chips.append(this._list, this._more, this._input);
    this._icon = this.createElement('span', ['glass-chip-field__icon'], { 'aria-hidden': 'true', part: 'icon' });
    this._iconSlot = this.createElement('slot', [], { name: 'icon' });
    this._icon.appendChild(this._iconSlot);
    this._probe = this.createElement('div', ['glk-probe'], { 'aria-hidden': 'true' });
    this._field.append(this._chips, this._icon, this._probe);

    this._hint = this.createElement('span', ['glass-hint'], { id: 'hint', part: 'hint', hidden: '' });
    this._summary = this.createElement('span', ['glk-hidden-text'], { id: 'summary' });
    this._live = this.createElement('span', ['glk-hidden-text'], { role: 'status' });

    // The suggestions, shown in the top layer while open.
    this._menu = this.createElement('div', ['glass-menu', 'glass-chip-field__menu'], { part: 'menu', popover: 'manual' });
    this._listbox = this.createElement('div', [], { role: 'listbox', id: 'listbox', part: 'listbox' });
    this._empty = this.createElement('div', ['glass-chip-field__empty'], { part: 'empty', hidden: '' });
    this._emptySlot = this.createElement('slot', [], { name: 'empty' });
    this._empty.appendChild(this._emptySlot);
    this._loadingEl = this.createElement('div', ['glass-chip-field__loading'], { 'aria-hidden': 'true', hidden: '' });
    for (const width of ['62%', '44%']) {
      const row = document.createElement('div');
      const line = this.createElement('span', ['glass-skeleton__line']);
      line.style.width = width;
      row.appendChild(line);
      this._loadingEl.appendChild(row);
    }
    this._footer = this.createElement('div', ['glass-chip-field__footer'], { part: 'footer', hidden: '' });
    this._footerSlot = this.createElement('slot', [], { name: 'footer' });
    this._footer.appendChild(this._footerSlot);
    this._menu.append(this._listbox, this._empty, this._loadingEl, this._footer);

    group.append(this._labelEl, this._field, this._hint);
    // A link or a mark at the end of the label row, slot="label-end".
    group.appendChild(this._labelEndPlace(group));
    group.append(this._summary, this._live, this._menu);
    this._wrapper.appendChild(group);

    // A value or options set as properties before render() waited for it.
    if (!this._valueSet) this._values = valueList(this.getAttribute('value'));
    if (!this._optionsSet) this._setOptions(optionList(this.getAttribute('options')));
    this._values = this._clean(this._values);
    this._initial = [...this._values];
    this._listbox.setAttribute('aria-multiselectable', String(this.multiple));

    this._labelEl.textContent = this.getAttribute('label') || '';
    this._applyKind();
    this._applyReadonly();
    this._applyMaxRows();
    this._applyLoading();
    this._applyEmptyText();
    this._renderChips();
    this._syncForm();
    applyControlName(this, this._input);
  }

  // ── State ──

  /** The values for this field: no duplicates, one without multiple. */
  _clean(values) {
    const list = [...new Set(values.map(String))];
    return this.multiple ? list : list.slice(0, 1);
  }

  _setOptions(list) {
    this._options = list;
    for (const option of list) this._known.set(option.value, option);
    if (!this._input) return;
    this._renderChips();
    this._refreshMenu();
  }

  _optionOf(value) { return this._known.get(value) ?? { value, label: value }; }

  _editable() { return !this._actuallyDisabled && !this.readOnly; }

  _rtl() { return getComputedStyle(this._field).direction === 'rtl'; }

  /** Sets the values; by the user, it says so in the events. */
  _setValues(values, { user = false, added = null, removed = null } = {}) {
    this._values = this._clean(values);
    this._listbox.setAttribute('aria-multiselectable', String(this.multiple));
    if (this._values.length) this._showRequired = false;
    this._renderChips();
    this._syncForm();
    if (this._open) this._renderRows();
    this._scheduleFold();
    if (user) {
      this.emit('glk-change', { value: [...this._values], added, removed });
      this.dispatchEvent(new Event('input', { bubbles: true }));
      this.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  _add(option, via) {
    this._known.set(option.value, this._known.get(option.value) ?? option);
    const values = this.multiple ? [...this._values.filter(v => v !== option.value), option.value] : [option.value];
    this._setValues(values, { user: true, added: option.value });
    this._say(fill(this._word('chipField.added', 'added-label'), { label: this._optionOf(option.value).label }));
    this._setQuery('');
    if (this.multiple) this._openMenu({ keep: option.value });
    else { this._wantOpen = false; this._closeMenu(); }
    if (via !== 'list') this._scrollToInput();
  }

  _remove(value) {
    if (!this._values.includes(value)) return;
    const label = this._optionOf(value).label;
    this._setValues(this._values.filter(v => v !== value), { user: true, removed: value });
    if (!this._values.length && this.hasAttribute('required')) {
      this._showRequired = true;
      this._applyHint();
    }
    this._say(fill(this._word('chipField.removed', 'removed-label'), { label }));
  }

  /** Typed text as a value (free): an option of that name, or the text itself. */
  _addText(raw) {
    const text = raw.trim();
    if (!text) return;
    const lower = text.toLowerCase();
    const same = (o) => o.label.toLowerCase() === lower || o.value.toLowerCase() === lower;
    const existing = this._options.find(same) ?? [...this._known.values()].find(same);
    if (existing && this._values.includes(existing.value)) { this._setQuery(''); this._renderRows(); return; }
    this._add(existing ?? { value: text, label: text }, 'text');
  }

  _setQuery(query) {
    this._query = query;
    if (this._input.value !== query) this._input.value = query;
    this.emit('glk-input', { query });
  }

  /** Says text in the polite live region; the same text twice is said twice. */
  _say(text) {
    this._live.textContent = this._live.textContent === text ? `${text}\u00a0` : text;
  }

  // ── Chips ──

  _renderChips() {
    if (!this._list) return;
    for (const [value, chip] of this._chipEls) {
      if (!this._values.includes(value)) {
        chip.remove();
        this._chipEls.delete(value);
      }
    }
    // Kept chips stay where they are, so a focused one keeps the focus.
    let ref = this._list.firstChild;
    for (const value of this._values) {
      let chip = this._chipEls.get(value);
      if (!chip) {
        chip = this._makeChip(value);
        this._chipEls.set(value, chip);
      }
      this._fillChip(chip);
      if (chip === ref) ref = ref.nextSibling;
      else this._list.insertBefore(chip, ref);
    }
    this._list.hidden = this._values.length === 0;
    this._chipsDrawn = (this._chipsDrawn || 0) + 1;
    this._applyCount();
    this._input.placeholder = this._values.length ? '' : (this.getAttribute('placeholder') || '');
  }

  _makeChip(value) {
    const chip = this.createElement('span', ['glass-chip'], { role: 'listitem', part: 'chip' });
    chip._value = value;
    chip._icon = this.createElement('span', ['glass-chip__icon'], { 'aria-hidden': 'true' });
    chip._text = this.createElement('span', ['glass-chip__text']);
    chip._remove = this.createElement('button', ['glass-chip__remove'], { type: 'button', tabindex: '-1', part: 'chip-remove' });
    chip._remove.innerHTML = ICONS.remove;
    chip.appendChild(chip._remove);
    return chip;
  }

  _fillChip(chip) {
    const option = this._optionOf(chip._value);
    const link = this.kind === 'link';
    const disabled = this._actuallyDisabled, readonly = this.readOnly;
    // The label: a link where the option has an href — none while disabled,
    // where nothing reacts, a screen reader's click neither.
    const href = link && !disabled && typeof option.href === 'string' && option.href ? option.href : null;
    const tag = href ? 'a' : 'span';
    if (chip._label?.localName !== tag) {
      const label = this.createElement(tag, ['glass-chip__label']);
      if (chip._label) chip._label.replaceWith(label);
      else chip.prepend(label);
      chip._label = label;
    }
    const label = chip._label;
    if (href) {
      label.setAttribute('href', href);
      // One stop for the field: the input. Read-only, every link is one.
      label.tabIndex = readonly ? 0 : -1;
    }
    const tone = link ? '' : toneColor(option.tone);
    chip.className = ['glass-chip', ...(link ? ['glass-chip--link'] : ['glass-badge', ...(tone ? ['glass-badge--tone'] : [])])].join(' ');
    if (tone) chip.style.setProperty('--gl-badge-tone', tone);
    else chip.style.removeProperty('--gl-badge-tone');
    const icon = this._iconNode(option) ?? (link ? svg(ICONS.link) : null);
    patch(chip._icon, icon ? [icon] : []);
    setText(chip._text, option.label);
    place(label, [...(icon ? [chip._icon] : []), chip._text]);
    chip._remove.hidden = readonly || disabled;
    chip._remove.setAttribute('aria-label', fill(this._word('chipField.remove', 'remove-label'), { label: option.label }));
  }

  /** An option's own icon: a copy of an element, or an image from a URL. */
  _iconNode(option) {
    const icon = option.icon;
    if (icon instanceof Element) {
      const node = icon.cloneNode(true);
      node.removeAttribute('id');
      node.setAttribute('aria-hidden', 'true');
      return keyed(node, icon.outerHTML, true);
    }
    if (typeof icon === 'string' && icon) {
      const img = document.createElement('img');
      img.src = icon;
      img.alt = '';
      return keyed(img, icon, true);
    }
    return null;
  }

  /** What takes the focus in a chip: its link, else its ×. */
  _focusOf(chip) {
    if (!chip || chip.hidden || this._actuallyDisabled) return null;
    if (chip._label?.localName === 'a') return chip._label;
    return chip._remove.hidden ? null : chip._remove;
  }

  _shownChips() { return [...this._list.children].filter(chip => !chip.hidden); }

  _focusInput() {
    if (this._input.hidden || this._input.disabled) return;
    this._input.focus();
    try { this._input.setSelectionRange(0, 0); } catch { /* no selection */ }
  }

  /** After an addition by typing the input stays in sight where the field scrolls. */
  _scrollToInput() {
    if (this._chips.scrollHeight > this._chips.clientHeight) this._chips.scrollTop = this._chips.scrollHeight;
  }

  // ── Labels, hint and the form ──

  _name() { return this.getAttribute('label') || this.getAttribute('aria-label') || ''; }

  /** The list's name, "Linked orders, 3 chosen", and the count the input is described by. */
  _applyCount() {
    const count = fill(this._word('chipField.count', 'count-label'), { count: this._values.length });
    const name = this._name();
    this._list.setAttribute('aria-label', name ? `${name}, ${count}` : count);
    setText(this._summary, this._values.length ? count : '');
    if (name) this._listbox.setAttribute('aria-label', name);
    else this._listbox.removeAttribute('aria-label');
    this._applyDescription();
  }

  _applyDescription() {
    const ids = [];
    if (this._values.length) ids.push('summary');
    if (!this._hint.hidden) ids.push('hint');
    if (ids.length) this._input.setAttribute('aria-describedby', ids.join(' '));
    else this._input.removeAttribute('aria-describedby');
  }

  _missing() { return this.hasAttribute('required') && this._values.length === 0; }

  /** The hint, or the error: error, or required and empty after a submit or a removal. */
  _applyHint() {
    if (!this._hint) return;
    const missing = Boolean(this._showRequired) && this._missing() && this._internals.willValidate;
    const error = this.getBoolAttr('error') || missing;
    const text = missing ? this._word('chipField.required', 'required-label') : (this.getAttribute('hint') || '');
    setText(this._hint, text);
    this._hint.hidden = !text;
    this._hint.classList.toggle('glass-hint--error', error);
    this._field.classList.toggle('glass-input--error', error);
    if (error) this._input.setAttribute('aria-invalid', 'true');
    else this._input.removeAttribute('aria-invalid');
    this._applyDescription();
  }

  /** One entry per value under name; the chosen options as the state to restore. */
  _syncForm() {
    const name = this.getAttribute('name');
    let data = null;
    if (name && this._values.length) {
      data = new FormData();
      for (const value of this._values) data.append(name, value);
    }
    const state = JSON.stringify(this._values.map(value => {
      const { label, href, tone, detail } = this._optionOf(value);
      return { value, label, ...(typeof href === 'string' ? { href } : {}), ...(tone ? { tone: String(tone) } : {}), ...(detail ? { detail: String(detail) } : {}) };
    }));
    this._internals.setFormValue(data, state);
    this.syncValidity();
  }

  // The values themselves are the verdict: no native field holds them.
  syncValidity() {
    if (!this._input) return;
    if (this._missing()) this._internals.setValidity({ valueMissing: true }, this._word('chipField.required', 'required-label'), this._input);
    else this._internals.setValidity({});
    this._applyHint();
  }

  resetValue() {
    this._showRequired = false;
    if (this._query) this._setQuery('');
    this._setValues(this.hasAttribute('value') ? valueList(this.getAttribute('value')) : this._initial);
  }

  restoreValue(state) {
    const options = optionList(typeof state === 'string' ? state : '[]');
    for (const option of options) this._known.set(option.value, option);
    this._setValues(options.map(o => o.value));
  }

  applyDisabled(disabled) {
    if (!this._input) return;
    this._input.disabled = disabled;
    this._more.disabled = disabled;
    this._field.classList.toggle('glass-chip-field--disabled', disabled);
    if (disabled) this._closeMenu();
    this._renderChips();
  }

  // ── Kind, read-only, rows, loading ──

  _applyKind() {
    const kind = this.kind;
    const fallback = kind === 'link' ? ICONS.search : kind === 'choice' ? ICONS.chevron : '';
    if (this._iconFallback !== fallback) {
      this._iconSlot.innerHTML = fallback;
      this._iconFallback = fallback;
    }
    this._applyIcon();
  }

  _applyIcon() {
    const slotted = this._iconSlot.assignedNodes().length > 0;
    this._icon.hidden = this.readOnly || (!this._iconFallback && !slotted);
  }

  _applyReadonly() {
    const readonly = this.readOnly;
    this._input.hidden = readonly;
    this._field.classList.toggle('glass-chip-field--readonly', readonly);
    // Read-only, "+n" is a stop of its own: there is no input to open.
    this._more.tabIndex = readonly ? 0 : -1;
    if (readonly) this._closeMenu();
    this._applyIcon();
  }

  _applyMaxRows() {
    const rows = parseInt(this.getAttribute('max-rows'), 10);
    if (rows > 0) this._field.style.setProperty('--gl-chip-field-rows', String(rows));
    else this._field.style.removeProperty('--gl-chip-field-rows');
  }

  _applyLoading() {
    const loading = this.loading;
    this._listbox.setAttribute('aria-busy', String(loading));
    this._refreshMenu();
  }

  _applyEmptyText() {
    this._emptySlot.textContent = this._word('chipField.empty', 'empty-label');
  }

  // ── The list of suggestions ──

  _matches(option, query) {
    const q = query.toLowerCase();
    return option.label.toLowerCase().includes(q) || String(option.detail ?? '').toLowerCase().includes(q);
  }

  /** The id of a value's row, the same for as long as the element lives. */
  _idOf(value) {
    if (!this._ids.has(value)) this._ids.set(value, `option-${++this._nextId}`);
    return this._ids.get(value);
  }

  /** text with the first place of query in it marked (__match). */
  _marked(text, query) {
    const at = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
    if (at < 0 || text.toLowerCase().length !== text.length) return [text];
    const mark = this.createElement('span', ['glass-chip-field__match']);
    mark.textContent = text.slice(at, at + query.length);
    return [text.slice(0, at), mark, text.slice(at + query.length)].filter(part => part !== '');
  }

  /** A row as it is to be, under the name of its value; patch() writes it into the one shown. */
  _rowEl(row) {
    const el = this.createElement('div', ['glass-menu__item'], { role: 'option', part: 'option' });
    keyed(el, row.create !== undefined ? 'create' : `option ${row.option.value}`);
    const multiple = this.multiple;
    if (row.create !== undefined) {
      el.id = 'create';
      const icon = this.createElement('span', ['glass-menu__icon']);
      icon.innerHTML = ICONS.plus;
      const label = this.createElement('span', ['glass-menu__label']);
      label.textContent = fill(this._word('chipField.create', 'create-label'), { text: row.create });
      el.append(icon, label);
      if (multiple) el.setAttribute('aria-selected', 'false');
      return el;
    }
    const option = row.option, query = this._query.trim();
    const chosen = this._values.includes(option.value);
    el.id = this._idOf(option.value);
    const tone = toneColor(option.tone);
    const node = this._iconNode(option);
    if (node || tone) {
      const icon = this.createElement('span', ['glass-menu__icon']);
      if (node) {
        icon.classList.add('glass-menu__icon--tile');
        if (tone) icon.style.setProperty('--gl-menu-item-tone', tone);
        icon.appendChild(node);
      } else {
        const dot = this.createElement('span', ['glass-chip-field__dot']);
        dot.style.setProperty('--gl-badge-tone', tone);
        icon.appendChild(dot);
      }
      el.appendChild(icon);
    }
    const label = this.createElement('span', ['glass-menu__label']);
    label.append(...this._marked(option.label, query));
    if (option.detail != null && option.detail !== '') {
      const detail = this.createElement('span', ['glass-chip-field__detail']);
      const dot = this.createElement('span', [], { 'aria-hidden': 'true' });
      dot.textContent = '· ';
      detail.append(dot, ...this._marked(String(option.detail), query));
      label.append(' ', detail);
    }
    const check = this.createElement('span', ['glass-menu__check']);
    check.innerHTML = ICONS.check;
    el.append(label, check);
    el.classList.toggle('is-checked', chosen);
    // Chosen is selected; the highlight is aria-activedescendant.
    if (multiple) el.setAttribute('aria-selected', String(chosen));
    else if (chosen) el.setAttribute('aria-selected', 'true');
    if (option.disabled) {
      el.setAttribute('aria-disabled', 'true');
      el.classList.add('is-disabled');
    }
    return el;
  }

  /**
   * The rows for the typed text. keep: the value whose row stays
   * highlighted; at: "first" or "last" to highlight an end; reset: the
   * typed text changed, the highlight starts afresh.
   */
  _renderRows({ at = null, reset = false, keep = null } = {}) {
    const query = this._query.trim(), lower = query.toLowerCase();
    const loading = this.loading;
    let list = this._options;
    if (query && this.getAttribute('filter') !== 'none') list = list.filter(o => this._matches(o, query));
    const rows = loading ? [] : list.map(option => ({ option }));
    if (this.free && query && !loading) {
      const same = (o) => o.label.toLowerCase() === lower || o.value.toLowerCase() === lower;
      const exists = list.some(same) || this._values.some(v => same(this._optionOf(v)));
      if (!exists) rows.push({ create: query });
    }
    const previous = this._rows[this._active];
    const wasVisible = this._listbox.children[this._active]?.classList.contains('is-focus-visible') ?? false;
    this._rows = rows;
    // The rows whose value is still there stay, and with them a press that
    // began on one while the page set options or value again (#123).
    patch(this._listbox, rows.map(row => this._rowEl(row)));

    const sameRow = (a, b) => a && b && (a.create !== undefined ? b.create !== undefined : a.option?.value === b.option?.value);
    let active = -1, visible = false;
    if (at === 'first') { active = rows.length ? 0 : -1; visible = true; }
    else if (at === 'last') { active = rows.length - 1; visible = true; }
    else if (keep != null) active = rows.findIndex(r => r.option?.value === keep);
    else if (!reset && previous) { active = rows.findIndex(r => sameRow(r, previous)); visible = wasVisible; }
    if (active < 0 && at == null && keep == null) active = this._autoActive(lower);
    this._setActive(active, { visible });

    const empty = !loading && !rows.length && query !== '';
    this._empty.hidden = !empty;
    this._loadingEl.hidden = !loading;
    this._footer.hidden = !this._footerSlot.assignedNodes().some(n => n.nodeType === Node.ELEMENT_NODE || n.textContent.trim());
    if (empty && !this._wasEmpty) {
      const custom = this._emptySlot.assignedNodes().map(n => n.textContent).join(' ').trim();
      this._say(custom || this._word('chipField.empty', 'empty-label'));
    }
    this._wasEmpty = empty;
  }

  /**
   * The row that Enter takes after typing: an option named as typed;
   * with free, else "Create"; without, the first option.
   */
  _autoActive(lower) {
    if (!lower) return -1;
    const exact = this._rows.findIndex(r => r.option && !r.option.disabled && r.option.label.toLowerCase() === lower);
    if (exact >= 0) return exact;
    if (this.free) return this._rows.findIndex(r => r.create !== undefined);
    return this._rows.findIndex(r => r.option && !r.option.disabled);
  }

  _setActive(index, { visible = false } = {}) {
    this._active = index;
    const els = this._listbox.children;
    for (let i = 0; i < els.length; i++) {
      els[i].classList.toggle('is-focused', i === index);
      els[i].classList.toggle('is-focus-visible', i === index && visible);
    }
    const el = els[index];
    if (el) {
      this._input.setAttribute('aria-activedescendant', el.id);
      this._reveal(el);
    } else {
      this._input.removeAttribute('aria-activedescendant');
    }
  }

  /** Keeps the highlighted row in sight in the list. */
  _reveal(el) {
    if (!this._open) return;
    const menu = this._menu, top = el.offsetTop, bottom = top + el.offsetHeight;
    if (top < menu.scrollTop) menu.scrollTop = top - 6;
    else if (bottom > menu.scrollTop + menu.clientHeight) menu.scrollTop = bottom - menu.clientHeight + 6;
  }

  _move(step) {
    const n = this._rows.length;
    if (!n) return;
    const i = this._active < 0 ? (step > 0 ? 0 : n - 1) : (this._active + step + n) % n;
    this._setActive(i, { visible: true });
  }

  _choose(row) {
    if (!row || !this._editable()) return;
    if (row.create !== undefined) { this._addText(row.create); return; }
    const option = row.option;
    if (option.disabled) return;
    if (this.multiple && this._values.includes(option.value)) {
      this._remove(option.value);
    } else if (!this.multiple && this._values.includes(option.value)) {
      this._setQuery('');
      this._wantOpen = false;
      this._closeMenu();
    } else {
      this._add(option, 'list');
    }
  }

  /** Whether slot="footer" holds something that takes the focus. */
  _footerFocusable() {
    if (this._footer.hidden) return false;
    const focusable = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return this._footerSlot.assignedElements({ flatten: true }).some(el => el.matches(focusable) || el.querySelector(focusable));
  }

  _hasContent() {
    return this._rows.length > 0 || this.loading || !this._empty.hidden || !this._footer.hidden;
  }

  _openMenu(options = {}) {
    if (!this._editable() || !this.isConnected) return;
    this._wantOpen = true;
    this._renderRows(options);
    if (!this._hasContent()) { this._closeMenu(); return; }
    this._sizeMenu();
    if (!this._open) {
      this._open = true;
      this._handle = openPanel(this._menu, this._field, { side: 'bottom', align: 'start', offset: OFFSET });
      this._input.setAttribute('aria-expanded', 'true');
      const active = this._listbox.children[this._active];
      if (active) this._reveal(active);
    } else {
      this._handle?.update();
    }
  }

  _closeMenu() {
    if (!this._open) return;
    this._open = false;
    this._handle?.close();
    this._handle = null;
    this._input.setAttribute('aria-expanded', 'false');
    this._setActive(-1);
  }

  /** Options, loading or a slot changed: the list follows while it is wanted. */
  _refreshMenu() {
    if (this._open || (this._wantOpen && this._focused)) this._openMenu();
  }

  /** As wide as the field, and no taller than the room on its larger side. */
  _sizeMenu() {
    const r = this._field.getBoundingClientRect();
    const vw = document.documentElement.clientWidth, vh = document.documentElement.clientHeight;
    this._menu.style.width = `${Math.round(Math.min(r.width, vw - 2 * EDGE))}px`;
    const room = Math.max(vh - r.bottom, r.top) - OFFSET - EDGE;
    this._menu.style.maxHeight = `${Math.round(Math.max(96, Math.min(room, 480, vh * 0.7)))}px`;
  }

  // ── Folding ──

  /**
   * Folded: without the focus. Read-only, the focus alone does not unfold
   * — its links are stops of their own, and "+n" after them unfolds the rest.
   */
  _shouldFold() {
    return this.getBoolAttr('fold') && this._values.length > 0 && !this._expanded && (this.readOnly || !this._focused);
  }

  /** Folds at the next frame, once however often it is asked; force measures again. */
  _scheduleFold(force = false) {
    if (!this._field) return;
    this._foldForce ||= force;
    if (this._foldFrame) return;
    this._foldFrame = requestAnimationFrame(() => {
      const again = this._foldForce;
      this._foldFrame = 0;
      this._foldForce = false;
      this._fold(again);
      if (this._open) { this._sizeMenu(); this._handle?.update(); }
    });
  }

  /**
   * Folds the chips past the first line into "+n". One write — every chip
   * shown —, one read of the widths, one write of what stays: no layout
   * between reads. "+n" is measured on a copy out of sight with the
   * largest count, so its own text changes once, to the count it shows
   * (WebKit drops a click whose pressed text was replaced). Nothing is
   * measured again while the width, the chips and the state are the same.
   */
  _fold(force = false) {
    if (!this._field || !this.isConnected) return;
    const chips = [...this._list.children];
    const folding = this._shouldFold();
    const sig = `${folding}|${this._probeWidth}|${this._chipsDrawn}|${this._word('more', 'more-label')}`;
    if (!force && sig === this._foldSig) return;
    this._foldSig = sig;
    this._field.classList.toggle('glass-chip-field--folded', folding);
    for (const chip of chips) {
      if (chip.hidden) chip.hidden = false;
      chip.style.removeProperty('max-width');
    }
    if (!folding) {
      this._more.hidden = true;
      return;
    }
    if (!this._moreProbe) {
      this._moreProbe = this.createElement('span', ['glass-chip-field__more'], { 'aria-hidden': 'true' });
      this._moreProbe.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;inset-inline-start:0;top:0';
    }
    if (!this._moreProbe.isConnected) this._chips.appendChild(this._moreProbe);
    this._moreProbe.textContent = `+${chips.length}`;
    const box = getComputedStyle(this._chips);
    const room = this._chips.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight);
    const gap = parseFloat(box.columnGap) || 0;
    const widths = chips.map(chip => chip.getBoundingClientRect().width);
    const more = this._moreProbe.getBoundingClientRect().width;
    let used = 0, shown = 0;
    for (let i = 0; i < widths.length; i++) {
      const line = used + (i ? gap : 0) + widths[i];
      const tail = i < widths.length - 1 ? gap + more : 0;
      if (line + tail > room + 0.5) break;
      used = line;
      shown = i + 1;
    }
    shown = Math.max(1, shown);
    const folded = chips.length - shown;
    chips.forEach((chip, i) => { if (i >= shown) chip.hidden = true; });
    // The first chip alone is too long: it is cut to leave "+n" its room.
    if (shown === 1 && widths[0] + (folded ? gap + more : 0) > room + 0.5) {
      chips[0].style.maxWidth = `${Math.max(0, Math.floor(room - (folded ? gap + more : 0)))}px`;
    }
    this._more.hidden = folded === 0;
    const text = `+${folded}`;
    if (this._more.textContent !== text) this._more.textContent = text;
    this._more.setAttribute('aria-label', fill(this._word('more', 'more-label'), { count: folded }));
  }

  /** "+n": the field opens; read-only, the chips unfold until the focus leaves. */
  _openFolded() {
    if (this._actuallyDisabled) return;
    if (this._editable()) { this._focusInput(); return; }
    const first = this._shownChips().length;
    this._expanded = true;
    this._fold();
    const target = [...this._list.children].slice(first).map(chip => this._focusOf(chip)).find(Boolean);
    if (target) target.focus();
    else {
      this._chips.tabIndex = -1;
      this._chips.focus();
    }
  }

  // ── Focus ──

  _applyFocus() {
    this._field.classList.toggle('is-focused', Boolean(this._focused));
    if (this._focused) this._fold();
    else this._scheduleFold();
  }

  _left() {
    this._focused = false;
    this._expanded = false;
    this._wantOpen = false;
    this._closeMenu();
    this._applyFocus();
  }

  // ── Events ──

  setupEvents() {
    // aria-labelledby may name an element parsed after this one.
    requestAnimationFrame(() => { applyControlName(this, this._input); this._applyCount(); });

    this._onInput = (e) => {
      // The typed text is no value of the element: the page hears glk-input.
      e.stopPropagation();
      this._query = this._input.value;
      this.emit('glk-input', { query: this._query });
      this._openMenu({ reset: true });
    };
    this._input.addEventListener('input', this._onInput);
    this._onInputKey = (e) => this._inputKey(e);
    this._input.addEventListener('keydown', this._onInputKey);
    this._onChipKey = (e) => this._chipKey(e);
    this._list.addEventListener('keydown', this._onChipKey);
    this._onMoreKey = (e) => {
      if (e.key === 'Escape' && this._expanded) { e.preventDefault(); this._left(); }
    };
    this._chips.addEventListener('keydown', this._onMoreKey);
    this._onFieldDown = (e) => this._fieldDown(e);
    this._field.addEventListener('mousedown', this._onFieldDown);
    this._onFieldClick = (e) => this._fieldClick(e);
    this._field.addEventListener('click', this._onFieldClick);

    // The list keeps the focus in the input: a press on it moves nothing.
    this._onMenuDown = (e) => {
      if (e.composedPath().some(n => n.matches?.('input, textarea, select, [contenteditable]'))) return;
      e.preventDefault();
    };
    this._menu.addEventListener('mousedown', this._onMenuDown);
    this._onMenuClick = (e) => {
      const el = e.composedPath().find(n => n.parentNode === this._listbox);
      if (!el) return;
      const index = [...this._listbox.children].indexOf(el);
      this._setActive(index);
      this._choose(this._rows[index]);
    };
    this._menu.addEventListener('click', this._onMenuClick);
    this._onMenuMove = (e) => {
      if (e.pointerType === 'touch') return;
      const el = e.composedPath().find(n => n.parentNode === this._listbox);
      const index = el ? [...this._listbox.children].indexOf(el) : -1;
      if (index >= 0 && index !== this._active) this._setActive(index);
    };
    this._menu.addEventListener('pointermove', this._onMenuMove);
    // Escape in the rows of the footer: the list closes, the input has the focus again.
    this._onMenuKey = (e) => {
      if (e.key !== 'Escape' || !this._open) return;
      e.preventDefault();
      e.stopPropagation();
      this._wantOpen = false;
      this._closeMenu();
      this._input.focus();
    };
    this._menu.addEventListener('keydown', this._onMenuKey);

    this._onFocusIn = () => {
      if (this._focused) return;
      this._focused = true;
      this._applyFocus();
    };
    this._onFocusOut = (e) => {
      if (e.relatedTarget && within(e.relatedTarget, this)) return;
      if (e.relatedTarget) { this._left(); return; }
      // To nowhere: a removed chip, the window losing the focus. Decided
      // once the element's own moves are done.
      requestAnimationFrame(() => { if (this._focused && !this.matches(':focus-within')) this._left(); });
    };
    this.addEventListener('focusin', this._onFocusIn);
    this.addEventListener('focusout', this._onFocusOut);
    // A press outside closes the list; read-only, it folds the chips again.
    this._onOutside = (e) => {
      if (e.composedPath().includes(this)) return;
      if (this._open) { this._wantOpen = false; this._closeMenu(); }
      if (this._expanded && !this.matches(':focus-within')) this._left();
    };
    document.addEventListener('pointerdown', this._onOutside, true);
    // A <label for> around or outside reaches the host: the input takes it.
    this._onHostClick = (e) => { if (e.composedPath()[0] === this) this.focus(); };
    this.addEventListener('click', this._onHostClick);
    // A submit that failed, reportValidity(): the error shows.
    this._onInvalid = () => { this._showRequired = true; this._applyHint(); };
    this.addEventListener('invalid', this._onInvalid);

    this._onIconSlot = () => this._applyIcon();
    this._iconSlot.addEventListener('slotchange', this._onIconSlot);
    this._onMenuSlot = () => this._refreshMenu();
    this._emptySlot.addEventListener('slotchange', this._onMenuSlot);
    this._footerSlot.addEventListener('slotchange', this._onMenuSlot);

    // The width through the probe: a fold changes the field's height only.
    this._probeWidth = null;
    this._resize = new ResizeObserver(entries => {
      const width = entries[entries.length - 1].contentRect.width;
      if (width === this._probeWidth) return;
      this._probeWidth = width;
      // Folded, the line is folded again at once: hiding chips on one line
      // changes no size an observer here watches. Anything else waits for
      // the next frame, the list's width too, which the list's own observer
      // follows.
      if (this._shouldFold() && this._field.classList.contains('glass-chip-field--folded')) this._fold();
      else this._scheduleFold();
      if (this._open) requestAnimationFrame(() => { this._sizeMenu(); this._handle?.update(); });
    });
    this._resize.observe(this._probe);
    document.fonts?.ready.then(() => { if (this.isConnected) this._scheduleFold(true); });
    this._applyFocus();
  }

  teardownEvents() {
    this._input?.removeEventListener('input', this._onInput);
    this._input?.removeEventListener('keydown', this._onInputKey);
    this._list?.removeEventListener('keydown', this._onChipKey);
    this._chips?.removeEventListener('keydown', this._onMoreKey);
    this._field?.removeEventListener('mousedown', this._onFieldDown);
    this._field?.removeEventListener('click', this._onFieldClick);
    this._menu?.removeEventListener('mousedown', this._onMenuDown);
    this._menu?.removeEventListener('click', this._onMenuClick);
    this._menu?.removeEventListener('pointermove', this._onMenuMove);
    this._menu?.removeEventListener('keydown', this._onMenuKey);
    this.removeEventListener('focusin', this._onFocusIn);
    this.removeEventListener('focusout', this._onFocusOut);
    this.removeEventListener('click', this._onHostClick);
    this.removeEventListener('invalid', this._onInvalid);
    document.removeEventListener('pointerdown', this._onOutside, true);
    this._iconSlot?.removeEventListener('slotchange', this._onIconSlot);
    this._emptySlot?.removeEventListener('slotchange', this._onMenuSlot);
    this._footerSlot?.removeEventListener('slotchange', this._onMenuSlot);
    this._resize?.disconnect();
    this._resize = null;
    cancelAnimationFrame(this._foldFrame);
    this._foldFrame = 0;
    this._wantOpen = false;
    this._closeMenu();
    this._focused = false;
  }

  _inputKey(e) {
    if (e.isComposing || e.keyCode === 229) return;
    const input = this._input;
    const atStart = input.selectionStart === 0 && input.selectionEnd === 0;
    const plain = !e.shiftKey && !e.altKey && !e.ctrlKey && !e.metaKey;
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (!this._open) this._openMenu(e.altKey ? {} : { at: 'first' });
        else if (!e.altKey) this._move(1);
        return;
      case 'ArrowUp':
        e.preventDefault();
        if (e.altKey) { this._wantOpen = false; this._closeMenu(); }
        else if (!this._open) this._openMenu({ at: 'last' });
        else this._move(-1);
        return;
      case 'Enter': {
        const row = this._open ? this._rows[this._active] : null;
        if (row) { e.preventDefault(); this._choose(row); return; }
        if (this.free && input.value.trim()) { e.preventDefault(); this._addText(input.value); }
        return;
      }
      case 'Escape':
        if (this._open) { this._wantOpen = false; this._closeMenu(); }
        else if (input.value) { this._setQuery(''); }
        else return;
        // Handled: a dialog around stays open.
        e.preventDefault();
        e.stopPropagation();
        return;
      case 'Backspace':
        if (atStart && !input.value && this._values.length && this._editable()) {
          e.preventDefault();
          this._remove(this._values[this._values.length - 1]);
        }
        return;
      case 'Tab':
        // Into the rows of the page's own under the list, where they can
        // take the focus; else the list closes and the focus moves on.
        if (!e.shiftKey && this._open && this._footerFocusable()) return;
        this._wantOpen = false;
        this._closeMenu();
        return;
      default:
        if (plain && atStart && e.key === (this._rtl() ? 'ArrowRight' : 'ArrowLeft')) {
          const chips = this._shownChips();
          const target = this._focusOf(chips[chips.length - 1]);
          if (target) {
            e.preventDefault();
            this._wantOpen = false;
            this._closeMenu();
            target.focus();
          }
        }
    }
  }

  _chipKey(e) {
    const chip = e.composedPath().find(n => n.parentNode === this._list);
    if (!chip || e.isComposing) return;
    const chips = this._shownChips(), i = chips.indexOf(chip);
    const editable = this._editable();
    const rtl = this._rtl();
    const focusChip = (c) => { const target = this._focusOf(c); if (target) target.focus(); return Boolean(target); };
    switch (e.key) {
      case rtl ? 'ArrowRight' : 'ArrowLeft':
        e.preventDefault();
        if (i > 0) focusChip(chips[i - 1]);
        return;
      case rtl ? 'ArrowLeft' : 'ArrowRight':
        e.preventDefault();
        if (i < chips.length - 1) focusChip(chips[i + 1]);
        else this._focusInput();
        return;
      case 'Home':
        e.preventDefault();
        focusChip(chips[0]);
        return;
      case 'End':
        e.preventDefault();
        if (editable) this._focusInput();
        else focusChip(chips[chips.length - 1]);
        return;
      case 'Backspace':
      case 'Delete': {
        if (!editable) return;
        e.preventDefault();
        const next = e.key === 'Backspace' ? (chips[i - 1] ?? chips[i + 1]) : chips[i + 1];
        const nextValue = next?._value;
        this._remove(chip._value);
        if (!focusChip(this._chipEls.get(nextValue))) this._focusInput();
        return;
      }
      case 'Escape':
        if (!editable) return;
        e.preventDefault();
        e.stopPropagation();
        this._focusInput();
        return;
      case 'Tab':
        // From the input, the browser's Tab moves on past the field.
        if (!e.shiftKey && editable) this._input.focus();
        return;
      default:
        // A letter typed on a chip goes into the input.
        if (editable && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) this._input.focus();
    }
  }

  /**
   * A press on the field: the input takes the focus, or keeps it. A press
   * on a link or a × moves no focus: focused, the field would unfold and
   * show its ×, and the chip under the pointer could move before the click.
   */
  _fieldDown(e) {
    if (e.button !== 0 || this._actuallyDisabled) return;
    const path = e.composedPath();
    this._downOnInput = path[0] === this._input;
    if (this._downOnInput || !this._editable()) return;
    e.preventDefault();
    const chip = path.find(n => n.parentNode === this._list);
    if (chip && (path.includes(chip._remove) || chip._label?.localName === 'a' && path.includes(chip._label))) return;
    this._input.focus();
  }

  _fieldClick(e) {
    if (this._actuallyDisabled) return;
    const path = e.composedPath();
    const chip = path.find(n => n.parentNode === this._list);
    if (chip && path.includes(chip._remove)) { this._removeByButton(chip); return; }
    if (chip && path.includes(chip._label)) {
      if (this.kind === 'link') {
        const ok = this.emit('glk-chip', { value: chip._value, option: this._optionOf(chip._value) }, { cancelable: true });
        if (!ok) e.preventDefault();
      }
      return;
    }
    if (path.includes(this._more)) { this._openFolded(); return; }
    if (!this._editable()) return;
    if (path[0] === this._input) {
      // A click on the label reaches the input too; only a press on it opens.
      if (this._downOnInput && !this._open) this._openMenu();
      this._downOnInput = false;
      return;
    }
    if (chip) return;
    if (this._open) { this._wantOpen = false; this._closeMenu(); }
    else this._openMenu();
  }

  /** The × removes its chip; with the focus on it, the focus goes to the neighbour. */
  _removeByButton(chip) {
    if (!this._editable()) return;
    const focused = this.shadowRoot.activeElement === chip._remove;
    const chips = this._shownChips(), i = chips.indexOf(chip);
    const nextValue = (chips[i + 1] ?? chips[i - 1])?._value;
    this._remove(chip._value);
    if (focused) {
      const target = this._focusOf(this._chipEls.get(nextValue));
      if (target) target.focus();
      else this._focusInput();
    }
  }

  // ── Attributes ──

  onAttributeChanged(name) {
    if (!this._input) return;
    switch (name) {
      case 'label':
        this._labelEl.textContent = this.getAttribute('label') || '';
        this._applyCount();
        break;
      case 'aria-label':
      case 'aria-labelledby':
        applyControlName(this, this._input);
        this._applyCount();
        break;
      case 'value':
        this._setValues(valueList(this.getAttribute('value')));
        break;
      case 'options':
        this._setOptions(optionList(this.getAttribute('options')));
        break;
      case 'kind':
        this._applyKind();
        this._renderChips();
        this._refreshMenu();
        this._scheduleFold();
        break;
      case 'multiple':
        this._setValues(this._values);
        break;
      case 'free':
      case 'filter':
      case 'create-label':
        this._refreshMenu();
        break;
      case 'fold':
      case 'more-label':
        this._scheduleFold();
        break;
      case 'max-rows':
        this._applyMaxRows();
        break;
      case 'placeholder':
        this._renderChips();
        break;
      case 'loading':
        this._applyLoading();
        break;
      case 'readonly':
        this._applyReadonly();
        this._renderChips();
        this._scheduleFold();
        break;
      case 'name':
        this._syncForm();
        break;
      case 'remove-label':
        this._renderChips();
        break;
      case 'count-label':
        this._applyCount();
        break;
      case 'empty-label':
        this._applyEmptyText();
        break;
      // hint, error, required, required-label: syncValidity() after every change.
    }
  }

  _wordsChanged() {
    this._renderChips();
    this._applyEmptyText();
    this.syncValidity();
    this._refreshMenu();
    this._scheduleFold();
  }

  // ── API ──

  /** The input takes the focus; read-only, the first link, or "+n". */
  focus(options) {
    if (!this._input) { super.focus(options); return; }
    if (this._editable()) { this._input.focus(options); return; }
    const target = this._shownChips().map(chip => this._focusOf(chip)).find(Boolean)
      ?? (!this._more.hidden && !this._more.disabled ? this._more : null);
    if (target) target.focus(options);
  }

  get value() { return [...this._values]; }
  set value(v) { this._takeValues(valueList(v)); }

  /**
   * Values set by the page. Before render() they wait for it. Not through
   * the value accessor: before the upgrade a value set on the instance
   * hides it, and selected would overwrite the value the page set after it.
   */
  _takeValues(values) {
    this._valueSet = true;
    if (!this._input) { this._values = values; return; }
    this._setValues(values);
  }

  get options() { return this._options.map(option => ({ ...option })); }
  set options(v) {
    this._optionsSet = true;
    this._setOptions(optionList(v));
  }

  /** The chosen options with their labels. */
  get selected() { return this._values.map(value => ({ ...this._optionOf(value) })); }
  set selected(v) {
    const options = optionList(v);
    for (const option of options) this._known.set(option.value, option);
    this._takeValues(options.map(option => option.value));
  }

  get query() { return this._query; }

  get kind() { return KINDS.includes(this.getAttribute('kind')) ? this.getAttribute('kind') : 'tag'; }
  set kind(v) { if (KINDS.includes(v)) this.setAttribute('kind', v); else this.removeAttribute('kind'); }

  get multiple() { return this.getBoolAttr('multiple'); }
  set multiple(v) { this.setBoolAttr('multiple', v); }

  get free() { return this.getBoolAttr('free'); }
  set free(v) { this.setBoolAttr('free', v); }

  get fold() { return this.getBoolAttr('fold'); }
  set fold(v) { this.setBoolAttr('fold', v); }

  get loading() { return this.getBoolAttr('loading'); }
  set loading(v) { this.setBoolAttr('loading', v); }

  /** The rows of chips shown before the field scrolls; 0 for no limit. */
  get maxRows() { const n = parseInt(this.getAttribute('max-rows'), 10); return n > 0 ? n : 0; }
  set maxRows(v) { const n = parseInt(v, 10); if (n > 0) this.setAttribute('max-rows', String(n)); else this.removeAttribute('max-rows'); }

  /** "none": the page filters the options; otherwise the element does. */
  get filter() { return this.getAttribute('filter') === 'none' ? 'none' : 'contains'; }
  set filter(v) { if (v === 'none') this.setAttribute('filter', 'none'); else this.removeAttribute('filter'); }

  get placeholder() { return this.getAttribute('placeholder') || ''; }
  set placeholder(v) { if (v) this.setAttribute('placeholder', v); else this.removeAttribute('placeholder'); }

  get label() { return this.getAttribute('label') || ''; }
  set label(v) { if (v) this.setAttribute('label', v); else this.removeAttribute('label'); }

  get readOnly() { return this.getBoolAttr('readonly'); }
  set readOnly(v) { this.setBoolAttr('readonly', v); }

  get required() { return this.getBoolAttr('required'); }
  set required(v) { this.setBoolAttr('required', v); }

  get name() { return this.getAttribute('name'); }
  set name(v) { this.setAttribute('name', v); }

  get labelHidden() { return this.getBoolAttr('label-hidden'); }
  set labelHidden(v) { this.setBoolAttr('label-hidden', v); }
}

customElements.define('glk-chip-field', GlkChipField);

export { GlkChipField };

import { GlkFormElement, CONTROL_NAME_ATTRS, fieldLabelSheet, applyControlName } from './base.js';
import '@jungherz-de/glasskit/glasskit-styles.js';

// Attributes that belong to the inner <input> and are handed down unchanged:
// the picker's range and step, the typing limits, the pattern, autofill and
// the on-screen keyboard. Absent on the host means absent inside (since
// 1.17.0 — before, a date field with min still offered every past day).
const FORWARDED = ['min', 'max', 'step', 'minlength', 'maxlength', 'pattern', 'autocomplete', 'inputmode'];

// Prefix and suffix (since 1.22.0): two slots inside the field's box, on
// GlassKit's .glass-input-wrap. An affix shows only while something is
// slotted into it, and its width is measured, so the text keeps clear of a
// unit of any length. As in GlassKit, a click on text, an icon or a disabled
// control goes through to the field, and what can be used takes its own: an
// enabled control (<glk-button>, <glk-select> … are form-associated, so they
// count), a link, an element with tabindex. GlassKit's own rule cannot reach
// slotted elements, hence this one. ::slotted() sees the slotted element,
// not what is inside it: a button wrapped in a slotted <span> needs
// pointer-events: auto from the page. Until 1.22.1 every slotted element took
// the pointer — a unit caught the click meant for the field, a disabled
// button took it and moved the focus into the field, read-only and locked
// or not. Simple selectors only inside ::slotted(), so that no browser drops
// the rule.
const affixSheet = new CSSStyleSheet();
affixSheet.replaceSync(`
  .glass-input-wrap__prefix ::slotted(:enabled),
  .glass-input-wrap__prefix ::slotted(a[href]),
  .glass-input-wrap__prefix ::slotted([tabindex]:not(:disabled)),
  .glass-input-wrap__suffix ::slotted(:enabled),
  .glass-input-wrap__suffix ::slotted(a[href]),
  .glass-input-wrap__suffix ::slotted([tabindex]:not(:disabled)) { pointer-events: auto; }
  .glk-hidden-text {
    position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
    overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
  }
`);

// A secret (since 1.43.0): reveal on a password field adds a button that
// shows and hides the value — GlassKit's .glass-input-wrap__button, an eye,
// aria-pressed, named by reveal-label ("Show password"); the focus stays
// in the field. glk-reveal { shown } on every switch, so a page can log who
// looked. copy adds a button that puts the whole value on the clipboard,
// glk-copy { copied } after, and says copied-label ("Copied") for a moment.
// mask="last4" shows a read-only value as dots and its last four
// characters, "•••• 3f9a", while value, the form and the copy keep the
// whole of it. locked shows dots only, no buttons, and slot="reason" in
// their place — GlassKit's .glass-input-wrap__reason: a value someone may
// not see. Parts: reveal, copy, reason.
const EYE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.6 5.1A10.6 10.6 0 0 1 12 5c6.4 0 10 7 10 7a17.7 17.7 0 0 1-2.6 3.5M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/><line x1="2" y1="2" x2="22" y2="22"/></svg>';
const COPY = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
const LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
const DOTS = '\u2022\u2022\u2022\u2022';
const COPIED_MS = 2000;

// A name without a visible label (since 1.36.0), for fields in a table
// under one shared header: label-hidden keeps the label the field's name,
// out of sight, and aria-label or aria-labelledby on the host name the
// field instead, as on the check controls.
//
// The browser's input event is composed: it reaches the host by itself,
// retargeted. Until 1.36.0 the element sent one of its own on top, and a
// listener on the host got every key twice. One that is not composed is
// still handed on.
//
// counter (since 1.37.0) shows the value's length at the end of the label
// row, "12/58" with maxlength, as on <glk-textarea>.

class GlkInput extends GlkFormElement {
  static get observedAttributes() {
    return ['label', 'type', 'placeholder', 'error', 'hint', 'readonly', 'name', 'value', 'required', 'counter',
      'reveal', 'copy', 'mask', 'locked', 'reveal-label', 'copy-label', 'copied-label', ...FORWARDED, ...CONTROL_NAME_ATTRS];
  }

  static get hostStyles() { return [affixSheet, fieldLabelSheet]; }

  render() {
    const group = this.createElement('div', ['glass-input-group']);

    // Label — tied to the field by id, which only has to be unique inside
    // this shadow root. That gives the field its accessible name, and a click
    // on the label text focuses it.
    this._labelEl = this.createElement('label', ['glass-label'], { for: 'field', part: 'label' });
    this._labelEl.textContent = this.getAttribute('label') || '';

    // Input
    this._input = this.createElement('input', this._computeInputClasses(), {
      id: 'field',
      type: this.getAttribute('type') || 'text'
    });

    const placeholder = this.getAttribute('placeholder');
    if (placeholder) this._input.setAttribute('placeholder', placeholder);

    const name = this.getAttribute('name');
    if (name) this._input.setAttribute('name', name);

    // A value set as a property before render() has waited for it.
    const value = this._pendingValue ?? this.getAttribute('value');
    this._pendingValue = undefined;
    if (value) this._input.value = value;
    this._secret = value || '';

    if (this.getBoolAttr('readonly')) this._input.readOnly = true;
    if (this.getBoolAttr('required')) this._input.required = true;
    for (const attr of FORWARDED) this._forward(attr);

    // The field's box: the input, a prefix and a suffix slot on top of it
    this._box = this.createElement('div', ['glass-input-wrap'], { part: 'box' });
    this._prefix = this._createAffix('prefix');
    this._suffix = this._createAffix('suffix');
    // The field's own buttons and the reason of a locked one (since 1.43.0).
    this._revealBtn = this.createElement('button', ['glass-input-wrap__button'], { type: 'button', part: 'reveal', 'aria-pressed': 'false', hidden: '' });
    this._copyBtn = this.createElement('button', ['glass-input-wrap__button'], { type: 'button', part: 'copy', hidden: '' });
    this._copyBtn.innerHTML = COPY;
    this._reason = this.createElement('span', ['glass-input-wrap__reason'], { part: 'reason', hidden: '' });
    this._reason.innerHTML = LOCK;
    this._reason.appendChild(this.createElement('slot', [], { name: 'reason' }));
    this._suffix.append(this._reason, this._revealBtn, this._copyBtn);
    this._live = this.createElement('span', ['glk-hidden-text'], { role: 'status' });
    this._box.append(this._prefix, this._input, this._suffix, this._live);

    // Hint — read out with the field as its description
    this._hintEl = this.createElement('span', this._computeHintClasses(), { id: 'hint' });
    this._hintEl.textContent = this.getAttribute('hint') || '';

    group.appendChild(this._labelEl);
    group.appendChild(this._box);
    if (this.getAttribute('hint')) group.appendChild(this._hintEl);
    // A link at the end of the label row, slot="label-end" (since 1.33.0).
    group.appendChild(this._labelEndPlace(group));

    this._group = group;
    this._wrapper.appendChild(group);

    this._applyDescription();
    applyControlName(this, this._input);
    this._applySecret();
    this._syncFormValue();
  }

  /** Locked, or masked and read-only: the field shows something else than its value. */
  _hidesValue() {
    return this.getBoolAttr('locked') || (this.getAttribute('mask') === 'last4' && this.getBoolAttr('readonly'));
  }

  /** reveal, copy, mask and locked: the buttons, the reason and what the field shows. */
  _applySecret() {
    if (!this._input) return;
    const locked = this.getBoolAttr('locked');
    const password = (this.getAttribute('type') || 'text') === 'password';
    const reveal = this.getBoolAttr('reveal') && !locked && (password || this._hidesValue());
    this._revealBtn.hidden = !reveal;
    this._copyBtn.hidden = !this.getBoolAttr('copy') || locked;
    this._reason.hidden = !locked;
    if (!reveal) this._shown = false;
    this._revealBtn.setAttribute('aria-pressed', String(Boolean(this._shown)));
    this._revealBtn.innerHTML = this._shown ? EYE_OFF : EYE;
    this._revealBtn.setAttribute('aria-label', this.getAttribute('reveal-label') || 'Show password');
    if (!this._copied) this._copyBtn.setAttribute('aria-label', this.getAttribute('copy-label') || 'Copy');
    this._input.readOnly = locked || this.getBoolAttr('readonly');
    // What the field shows: the value, or dots in its place.
    const hides = this._hidesValue() && !(this._shown && !locked);
    if (hides) {
      const last = locked ? '' : this._secret.slice(-4);
      this._input.type = 'text';
      this._input.value = locked ? DOTS + DOTS : `${DOTS} ${last}`;
    } else {
      this._input.type = this._shown ? 'text' : (this.getAttribute('type') || 'text');
      if (this._masked) this._input.value = this._secret;
    }
    this._masked = hides;
    this._applyAffixes?.();
  }

  /** The value: the field's, or the one kept while the field shows dots. */
  _value() { return this._masked ? this._secret : this._input.value; }

  async _copy() {
    let copied = false;
    try {
      await navigator.clipboard.writeText(this._value());
      copied = true;
    } catch { copied = false; }
    if (copied) {
      const label = this.getAttribute('copied-label') || 'Copied';
      this._copied = true;
      this._copyBtn.innerHTML = CHECK;
      this._copyBtn.setAttribute('aria-label', label);
      this._live.textContent = label;
      clearTimeout(this._copiedTimer);
      this._copiedTimer = setTimeout(() => {
        this._copied = false;
        this._copyBtn.innerHTML = COPY;
        this._live.textContent = '';
        this._applySecret();
      }, COPIED_MS);
    }
    this.emit('glk-copy', { copied });
  }

  _createAffix(name) {
    const affix = this.createElement('span', [`glass-input-wrap__${name}`], { id: name, part: name, hidden: '' });
    affix.appendChild(this.createElement('slot', [], { name }));
    return affix;
  }

  setupEvents() {
    // aria-labelledby may name an element parsed after this one.
    requestAnimationFrame(() => applyControlName(this, this._input));
    this._onInput = (e) => {
      this._syncFormValue();
      this.emit('glk-input', { value: this._input.value });
      if (!e.composed) this.dispatchEvent(new Event('input', { bubbles: true }));
    };
    this._onChangeNative = () => {
      this.emit('glk-change', { value: this._input.value });
      this.dispatchEvent(new Event('change', { bubbles: true }));
    };
    this._input.addEventListener('input', this._onInput);
    this._input.addEventListener('change', this._onChangeNative);

    // Affixes: shown while something is slotted, measured while shown.
    this._onSlotChange = () => this._applyAffixes();
    this._box.addEventListener('slotchange', this._onSlotChange);
    this._affixObserver = new ResizeObserver(entries => {
      for (const entry of entries) {
        const size = entry.borderBoxSize?.[0]?.inlineSize ?? entry.contentRect.width;
        this._box.style.setProperty(`--gl-input-${entry.target.id}-size`, `${size}px`);
      }
    });
    this._affixObserver.observe(this._prefix);
    this._affixObserver.observe(this._suffix);
    this._applyAffixes();
    // The field's buttons keep the focus in the field under a pointer.
    this._keepFocus = (e) => { if (e.button === 0 && this.shadowRoot.activeElement === this._input) e.preventDefault(); };
    this._onReveal = () => {
      const { selectionStart: a, selectionEnd: b } = this._input;
      this._shown = !this._shown;
      this._applySecret();
      // The caret stays where it was. Chromium moves it to the start once
      // the new type is laid out, so it is put back after that as well.
      const keep = () => {
        if (this.shadowRoot.activeElement !== this._input || a == null || this._masked) return;
        try { this._input.setSelectionRange(a, b); } catch { /* a type without a selection */ }
      };
      keep();
      requestAnimationFrame(keep);
      this.emit('glk-reveal', { shown: this._shown });
    };
    this._onCopy = () => this._copy();
    this._revealBtn.addEventListener('mousedown', this._keepFocus);
    this._copyBtn.addEventListener('mousedown', this._keepFocus);
    this._revealBtn.addEventListener('click', this._onReveal);
    this._copyBtn.addEventListener('click', this._onCopy);
  }

  teardownEvents() {
    this._input?.removeEventListener('input', this._onInput);
    this._input?.removeEventListener('change', this._onChangeNative);
    this._box?.removeEventListener('slotchange', this._onSlotChange);
    this._affixObserver?.disconnect();
    this._revealBtn?.removeEventListener('mousedown', this._keepFocus);
    this._copyBtn?.removeEventListener('mousedown', this._keepFocus);
    this._revealBtn?.removeEventListener('click', this._onReveal);
    this._copyBtn?.removeEventListener('click', this._onCopy);
    clearTimeout(this._copiedTimer);
  }

  onAttributeChanged(name) {
    if (!this._input) return;
    switch (name) {
      case 'label':
        this._labelEl.textContent = this.getAttribute('label') || '';
        break;
      case 'type':
        this._input.setAttribute('type', this.getAttribute('type') || 'text');
        this._applySecret();
        break;
      case 'reveal':
      case 'copy':
      case 'mask':
      case 'locked':
      case 'reveal-label':
      case 'copy-label':
      case 'copied-label':
        this._applySecret();
        this._syncFormValue();
        break;
      case 'placeholder':
        this._input.setAttribute('placeholder', this.getAttribute('placeholder') || '');
        break;
      case 'error':
        this._input.className = this._computeInputClasses().join(' ');
        this._hintEl.className = this._computeHintClasses().join(' ');
        this._applyDescription();
        break;
      case 'hint':
        this._hintEl.textContent = this.getAttribute('hint') || '';
        if (this.getAttribute('hint') && !this._hintEl.parentNode) {
          this._group.appendChild(this._hintEl);
        }
        this._applyDescription();
        break;
      case 'readonly':
        this._input.readOnly = this.getBoolAttr('readonly');
        this._applySecret();
        break;
      case 'name':
        this._input.setAttribute('name', this.getAttribute('name') || '');
        break;
      case 'value':
        this._secret = this.getAttribute('value') || '';
        if (this._masked) this._applySecret();
        else this._input.value = this._secret;
        this._syncFormValue();
        break;
      case 'required':
        this._input.required = this.getBoolAttr('required');
        break;
      case 'aria-label':
      case 'aria-labelledby':
        applyControlName(this, this._input);
        break;
      case 'counter':
        this._applyDescription();
        this._applyCounter(this._input);
        break;
      default:
        if (FORWARDED.includes(name)) {
          this._forward(name);
          if (name === 'maxlength') this._applyCounter(this._input);
        }
    }
  }

  applyDisabled(disabled) { this._input.disabled = disabled; }

  /** An affix shows, and makes room in the field, only while something is slotted. */
  _applyAffixes() {
    for (const affix of [this._prefix, this._suffix]) {
      const own = affix === this._suffix && [this._reason, this._revealBtn, this._copyBtn].some(el => el && !el.hidden);
      const filled = own || affix.firstElementChild.assignedNodes().length > 0;
      affix.hidden = !filled;
      this._box.classList.toggle(`glass-input-wrap--${affix.id}`, filled);
    }
    this._applyDescription();
  }

  /**
   * Prefix, suffix and hint describe the field — a unit belongs to the value
   * it stands next to. With `error` set the hint is the error message and the
   * field is marked invalid. Server-side errors arrive this way, so `error`
   * stays a marker for assistive technology and does not block the form —
   * only the field's own constraints (required, pattern …) do.
   */
  _applyDescription() {
    const ids = [this._prefix, this._suffix].filter(affix => affix && !affix.hidden).map(affix => affix.id);
    if (this.getAttribute('hint')) ids.push('hint');
    if (this.getBoolAttr('counter')) ids.push('counter');
    if (ids.length) this._input.setAttribute('aria-describedby', ids.join(' '));
    else this._input.removeAttribute('aria-describedby');
    if (this.getBoolAttr('error')) this._input.setAttribute('aria-invalid', 'true');
    else this._input.removeAttribute('aria-invalid');
  }

  _forward(attr) {
    const value = this.getAttribute(attr);
    if (value === null) this._input.removeAttribute(attr);
    else this._input.setAttribute(attr, value);
  }

  _computeInputClasses() {
    const classes = ['glass-input'];
    if (this.getBoolAttr('error')) classes.push('glass-input--error');
    return classes;
  }

  _computeHintClasses() {
    const classes = ['glass-hint'];
    if (this.getBoolAttr('error')) classes.push('glass-hint--error');
    return classes;
  }

  get _validityField() { return this._input; }

  _syncFormValue() {
    if (!this._masked) this._secret = this._input.value;
    this.setFormValue(this._value());
    this._applyCounter(this._input);
  }

  resetValue() {
    this._secret = this.getAttribute('value') || '';
    if (this._masked) this._applySecret();
    else this._input.value = this._secret;
    this._syncFormValue();
  }

  get value() { return this._input ? this._value() : (this._pendingValue ?? this.getAttribute('value') ?? ''); }
  set value(v) {
    const value = v == null ? '' : String(v);
    // Frameworks set properties right after creating the element. Before
    // render() the value waits for it — it used to throw.
    if (!this._input) { this._pendingValue = value; return; }
    this._secret = value;
    if (this._masked) this._applySecret();
    else this._input.value = value;
    this._syncFormValue();
  }

  /** A button that shows and hides the value (since 1.43.0). */
  get reveal() { return this.getBoolAttr('reveal'); }
  set reveal(v) { this.setBoolAttr('reveal', v); }

  /** Whether the value shows now, by the reveal button (since 1.43.0). */
  get shown() { return Boolean(this._shown); }

  /** A button that copies the value (since 1.43.0). */
  get copy() { return this.getBoolAttr('copy'); }
  set copy(v) { this.setBoolAttr('copy', v); }

  /** "last4", or null (since 1.43.0). */
  get mask() { return this.getAttribute('mask') === 'last4' ? 'last4' : null; }
  set mask(v) { if (v === 'last4') this.setAttribute('mask', 'last4'); else this.removeAttribute('mask'); }

  /** Dots only, no buttons, the reason in their place (since 1.43.0). */
  get locked() { return this.getBoolAttr('locked'); }
  set locked(v) { this.setBoolAttr('locked', v); }

  get readOnly() { return this.getBoolAttr('readonly'); }
  set readOnly(v) { this.setBoolAttr('readonly', v); }

  get name() { return this.getAttribute('name'); }
  set name(v) { this.setAttribute('name', v); }

  get labelHidden() { return this.getBoolAttr('label-hidden'); }
  set labelHidden(v) { this.setBoolAttr('label-hidden', v); }
}

customElements.define('glk-input', GlkInput);

export { GlkInput };

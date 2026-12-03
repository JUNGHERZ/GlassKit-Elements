import { GlkFormElement, CONTROL_NAME_ATTRS, fieldLabelSheet, applyControlName } from './base.js';
import '@jungherz-de/glasskit/glasskit-styles.js';

// glk-input on every key; glk-change { value } once a value is done (since
// 1.35.0) — on leaving the field with a changed value, as <glk-input>, and
// on Ctrl+Enter or Cmd+Enter, where Enter alone breaks the line. Once per
// value: a change already reported by the keys is not reported again on
// leaving. A native change goes out with it. A value the page sets is the
// new baseline (since 1.42.0): the same text typed again after the page
// cleared the field is reported, and leaving it reports nothing.
//
// label-hidden, aria-label and aria-labelledby as on <glk-input> (since
// 1.36.0): the label stays the name out of sight, or the host names the
// field instead.
//
// The browser's input event is composed: it reaches the host by itself,
// retargeted. Until 1.36.0 the element sent one of its own on top, and a
// listener on the host got every key twice. One that is not composed is
// still handed on.
//
// The field's limits and hints are handed down as on <glk-input> (since
// 1.37.0): minlength, maxlength, autocomplete and inputmode — before, a
// text area took any number of characters. counter shows the length at the
// end of the label row, "12/145" with maxlength.
//
// Actions and a hint (since 1.42.0). slot="actions" lies inside the field's
// box, at its bottom end corner — a send button, as chat and prompt fields
// have it — on GlassKit's .glass-textarea-wrap. The field keeps the height
// of the actions free at its bottom, measured, so the text never runs under
// them; only what can be used takes the pointer, as on <glk-input>'s
// affixes. While the field is disabled or read-only, the slotted controls
// with a disabled property are disabled as well, and enabled again after.
// slot="hint", or the hint attribute for plain text, is a line below the
// field in GlassKit's .glass-hint, and describes the field, as the counter
// does.
//
// A reference above the text (since 1.43.0): slot="reference" lies inside
// the field's box at its top, GlassKit's .glass-textarea-wrap__reference —
// the message being replied to, a bar in the accent colour at its start,
// muted text up to two lines with an ellipsis, and a small button of the
// page's at its end that removes it (the page takes the reference away on
// its glk-click). It shows while something is slotted; the field keeps its
// height free at the top, measured, and it describes the field, so a
// screen reader hears what is being answered.
//
// Attributes: label, placeholder, rows, readonly, name, value, required,
//             counter, hint (since 1.42.0), minlength, maxlength,
//             autocomplete, inputmode, label-hidden, aria-label,
//             aria-labelledby
// Slots:      label-end, actions, hint (both since 1.42.0), reference
//             (since 1.43.0)
// Parts:      label, field, box, actions, hint (all but label since 1.42.0),
//             reference (since 1.43.0)

const FORWARDED = ['minlength', 'maxlength', 'autocomplete', 'inputmode'];

// What GlassKit's own pointer rule cannot reach in a slot: the slotted
// controls that can be used take the pointer.
const actionsSheet = new CSSStyleSheet();
actionsSheet.replaceSync(`
  .glass-textarea-wrap__actions ::slotted(:enabled),
  .glass-textarea-wrap__actions ::slotted(a[href]),
  .glass-textarea-wrap__actions ::slotted([tabindex]:not(:disabled)) { pointer-events: auto; }
  /* The reference (since 1.43.0): its text clamped to two lines, a button
     of its own at its end and taking the pointer. */
  .glass-textarea-wrap__reference ::slotted(:not(button, glk-button)) {
    flex: 1 1 auto; min-width: 0;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  }
  .glass-textarea-wrap__reference ::slotted(button),
  .glass-textarea-wrap__reference ::slotted(glk-button) { flex: none; }
  .glass-textarea-wrap__reference ::slotted(:enabled),
  .glass-textarea-wrap__reference ::slotted(a[href]),
  .glass-textarea-wrap__reference ::slotted([tabindex]:not(:disabled)) { pointer-events: auto; }
`);

class GlkTextarea extends GlkFormElement {
  static get observedAttributes() {
    return ['label', 'placeholder', 'rows', 'readonly', 'name', 'value', 'required', 'counter', 'hint', ...FORWARDED, ...CONTROL_NAME_ATTRS];
  }

  static get hostStyles() { return [fieldLabelSheet, actionsSheet]; }

  render() {
    const group = this.createElement('div', ['glass-input-group']);

    // Tied to the field by an id that only has to be unique in this shadow root.
    this._labelEl = this.createElement('label', ['glass-label'], { for: 'field', part: 'label' });
    this._labelEl.textContent = this.getAttribute('label') || '';

    this._textarea = this.createElement('textarea', ['glass-textarea'], { id: 'field', part: 'field' });
    const placeholder = this.getAttribute('placeholder');
    if (placeholder) this._textarea.setAttribute('placeholder', placeholder);

    const rows = this.getAttribute('rows');
    if (rows) this._textarea.setAttribute('rows', rows);

    const name = this.getAttribute('name');
    if (name) this._textarea.setAttribute('name', name);

    // A value set as a property before render() has waited for it.
    const value = this._pendingValue ?? this.getAttribute('value');
    this._pendingValue = undefined;
    if (value) this._textarea.value = value;

    if (this.getBoolAttr('readonly')) this._textarea.readOnly = true;
    if (this.getBoolAttr('required')) this._textarea.required = true;
    for (const attr of FORWARDED) this._forward(attr);

    // The field's box: the textarea and, on top of it, the actions.
    this._box = this.createElement('div', ['glass-textarea-wrap'], { part: 'box' });
    this._actions = this.createElement('span', ['glass-textarea-wrap__actions'], { part: 'actions', hidden: '' });
    this._actionsSlot = this.createElement('slot', [], { name: 'actions' });
    this._actions.appendChild(this._actionsSlot);
    // The reference above the text (since 1.43.0).
    this._reference = this.createElement('div', ['glass-textarea-wrap__reference'], { id: 'reference', part: 'reference', hidden: '' });
    this._referenceSlot = this.createElement('slot', [], { name: 'reference' });
    this._reference.appendChild(this._referenceSlot);
    this._box.append(this._reference, this._textarea, this._actions);

    // The hint below: the slotted content, else the attribute's text.
    this._hint = this.createElement('div', ['glass-hint'], { id: 'hint', part: 'hint', hidden: '' });
    this._hintSlot = this.createElement('slot', [], { name: 'hint' });
    this._hintSlot.textContent = this.getAttribute('hint') || '';
    this._hint.appendChild(this._hintSlot);

    group.appendChild(this._labelEl);
    group.appendChild(this._box);
    group.appendChild(this._hint);
    // A link at the end of the label row, slot="label-end" (since 1.33.0).
    group.appendChild(this._labelEndPlace(group));

    this._wrapper.appendChild(group);
    applyControlName(this, this._textarea);
    this._applyDescription();
    this._syncFormValue();
  }

  setupEvents() {
    // aria-labelledby may name an element parsed after this one.
    requestAnimationFrame(() => applyControlName(this, this._textarea));
    this._onInput = (e) => {
      this._syncFormValue();
      this.emit('glk-input', { value: this._textarea.value });
      if (!e.composed) this.dispatchEvent(new Event('input', { bubbles: true }));
    };
    this._onFocus = () => { this._committed = this._textarea.value; };
    this._onChangeNative = () => this._commit();
    this._onKeydown = (e) => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && !e.isComposing) this._commit();
    };
    this._textarea.addEventListener('input', this._onInput);
    this._textarea.addEventListener('focus', this._onFocus);
    this._textarea.addEventListener('change', this._onChangeNative);
    this._textarea.addEventListener('keydown', this._onKeydown);

    // Actions and hint: shown while something is in them, the actions measured.
    this._onSlotChange = () => this._applySlots();
    this._actionsSlot.addEventListener('slotchange', this._onSlotChange);
    this._hintSlot.addEventListener('slotchange', this._onSlotChange);
    this._referenceSlot.addEventListener('slotchange', this._onSlotChange);
    this._actionsObserver = new ResizeObserver(entries => {
      for (const entry of entries) {
        const size = entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height;
        const name = entry.target === this._reference ? 'reference' : 'actions';
        if (size > 0) this._box.style.setProperty(`--gl-textarea-${name}-size`, `${size}px`);
      }
    });
    this._actionsObserver.observe(this._actions);
    this._actionsObserver.observe(this._reference);
    this._applySlots();
  }

  teardownEvents() {
    this._textarea?.removeEventListener('input', this._onInput);
    this._textarea?.removeEventListener('focus', this._onFocus);
    this._textarea?.removeEventListener('change', this._onChangeNative);
    this._textarea?.removeEventListener('keydown', this._onKeydown);
    this._actionsSlot?.removeEventListener('slotchange', this._onSlotChange);
    this._hintSlot?.removeEventListener('slotchange', this._onSlotChange);
    this._referenceSlot?.removeEventListener('slotchange', this._onSlotChange);
    this._actionsObserver?.disconnect();
    this._actionsObserver = null;
  }

  /** The actions and the hint show while they have content; the actions follow the field's lock. */
  _applySlots() {
    if (!this._actions) return;
    this._actions.hidden = this._actionsSlot.assignedElements({ flatten: true }).length === 0;
    this._box.classList.toggle('glass-textarea-wrap--actions', !this._actions.hidden);
    this._reference.hidden = this._referenceSlot.assignedNodes({ flatten: true }).every(n => n.nodeType !== Node.ELEMENT_NODE && !n.textContent.trim());
    this._box.classList.toggle('glass-textarea-wrap--reference', !this._reference.hidden);
    this._hint.hidden = this._hintSlot.assignedElements({ flatten: true }).length === 0 && !this.getAttribute('hint');
    this._applyDescription();
    this._applyLock();
  }

  /**
   * While the field is disabled or read-only, the slotted controls are too.
   * Those it disabled carry data-glk-locked, so that only they are enabled
   * again; one the page disabled itself stays so.
   */
  _applyLock() {
    if (!this._actionsSlot) return;
    const locked = this._textarea.disabled || this._textarea.readOnly;
    for (const el of this._actionsSlot.assignedElements({ flatten: true })) {
      if (!('disabled' in el)) continue;
      if (locked && !el.disabled) { el.disabled = true; el.setAttribute('data-glk-locked', ''); }
      else if (!locked && el.hasAttribute('data-glk-locked')) { el.removeAttribute('data-glk-locked'); el.disabled = false; }
    }
  }

  /** glk-change and a native change, once for each value that is done. */
  _commit() {
    const value = this._textarea.value;
    if (value === this._committed) return;
    this._committed = value;
    this.emit('glk-change', { value });
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  onAttributeChanged(name) {
    if (!this._textarea) return;
    switch (name) {
      case 'label':
        this._labelEl.textContent = this.getAttribute('label') || '';
        break;
      case 'placeholder':
        this._textarea.setAttribute('placeholder', this.getAttribute('placeholder') || '');
        break;
      case 'rows':
        this._textarea.setAttribute('rows', this.getAttribute('rows') || '');
        break;
      case 'readonly':
        this._textarea.readOnly = this.getBoolAttr('readonly');
        this._applyLock();
        break;
      case 'hint':
        this._hintSlot.textContent = this.getAttribute('hint') || '';
        this._applySlots();
        break;
      case 'name':
        this._textarea.setAttribute('name', this.getAttribute('name') || '');
        break;
      case 'value':
        this._textarea.value = this._committed = this.getAttribute('value') || '';
        this._syncFormValue();
        break;
      case 'required':
        this._textarea.required = this.getBoolAttr('required');
        break;
      case 'aria-label':
      case 'aria-labelledby':
        applyControlName(this, this._textarea);
        break;
      case 'counter':
        this._applyDescription();
        this._applyCounter(this._textarea);
        break;
      default:
        if (FORWARDED.includes(name)) {
          this._forward(name);
          this._applyCounter(this._textarea);
        }
    }
  }

  applyDisabled(disabled) { this._textarea.disabled = disabled; this._applyLock(); }

  get _validityField() { return this._textarea; }

  _forward(attr) {
    const value = this.getAttribute(attr);
    if (value === null) this._textarea.removeAttribute(attr);
    else this._textarea.setAttribute(attr, value);
  }

  /** The hint and the counter describe the field while they show. */
  _applyDescription() {
    const ids = [];
    if (this._reference && !this._reference.hidden) ids.push('reference');
    if (this._hint && !this._hint.hidden) ids.push('hint');
    if (this.getBoolAttr('counter')) ids.push('counter');
    if (ids.length) this._textarea.setAttribute('aria-describedby', ids.join(' '));
    else this._textarea.removeAttribute('aria-describedby');
  }

  _syncFormValue() {
    this.setFormValue(this._textarea.value);
    this._applyCounter(this._textarea);
  }

  resetValue() {
    this._textarea.value = this._committed = this.getAttribute('value') || '';
    this._syncFormValue();
  }

  get value() { return this._textarea ? this._textarea.value : (this._pendingValue ?? this.getAttribute('value') ?? ''); }
  set value(v) {
    const value = v == null ? '' : String(v);
    // Frameworks set properties right after creating the element. Before
    // render() the value waits for it — it used to throw.
    if (!this._textarea) { this._pendingValue = value; return; }
    this._textarea.value = this._committed = value;
    this._syncFormValue();
  }

  get hint() { return this.getAttribute('hint') || ''; }
  set hint(v) { if (v) this.setAttribute('hint', v); else this.removeAttribute('hint'); }

  get readOnly() { return this.getBoolAttr('readonly'); }
  set readOnly(v) { this.setBoolAttr('readonly', v); }

  get labelHidden() { return this.getBoolAttr('label-hidden'); }
  set labelHidden(v) { this.setBoolAttr('label-hidden', v); }
}

customElements.define('glk-textarea', GlkTextarea);

export { GlkTextarea };

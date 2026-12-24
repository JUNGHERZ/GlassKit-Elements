import { GlkFormElement, markBusy } from './base.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';

// glk-input { value } on every step; glk-change { value } once a value is
// set (since 1.36.0): when the pointer lets go of the thumb, and on every
// key, as the native slider's change — one request instead of one per step
// of a drag. A native change goes out with it; the inner one does not leave
// the shadow root.
//
// The browser's input event is composed: it reaches the host by itself,
// retargeted. Until 1.36.0 the element sent one of its own on top, and a
// listener on the host got every step twice. One that is not composed is
// still handed on.
//
// The text at the end of the label row is the value with its unit (since
// 1.45.0; until then a percent sign stood after every value): unit="days"
// writes "30 days", unit="" the bare number, no unit attribute "30%". A
// unit that begins with a letter keeps a space before it, a sign stands at
// the number ("21°"), and white space of its own stays (unit=" €"). Where
// a unit is not enough, the property format writes the whole text from the
// number:
//
//   range.format = v => (v === 0 ? 'off' : `${Math.floor(v / 60)} h ${v % 60} min`);
//
// The slider says the same text (aria-valuetext); before, a screen reader
// heard the number alone.
//
// busy (since 1.49.0): a ring turns in the thumb while the page saves, the
// slider keeps the focus and does not move — see base.js. A press still
// brings the focus; the value it would set is taken back before anything is
// drawn, on every way there is to move a slider.

const KEYS = ['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown'];

class GlkRange extends GlkFormElement {
  static get observedAttributes() {
    return ['label', 'min', 'max', 'value', 'step', 'name', 'unit', 'busy'];
  }

  render() {
    const group = this.createElement('div', ['glass-range-group']);

    const header = this.createElement('div', ['glass-range-header']);

    // Tied to the slider by an id that only has to be unique in this shadow root.
    this._labelEl = this.createElement('label', [], { for: 'field' });
    this._labelEl.textContent = this.getAttribute('label') || '';

    this._valueEl = this.createElement('span', ['glass-range-value']);

    header.appendChild(this._labelEl);
    header.appendChild(this._valueEl);

    // step before value: a browser holds the value to the step it knows when
    // the value arrives. The other way round value="7.5" step="0.1" started
    // at 8 (until 1.45.0).
    const step = this.getAttribute('step');
    this._input = this.createElement('input', ['glass-range'], {
      id: 'field',
      type: 'range',
      min: this.getAttribute('min') || '0',
      max: this.getAttribute('max') || '100',
      ...(step ? { step } : {}),
      value: this.getAttribute('value') || '50'
    });

    const name = this.getAttribute('name');
    if (name) this._input.setAttribute('name', name);

    // The reset value is the attribute's; a value set as a property before
    // render() has waited for it and comes on top.
    this._defaultValue = this._input.value;
    if (this._pendingValue !== undefined) this._input.value = this._pendingValue;
    this._pendingValue = undefined;
    this._updateValueDisplay();

    group.appendChild(header);
    group.appendChild(this._input);

    this._wrapper.appendChild(group);
    this._syncFormValue();
  }

  setupEvents() {
    this._onInput = (e) => {
      if (this._held) {
        this._input.value = this._shown;
        e.stopPropagation();
        return;
      }
      this._updateValueDisplay();
      this._syncFormValue();
      this.emit('glk-input', { value: this._input.value });
      if (!e.composed) this.dispatchEvent(new Event('input', { bubbles: true }));
    };
    this._onChange = () => {
      if (this._held) return;
      this.emit('glk-change', { value: this._input.value });
      this.dispatchEvent(new Event('change', { bubbles: true }));
    };
    this._input.addEventListener('input', this._onInput);
    this._input.addEventListener('change', this._onChange);
    this._onHold = (e) => { if (this._held && KEYS.includes(e.key)) e.preventDefault(); };
    this._input.addEventListener('keydown', this._onHold);
  }

  teardownEvents() {
    this._input?.removeEventListener('input', this._onInput);
    this._input?.removeEventListener('change', this._onChange);
    this._input?.removeEventListener('keydown', this._onHold);
  }

  onAttributeChanged(name) {
    if (!this._input) return;
    switch (name) {
      case 'label':
        this._labelEl.textContent = this.getAttribute('label') || '';
        break;
      // The browser holds the value between min and max and on a step: the
      // text and the form's value follow it (since 1.45.0).
      case 'min':
        this._input.min = this.getAttribute('min') || '0';
        this._updateValueDisplay();
        this._syncFormValue();
        break;
      case 'max':
        this._input.max = this.getAttribute('max') || '100';
        this._updateValueDisplay();
        this._syncFormValue();
        break;
      case 'value':
        this._input.value = this.getAttribute('value') || '50';
        this._updateValueDisplay();
        this._syncFormValue();
        break;
      case 'step':
        this._input.step = this.getAttribute('step') || '';
        this._updateValueDisplay();
        this._syncFormValue();
        break;
      case 'unit':
        this._updateValueDisplay();
        break;
      case 'busy':
        this._applyBusy();
        break;
      case 'name':
        this._input.setAttribute('name', this.getAttribute('name') || '');
        break;
    }
  }

  applyDisabled(disabled) {
    this._input.disabled = disabled;
    this._applyBusy();
  }

  _applyBusy() { markBusy(this._input, this._held); }

  get _focusField() { return this._input; }

  /** The value as text: format's, or the number with its unit. */
  _valueText() {
    const text = this._format?.(Number(this._input.value));
    if (text !== null && text !== undefined) return String(text);
    const unit = this.unit;
    return `${this._input.value}${/^\p{L}/u.test(unit) ? '\u00A0' : ''}${unit}`;
  }

  _updateValueDisplay() {
    const text = this._valueText();
    this._valueEl.textContent = text;
    this._input.setAttribute('aria-valuetext', text);
  }

  _syncFormValue() {
    this._shown = this._input.value;
    this.setFormValue(this._shown);
  }

  resetValue() {
    this._input.value = this._defaultValue;
    this._updateValueDisplay();
    this._syncFormValue();
  }

  get value() { return this._input ? this._input.value : (this._pendingValue ?? this.getAttribute('value') ?? '50'); }
  set value(v) {
    const value = v == null ? '' : String(v);
    // Frameworks set properties right after creating the element. Before
    // render() the value waits for it — it used to throw.
    if (!this._input) { this._pendingValue = value; return; }
    this._input.value = value;
    this._updateValueDisplay();
    this._syncFormValue();
  }

  /** What the last change started is under way: the control rests and keeps its focus (since 1.49.0). */
  get busy() { return this.getBoolAttr('busy'); }
  set busy(v) { this.setBoolAttr('busy', v); }

  /** What stands after the number (since 1.45.0): "%" without the attribute. */
  get unit() { return this.getAttribute('unit') ?? '%'; }
  set unit(v) {
    if (v === null || v === undefined) this.removeAttribute('unit');
    else this.setAttribute('unit', String(v));
  }

  /**
   * Writes the value's text from the number (since 1.45.0), instead of the
   * unit; where it returns null or undefined, the unit stands. Null when
   * unset. Set it again when something else it reads has changed.
   */
  get format() { return this._format ?? null; }
  set format(v) {
    this._format = typeof v === 'function' ? v : null;
    if (this._input) this._updateValueDisplay();
  }
}

customElements.define('glk-range', GlkRange);

export { GlkRange };

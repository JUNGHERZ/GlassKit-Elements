import { GlkFormElement, CONTROL_NAME_ATTRS, checkControlSheet, applyControlName, holdClicks, forwardHostClicks, submitOnEnter, markBusy } from './base.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';

// A name without a visible label (since 1.33.1), for a control at the end of
// a row whose title stands on the left: aria-label or aria-labelledby on the
// host name the native control inside, or label-hidden keeps the label's
// text as the name, out of sight. label-position="start" puts the text
// before the control, and full (since 1.39.0) spreads the control over
// its row — with label-position="start" the control at the row's end, as
// in the settings of iOS. Parts: label, and the control's box.
//
// Since 1.43.0, for a matrix of rights and for tiles of photos:
// - indeterminate: the mixed state GlassKit draws since 1.42.0, handed to
//   the inner checkbox, so it is read as mixed. A click makes it whole: the
//   attribute goes, glk-change reports the new state.
// - inherited: the box shows `checked` as the value that applies from a
//   general rule, not one set here — GlassKit's .glass-checkbox--inherited,
//   a dashed edge, a muted fill for "yes". Described as "inherited"
//   (inherited-label).
// - state="denied": forbidden here — a cross on the error colour,
//   GlassKit's .glass-checkbox--denied. The box is unticked and described
//   as "denied" (denied-label).
//   A click on either emits glk-change { checked, inherited, state } as
//   ever; the page decides what follows and removes the attribute when it
//   sets the value here.
// - on-media: the box on a picture, on an opaque plate with a white edge —
//   GlassKit's .glass-checkbox--on-media.
//
// busy (since 1.49.0): a ring turns around the tick while the page saves,
// the box keeps the focus and a press changes nothing — see base.js.

const CHECKMARK_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
const STATES = ['denied'];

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
`);

class GlkCheckbox extends GlkFormElement {
  static get observedAttributes() {
    return ['checked', 'label', 'name', 'value', 'required', 'busy', 'indeterminate', 'inherited', 'state', 'on-media', 'inherited-label', 'denied-label', ...CONTROL_NAME_ATTRS];
  }

  static get hostStyles() { return [checkControlSheet, sheet]; }

  render() {
    const label = this.createElement('label', ['glass-checkbox']);

    this._input = this.createElement('input', ['glass-checkbox__input'], {
      type: 'checkbox'
    });

    const name = this.getAttribute('name');
    if (name) this._input.setAttribute('name', name);

    const box = this.createElement('span', ['glass-checkbox__box'], { part: 'box' });
    box.innerHTML = CHECKMARK_SVG;

    this._labelEl = this.createElement('span', ['glass-checkbox__label'], { part: 'label' });
    this._labelEl.textContent = this.getAttribute('label') || '';

    // What an inherited or denied box is: its description (since 1.43.0).
    this._note = this.createElement('span', ['glk-hidden-text'], { id: 'state-note', hidden: '' });

    label.appendChild(this._input);
    label.appendChild(box);
    label.appendChild(this._labelEl);
    label.appendChild(this._note);
    this._label = label;

    if (this.getBoolAttr('checked')) this._input.checked = true;
    if (this.getBoolAttr('required')) this._input.required = true;

    this._defaultChecked = this.getBoolAttr('checked');
    this._wrapper.appendChild(label);
    applyControlName(this, this._input);
    this._applyLook();
    this._syncFormValue();
  }

  /** indeterminate, inherited, state and on-media: GlassKit's classes and the description. */
  _applyLook() {
    const inherited = this.getBoolAttr('inherited');
    const state = this.state;
    this._label.classList.toggle('glass-checkbox--inherited', inherited);
    this._label.classList.toggle('glass-checkbox--denied', state === 'denied');
    this._label.classList.toggle('glass-checkbox--on-media', this.getBoolAttr('on-media'));
    this._input.indeterminate = this.getBoolAttr('indeterminate') && state !== 'denied';
    // Denied is unticked: read as not checked.
    if (state === 'denied' && this._input.checked) {
      this._input.checked = false;
      this._syncing = true;
      this.setBoolAttr('checked', false);
      this._syncing = false;
      this._syncFormValue();
    }
    const notes = [];
    if (state === 'denied') notes.push(this._word('denied', 'denied-label'));
    else if (inherited) notes.push(this._word('inherited', 'inherited-label'));
    this._note.textContent = notes.join(', ');
    if (notes.length) this._input.setAttribute('aria-describedby', 'state-note');
    else this._input.removeAttribute('aria-describedby');
  }

  setupEvents() {
    // aria-labelledby may name an element parsed after this one.
    requestAnimationFrame(() => applyControlName(this, this._input));
    this._onChange = () => {
      this._syncing = true;
      this.setBoolAttr('checked', this._input.checked);
      // A click makes a mixed box whole.
      this.setBoolAttr('indeterminate', false);
      this._syncing = false;
      this._syncFormValue();
      this.emit('glk-change', { checked: this._input.checked, inherited: this.getBoolAttr('inherited'), state: this.state });
      this.dispatchEvent(new Event('change', { bubbles: true }));
    };
    this._input.addEventListener('change', this._onChange);
    this._unhold = holdClicks(this._input, () => this._held);
    this._unforwardClicks = forwardHostClicks(this, () => this._input);
    this._unsubmit = submitOnEnter(this, this._input);
  }

  teardownEvents() {
    this._input?.removeEventListener('change', this._onChange);
    this._unhold?.();
    this._unforwardClicks?.();
    this._unsubmit?.();
  }

  onAttributeChanged(name) {
    if (this._syncing) return;
    if (!this._input) return;
    switch (name) {
      case 'aria-label':
      case 'aria-labelledby':
        applyControlName(this, this._input);
        break;
      case 'checked':
        this._input.checked = this.getBoolAttr('checked');
        this._syncFormValue();
        break;
      case 'label':
        this._labelEl.textContent = this.getAttribute('label') || '';
        break;
      case 'name':
        this._input.setAttribute('name', this.getAttribute('name') || '');
        break;
      case 'required':
        this._input.required = this.getBoolAttr('required');
        break;
      case 'busy':
        this._applyBusy();
        break;
      case 'indeterminate':
      case 'inherited':
      case 'state':
      case 'on-media':
      case 'inherited-label':
      case 'denied-label':
        this._applyLook();
        break;
    }
  }

  _wordsChanged() { this._applyLook(); }

  applyDisabled(disabled) {
    this._input.disabled = disabled;
    this._applyBusy();
  }

  _applyBusy() { markBusy(this._input, this._held); }

  get _validityField() { return this._input; }

  _syncFormValue() {
    const val = this.getAttribute('value') || 'on';
    this.setFormValue(this._input.checked ? val : null);
  }

  resetValue() {
    this._input.checked = this._defaultChecked;
    this.setBoolAttr('checked', this._defaultChecked);
    this._syncFormValue();
  }

  // Before render() the attribute carries the state: render() reads it.
  get checked() { return this._input ? this._input.checked : this.getBoolAttr('checked'); }
  set checked(v) {
    if (this._input) this._input.checked = v;
    this.setBoolAttr('checked', v);
    if (this._input) this._syncFormValue();
  }

  /** The mixed state (since 1.43.0), as on a native checkbox. */
  get indeterminate() { return this._input ? this._input.indeterminate : this.getBoolAttr('indeterminate'); }
  set indeterminate(v) { this.setBoolAttr('indeterminate', v); }

  /** The value applies from a general rule, not set here (since 1.43.0). */
  get inherited() { return this.getBoolAttr('inherited'); }
  set inherited(v) { this.setBoolAttr('inherited', v); }

  /** "denied", or null (since 1.43.0). */
  get state() {
    const v = this.getAttribute('state');
    return STATES.includes(v) ? v : null;
  }
  set state(v) {
    if (STATES.includes(v)) this.setAttribute('state', v);
    else this.removeAttribute('state');
  }

  /** The box on a picture (since 1.43.0). */
  get onMedia() { return this.getBoolAttr('on-media'); }
  set onMedia(v) { this.setBoolAttr('on-media', v); }

  /** What the last change started is under way: the control rests and keeps its focus (since 1.49.0). */
  get busy() { return this.getBoolAttr('busy'); }
  set busy(v) { this.setBoolAttr('busy', v); }

  get name() { return this.getAttribute('name'); }
  set name(v) { this.setAttribute('name', v); }

  get value() { return this.getAttribute('value') || 'on'; }
  set value(v) { this.setAttribute('value', v); }

  get labelHidden() { return this.getBoolAttr('label-hidden'); }
  set labelHidden(v) { this.setBoolAttr('label-hidden', v); }

  /** The control over the whole row, text and control at its ends (since 1.39.0). */
  get full() { return this.getBoolAttr('full'); }
  set full(v) { this.setBoolAttr('full', v); }

  /** "end" (the default) or "start". */
  get labelPosition() { return this.getAttribute('label-position') === 'start' ? 'start' : 'end'; }
  set labelPosition(v) {
    if (v === 'start') this.setAttribute('label-position', 'start');
    else this.removeAttribute('label-position');
  }
}

customElements.define('glk-checkbox', GlkCheckbox);

export { GlkCheckbox };

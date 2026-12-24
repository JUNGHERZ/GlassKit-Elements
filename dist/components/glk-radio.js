import { GlkFormElement, CONTROL_NAME_ATTRS, checkControlSheet, applyControlName, holdClicks, forwardHostClicks, submitOnEnter, markBusy } from './base.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';

// A name without a visible label (since 1.33.1), for a control at the end of
// a row whose title stands on the left: aria-label or aria-labelledby on the
// host name the native control inside, or label-hidden keeps the label's
// text as the name, out of sight. label-position="start" puts the text
// before the control, and full (since 1.39.0) spreads the control over
// its row — with label-position="start" the control at the row's end, as
// in the settings of iOS. Parts: label, and the control's circle.
// on-media (since 1.43.0) lays the circle on a picture: an opaque plate with
// a white edge, GlassKit's .glass-radio--on-media — tiles of photos to pick
// one of.
// busy (since 1.49.0): a ring turns around the dot while the page saves, the
// radio keeps the focus and a press changes nothing — see base.js. The group
// has one value, so one busy radio rests all of it: the others say
// aria-disabled, without a ring, and the arrow keys move nothing.

// ── Grouping ──
// Every <glk-radio> keeps its <input type="radio"> in its own shadow root, and
// native radio grouping works per tree — it does not reach across shadow
// boundaries. Two <glk-radio name="x"> would therefore both stay checked. So
// the group is kept here instead, following the native definition as closely
// as we can: same `name`, same containing tree, same form owner.

const ARROW_KEYS = {
  ArrowDown:  1, ArrowRight:  1,
  ArrowUp:   -1, ArrowLeft:  -1
};

/** Form owner, also for a peer that has not been upgraded yet. */
function ownerForm(el) {
  return (el.form !== undefined ? el.form : el.closest('form')) ?? null;
}

/** Only the selected radio is a tab stop; arrow keys move within the group. */
function syncGroupTabIndex(group) {
  const enabled = group.filter(el => !el._actuallyDisabled);
  if (!enabled.length) return;
  const focusable = enabled.find(el => el.checked) || enabled[0];
  for (const el of group) {
    if (el._input) el._input.tabIndex = el === focusable ? 0 : -1;
  }
}

// Also asked of a peer that has not been upgraded yet.
const isBusy = el => el.hasAttribute('busy') && !el.matches(':disabled');

/** A busy radio says so, and every one of its group that it rests. */
function syncGroupBusy(group) {
  const resting = group.some(isBusy);
  for (const el of group) {
    if (!el._input) continue;            // not rendered yet; syncs when it is
    markBusy(el._input, isBusy(el), resting && !el._actuallyDisabled);
    el._label.classList.toggle('is-resting', resting);
    el._restsWith = resting ? group : null;
  }
}

const restingSheet = new CSSStyleSheet();
restingSheet.replaceSync('.glass-radio.is-resting { cursor: progress; }');

class GlkRadio extends GlkFormElement {
  static get observedAttributes() {
    return ['checked', 'label', 'name', 'value', 'required', 'on-media', 'busy', ...CONTROL_NAME_ATTRS];
  }

  static get hostStyles() { return [checkControlSheet, restingSheet]; }

  render() {
    const label = this.createElement('label', ['glass-radio']);

    this._input = this.createElement('input', ['glass-radio__input'], {
      type: 'radio'
    });

    const name = this.getAttribute('name');
    if (name) this._input.setAttribute('name', name);

    const val = this.getAttribute('value');
    if (val) this._input.setAttribute('value', val);

    const circle = this.createElement('span', ['glass-radio__circle'], { part: 'circle' });
    const dot = this.createElement('span', ['glass-radio__dot']);
    circle.appendChild(dot);

    this._labelEl = this.createElement('span', ['glass-radio__label'], { part: 'label' });
    this._labelEl.textContent = this.getAttribute('label') || '';

    label.appendChild(this._input);
    label.appendChild(circle);
    label.appendChild(this._labelEl);
    this._label = label;
    label.classList.toggle('glass-radio--on-media', this.getBoolAttr('on-media'));

    if (this.getBoolAttr('checked')) this._input.checked = true;

    this._defaultChecked = this.getBoolAttr('checked');
    this._wrapper.appendChild(label);
    applyControlName(this, this._input);
    this._syncFormValue();

    // Elements upgrade in document order, so the last `checked` one in the
    // markup wins the group — the same outcome native radios produce.
    if (this._input.checked) this._uncheckPeers();
    syncGroupTabIndex(this._group());
  }

  setupEvents() {
    // aria-labelledby may name an element parsed after this one.
    requestAnimationFrame(() => applyControlName(this, this._input));
    this._onChange = () => this._applyChange();

    this._onKeyDown = (e) => {
      const dir = ARROW_KEYS[e.key];
      if (!dir || e.ctrlKey || e.metaKey || e.altKey) return;
      const group = this._group().filter(el => !el._actuallyDisabled);
      if (group.length < 2) return;
      e.preventDefault();
      if (group.some(isBusy)) return;
      const next = group[(group.indexOf(this) + dir + group.length) % group.length];
      next._input.focus();
      next._input.checked = true;
      next._applyChange();
    };

    this._input.addEventListener('change', this._onChange);
    this._input.addEventListener('keydown', this._onKeyDown);
    this._unhold = holdClicks(this._input, () => this._group().some(isBusy));
    syncGroupBusy(this._group());
    this._unforwardClicks = forwardHostClicks(this, () => this._input);
    this._unsubmit = submitOnEnter(this, this._input);
  }

  teardownEvents() {
    this._input?.removeEventListener('change', this._onChange);
    this._input?.removeEventListener('keydown', this._onKeyDown);
    this._unhold?.();
    this._unforwardClicks?.();
    this._unsubmit?.();
    // Taken out of the document, a busy radio rests its group no longer.
    if (this._restsWith) syncGroupBusy(this._restsWith.filter(el => el !== this && el.isConnected));
  }

  /** Shared by user change and arrow-key selection, so both look identical. */
  _applyChange() {
    if (this._input.checked) this._uncheckPeers();
    this._syncing = true;
    this.setBoolAttr('checked', this._input.checked);
    this._syncing = false;
    this._syncFormValue();
    syncGroupTabIndex(this._group());
    this.emit('glk-change', { checked: this._input.checked, value: this._input.value });
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  /**
   * The radio group per the HTML definition: same name, same tree, same form
   * owner — in document order, this element included.
   */
  _group() {
    const name = this.getAttribute('name');
    const root = this.getRootNode();
    if (!name || typeof root?.querySelectorAll !== 'function') return [this];
    const form = ownerForm(this);
    return [...root.querySelectorAll('glk-radio')].filter(
      el => el.getAttribute('name') === name && ownerForm(el) === form
    );
  }

  _uncheckPeers() {
    for (const el of this._group()) {
      if (el !== this && el.checked) el.checked = false;
    }
  }

  get _validityField() { return this._input; }

  /**
   * Radios are missing a value as a group: one required radio makes the
   * whole group required, and any checked one satisfies it. Each input here
   * sits alone in its shadow root, so the group's verdict is worked out across
   * the elements and handed to every member. The inner input carries
   * `required` only while the group lacks a value — that way it produces the
   * browser's own message for it.
   */
  syncValidity() {
    const group = this._group();
    const missing = group.some(el => el.hasAttribute('required')) && !group.some(el => el.checked);
    for (const el of group) {
      if (!el._input) continue;            // not rendered yet; syncs when it is
      el._input.required = missing;
      super.syncValidity.call(el);
    }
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
        if (this._input.checked) this._uncheckPeers();
        this._syncFormValue();
        syncGroupTabIndex(this._group());
        break;
      case 'label':
        this._labelEl.textContent = this.getAttribute('label') || '';
        break;
      case 'name': {
        this._input.setAttribute('name', this.getAttribute('name') || '');
        syncGroupTabIndex(this._group());
        const before = this._restsWith?.filter(el => el !== this);
        if (before) syncGroupBusy(before);
        syncGroupBusy(this._group());
        break;
      }
      case 'busy':
        syncGroupBusy(this._group());
        break;
      case 'value':
        this._input.setAttribute('value', this.getAttribute('value') || '');
        this._syncFormValue();
        break;
      case 'on-media':
        this._label.classList.toggle('glass-radio--on-media', this.getBoolAttr('on-media'));
        break;
    }
  }

  applyDisabled(disabled) {
    this._input.disabled = disabled;
    syncGroupTabIndex(this._group());
    syncGroupBusy(this._group());
  }

  _syncFormValue() {
    const val = this.getAttribute('value') || '';
    this.setFormValue(this._input.checked ? val : null);
  }

  resetValue() {
    this._input.checked = this._defaultChecked;
    this.setBoolAttr('checked', this._defaultChecked);
    this._syncFormValue();
    syncGroupTabIndex(this._group());
  }

  // Before render() the attribute carries the state: render() reads it.
  get checked() { return this._input ? this._input.checked : this.getBoolAttr('checked'); }
  set checked(v) {
    if (this._input) this._input.checked = v;
    // Also covers the case where the attribute is already present, so
    // setBoolAttr stays silent and onAttributeChanged never runs.
    if (v) this._uncheckPeers();
    this.setBoolAttr('checked', v);
    if (this._input) this._syncFormValue();
    syncGroupTabIndex(this._group());
  }

  /** What the last change started is under way: the group rests, the radio keeps its focus (since 1.49.0). */
  get busy() { return this.getBoolAttr('busy'); }
  set busy(v) { this.setBoolAttr('busy', v); }

  get name() { return this.getAttribute('name'); }
  set name(v) { this.setAttribute('name', v); }

  get value() { return this.getAttribute('value'); }
  set value(v) { this.setAttribute('value', v); }

  get labelHidden() { return this.getBoolAttr('label-hidden'); }
  set labelHidden(v) { this.setBoolAttr('label-hidden', v); }

  /** The circle on a picture (since 1.43.0). */
  get onMedia() { return this.getBoolAttr('on-media'); }
  set onMedia(v) { this.setBoolAttr('on-media', v); }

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

customElements.define('glk-radio', GlkRadio);

export { GlkRadio };

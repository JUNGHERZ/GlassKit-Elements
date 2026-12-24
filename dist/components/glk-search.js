import { GlkFormElement, submitOnEnter } from './base.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';

// The browser's input event is composed: it reaches the host by itself,
// retargeted. Until 1.36.0 the element sent one of its own on top, and a
// listener on the host got every key twice. One that is not composed is
// still handed on.
//
// Enter sends the element's form (since 1.45.0), as in a native field; see
// submitOnEnter() in base.js.

const SEARCH_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`;

class GlkSearch extends GlkFormElement {
  static get observedAttributes() {
    return ['placeholder', 'name', 'value', 'label'];
  }

  render() {
    const container = this.createElement('div', ['glass-search']);

    const icon = this.createElement('span', ['glass-search__icon']);
    icon.innerHTML = SEARCH_SVG;

    this._input = this.createElement('input', ['glass-input'], {
      type: 'search'
    });

    const placeholder = this.getAttribute('placeholder');
    if (placeholder) this._input.setAttribute('placeholder', placeholder);

    // The search field has no visible label; `label` names it for assistive
    // technology. Without it the placeholder is all a screen reader can say.
    this._applyLabel();

    const name = this.getAttribute('name');
    if (name) this._input.setAttribute('name', name);

    // A value set as a property before render() has waited for it.
    const value = this._pendingValue ?? this.getAttribute('value');
    this._pendingValue = undefined;
    if (value) this._input.value = value;

    container.appendChild(icon);
    container.appendChild(this._input);

    this._wrapper.appendChild(container);
    this._syncFormValue();
  }

  setupEvents() {
    this._onInput = (e) => {
      this._syncFormValue();
      this.emit('glk-input', { value: this._input.value });
      if (!e.composed) this.dispatchEvent(new Event('input', { bubbles: true }));
    };
    this._input.addEventListener('input', this._onInput);
    this._unsubmit = submitOnEnter(this, this._input);
  }

  teardownEvents() {
    this._input?.removeEventListener('input', this._onInput);
    this._unsubmit?.();
  }

  onAttributeChanged(name) {
    if (!this._input) return;
    switch (name) {
      case 'placeholder':
        this._input.setAttribute('placeholder', this.getAttribute('placeholder') || '');
        break;
      case 'name':
        this._input.setAttribute('name', this.getAttribute('name') || '');
        break;
      case 'value':
        this._input.value = this.getAttribute('value') || '';
        this._syncFormValue();
        break;
      case 'label':
        this._applyLabel();
        break;
    }
  }

  applyDisabled(disabled) { this._input.disabled = disabled; }

  get _focusField() { return this._input; }

  _applyLabel() {
    const label = this.getAttribute('label');
    if (label) this._input.setAttribute('aria-label', label);
    else this._input.removeAttribute('aria-label');
  }

  _syncFormValue() {
    this.setFormValue(this._input.value);
  }

  resetValue() {
    this._input.value = this.getAttribute('value') || '';
    this._syncFormValue();
  }

  get value() { return this._input ? this._input.value : (this._pendingValue ?? this.getAttribute('value') ?? ''); }
  set value(v) {
    const value = v == null ? '' : String(v);
    // Frameworks set properties right after creating the element. Before
    // render() the value waits for it — it used to throw.
    if (!this._input) { this._pendingValue = value; return; }
    this._input.value = value;
    this._syncFormValue();
  }
}

customElements.define('glk-search', GlkSearch);

export { GlkSearch };

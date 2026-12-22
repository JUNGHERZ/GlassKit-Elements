import { GlkElement } from './base.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';

// Items of <glk-menu> that belong together (since 1.32.0): role="group",
// named by `label`, which also shows above them — GlassKit's
// .glass-menu__group-label. Radio items check one of their own group.
//
// In a menu with columns (since 1.42.0) the group lays its items out in
// them, its label across: a grid of --gl-menu-cols columns, which
// GlassKit's .glass-menu--columns derives from --gl-menu-columns on the
// menu's panel — one where it sets none.

const sheet = new CSSStyleSheet();
sheet.replaceSync(`
  :host { display: grid; grid-template-columns: repeat(var(--gl-menu-cols, 1), minmax(0, 1fr)); column-gap: 4px; }
  :host([hidden]) { display: none; }
`);

class GlkMenuGroup extends GlkElement {
  static get observedAttributes() { return ['label']; }

  static get hostStyles() { return sheet; }

  constructor() {
    super();
    this._internals = this.attachInternals();
    this._internals.role = 'group';
  }

  render() {
    this._labelEl = this.createElement('div', ['glass-menu__group-label'], { 'aria-hidden': 'true' });
    this._wrapper.append(this._labelEl, document.createElement('slot'));
    this._apply();
  }

  onAttributeChanged() { if (this._labelEl) this._apply(); }

  _apply() {
    const label = this.getAttribute('label') || '';
    this._labelEl.textContent = label;
    this._labelEl.hidden = !label;
    this._internals.ariaLabel = label || null;
  }

  get label() { return this.getAttribute('label') || ''; }
  set label(v) {
    if (v) this.setAttribute('label', v);
    else this.removeAttribute('label');
  }
}

customElements.define('glk-menu-group', GlkMenuGroup);

export { GlkMenuGroup };

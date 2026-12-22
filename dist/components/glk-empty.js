import { GlkElement } from './base.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';

// Empty state for lists and result pages. Came back from EhrenPfoten in 1.15.0.
//
// Attributes: title, text — an empty one hides its element instead of
//             leaving an empty paragraph
// Slots:      default (icon, with a plain circle while none is given), action
// Parts:      empty, icon, title, text, action

const FALLBACK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12h8"/></svg>';

class GlkEmpty extends GlkElement {
  static get observedAttributes() { return ['title', 'text']; }

  render() {
    const root = this.createElement('div', ['glass-empty'], { part: 'empty' });
    const icon = this.createElement('span', ['glass-empty__icon'], { part: 'icon' });
    // The plain circle stands beside the slot, not in it as its fallback
    // (since 1.44.1): the line break before an action is slotted here too,
    // and a slot that holds any node shows no fallback, so the plate stayed
    // empty (#104). It shows while no element and no text but white space
    // is slotted — hidden by its style, as the hidden attribute does not
    // hide an svg.
    icon.innerHTML = FALLBACK_ICON;
    this._fallback = icon.firstElementChild;
    this._iconSlot = document.createElement('slot');
    icon.prepend(this._iconSlot);
    this._titleEl = this.createElement('p', ['glass-empty__title'], { part: 'title' });
    this._textEl = this.createElement('p', ['glass-empty__text'], { part: 'text' });
    // Without an action its row goes (since 1.44.1), as in GlassKit's own
    // markup; before, 16px of room for one stayed below the text.
    this._action = this.createElement('div', ['glass-empty__action'], { part: 'action' });
    this._actionSlot = this.createElement('slot', [], { name: 'action' });
    this._action.appendChild(this._actionSlot);
    root.append(icon, this._titleEl, this._textEl, this._action);
    this._wrapper.appendChild(root);
    this.takeTitle();
    this._update();
  }

  setupEvents() {
    this._onSlotChange = () => this._applySlots();
    this._iconSlot.addEventListener('slotchange', this._onSlotChange);
    this._actionSlot.addEventListener('slotchange', this._onSlotChange);
    this._applySlots();
  }

  teardownEvents() {
    this._iconSlot?.removeEventListener('slotchange', this._onSlotChange);
    this._actionSlot?.removeEventListener('slotchange', this._onSlotChange);
  }

  _applySlots() {
    const icon = this._iconSlot.assignedNodes().some(n =>
      n.nodeType === Node.ELEMENT_NODE || (n.nodeType === Node.TEXT_NODE && n.textContent.trim()));
    this._fallback.style.display = icon ? 'none' : '';
    this._action.hidden = this._actionSlot.assignedElements({ flatten: true }).length === 0;
  }

  _update() {
    const title = this._title || '';
    const text = this.getAttribute('text') || '';
    this._titleEl.textContent = title;
    this._titleEl.hidden = !title;
    this._textEl.textContent = text;
    this._textEl.hidden = !text;
  }

  onAttributeChanged(name, _old, value) {
    if (name === 'title' && !this.takeTitle(value)) return;
    if (this._titleEl) this._update();
  }

  _applyTitle() {
    if (this._titleEl) this._update();
  }

  // `title` is the heading, never a tooltip — see GlkElement.takeTitle().
  get title() { return this._title ?? ''; }
  set title(v) {
    this._title = v == null ? '' : String(v);
    this._applyTitle();
  }

  get text() { return this.getAttribute('text') || ''; }
  set text(v) {
    if (v) this.setAttribute('text', v);
    else this.removeAttribute('text');
  }
}

customElements.define('glk-empty', GlkEmpty);

export { GlkEmpty };

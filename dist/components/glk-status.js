import { GlkElement } from './base.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';

// A status line. Since 1.35.0 the message may be the element's content,
// with markup — "Included in your package <b>Premium</b>" —; `message` stays
// the short form for plain text and shows while the content is empty
// (whitespace does not count). GlassKit's --gl-status-color sets the
// message's colour. Parts since 1.35.0: status, message.
//
// Since 1.43.0, for the short hints inside other parts:
// - tone: info, success, warning or error — GlassKit's .glass-status--info
//   and its siblings: the icon in the tone, the tone's tint over the state
//   scrim, its text colour. Without an icon of its own (slot="icon") a
//   tone brings one: an i, a tick, a triangle, a cross.
// - size="sm": a one-line hint inside a card, a list row or under a field,
//   GlassKit's .glass-status--sm: no glass of its own, 13px text, a 16px
//   icon.
// - slot="action": one small button at the end, GlassKit's
//   .glass-status__action — on the text's line while there is room, below
//   it at the end when the line is too narrow. Part: action.

const TONES = ['info', 'success', 'warning', 'error'];
const SIZES = ['sm'];
// Stroke and caps come from GlassKit's .glass-status svg, the colour from
// the tone.
const ICONS = {
  info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="11"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
  success: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  warning: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  error: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>'
};

const sheet = new CSSStyleSheet();
sheet.replaceSync(`
  /* The icon's box takes no room while it is empty. */
  .glass-status__icon { display: contents; }
`);

class GlkStatus extends GlkElement {
  static get observedAttributes() {
    return ['message', 'tone', 'size'];
  }

  static get hostStyles() { return sheet; }

  render() {
    this._container = this.createElement('div', ['glass-status'], { part: 'status' });

    // Icon via slot; a tone's own icon is its fallback content (since 1.43.0).
    this._iconSlot = this.createElement('span', ['glass-status__icon']);
    this._iconFallback = this.createElement('slot', [], { name: 'icon' });
    this._iconSlot.appendChild(this._iconFallback);

    // Message: the attribute's text, or what is slotted in its place
    this._messageEl = this.createElement('p', [], { part: 'message' });
    this._messageText = document.createTextNode(this.getAttribute('message') || '');
    this._messageSlot = document.createElement('slot');
    this._messageEl.append(this._messageText, this._messageSlot);

    // One action at the end (since 1.43.0), shown while something is in it.
    this._action = this.createElement('span', ['glass-status__action'], { part: 'action', hidden: '' });
    this._actionSlot = this.createElement('slot', [], { name: 'action' });
    this._action.appendChild(this._actionSlot);

    this._container.append(this._iconSlot, this._messageEl, this._action);
    this._wrapper.appendChild(this._container);
    this._applyLook();
  }

  setupEvents() {
    this._onSlotChange = () => this._applyMessage();
    this._onActionChange = () => { this._action.hidden = this._actionSlot.assignedElements().length === 0; };
    this._messageSlot.addEventListener('slotchange', this._onSlotChange);
    this._actionSlot.addEventListener('slotchange', this._onActionChange);
    this._applyMessage();
    this._onActionChange();
  }

  teardownEvents() {
    this._messageSlot?.removeEventListener('slotchange', this._onSlotChange);
    this._actionSlot?.removeEventListener('slotchange', this._onActionChange);
  }

  /** The content wins over `message` as soon as it holds more than whitespace. */
  _applyMessage() {
    const content = this._messageSlot.assignedNodes().some(n => n.nodeType === Node.ELEMENT_NODE || n.textContent.trim());
    this._messageText.data = content ? '' : (this.getAttribute('message') || '');
  }

  /** tone and size: GlassKit's classes, and the tone's icon while none is slotted. */
  _applyLook() {
    const tone = this.tone, size = this.size;
    this._container.className = ['glass-status', ...(tone ? [`glass-status--${tone}`] : []), ...(size ? [`glass-status--${size}`] : [])].join(' ');
    this._iconFallback.innerHTML = tone ? ICONS[tone] : '';
  }

  onAttributeChanged(name) {
    if (!this._messageEl) return;
    if (name === 'message') this._applyMessage();
    else this._applyLook();
  }

  get message() { return this.getAttribute('message'); }
  set message(v) { this.setAttribute('message', v); }

  /** info, success, warning or error; null without one (since 1.43.0). */
  get tone() {
    const v = this.getAttribute('tone');
    return TONES.includes(v) ? v : null;
  }
  set tone(v) {
    if (TONES.includes(v)) this.setAttribute('tone', v);
    else this.removeAttribute('tone');
  }

  /** "sm", or null (since 1.43.0). */
  get size() {
    const v = this.getAttribute('size');
    return SIZES.includes(v) ? v : null;
  }
  set size(v) {
    if (SIZES.includes(v)) this.setAttribute('size', v);
    else this.removeAttribute('size');
  }
}

customElements.define('glk-status', GlkStatus);

export { GlkStatus };

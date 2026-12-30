import './glk-menu.js';
import './glk-menu-item.js';
import './base.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';
import './shared/overlay-Dck7iRK4.js';

// What a swiped row uncovers at one of its edges (since 1.51.0, #134): a
// child of <glk-swipe> or <glk-list-item> in slot="start" or slot="end", the
// edge it lies at. A swipe away from that edge brings it to light, mirrored
// right to left. The icon is its content, the word its label.
//
//   <glk-swipe-action slot="end" value="delete" label="Delete" tone="error">
//     <svg>…</svg>
//   </glk-swipe-action>
//
// tone is primary, success, warning, error or info. With stays the row
// springs back: marking as read, or a question that is asked first. All of
// them may change with every render of the page, and count from the next
// swipe on.
//
// A list of a thousand rows has two thousand of these, and most of them are
// never seen: a plain element without a shadow root, which it gets when it
// shows for the first time. The menu of actions="menu" is imported here, so
// that a list without swipes does not carry it along.
//
// Attributes: slot (start | end), value, label, tone, stays, disabled
// Slot:       default (the icon)

const TONES = ['primary', 'success', 'warning', 'error', 'info'];

const sheet = new CSSStyleSheet();
sheet.replaceSync(`
  :host { display: block; line-height: 0; }
  :host([hidden]) { display: none; }
  ::slotted(svg) {
    display: block; width: var(--gl-swipe-icon-size, 22px); height: var(--gl-swipe-icon-size, 22px);
    fill: none; stroke: currentColor;
    stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
  }
  ::slotted(svg.glass-icon--fill), ::slotted(svg[fill]:not([fill="none"])) { fill: currentColor; stroke: none; }
`);

class GlkSwipeAction extends HTMLElement {
  static get observedAttributes() { return ['slot', 'disabled', 'hidden']; }

  connectedCallback() {
    this._row = this.parentElement;
    this._row?._applySwipe?.();
  }

  disconnectedCallback() {
    this._row?._applySwipe?.();
    this._row = null;
  }

  attributeChangedCallback() { this._row?._applySwipe?.(); }

  /** Called by its row before the action shows, in the field or in the menu. */
  _show() {
    if (this.shadowRoot) return;
    const root = this.attachShadow({ mode: 'open' });
    root.adoptedStyleSheets = [sheet];
    root.append(document.createElement('slot'));
  }

  get label() { return this.getAttribute('label') || ''; }
  set label(v) { this.setAttribute('label', v ?? ''); }

  get value() { return this.getAttribute('value') ?? this.label; }
  set value(v) { this.setAttribute('value', v); }

  get tone() { return TONES.includes(this.getAttribute('tone')) ? this.getAttribute('tone') : 'primary'; }
  set tone(v) {
    if (TONES.includes(v)) this.setAttribute('tone', v);
    else this.removeAttribute('tone');
  }

  /** The row springs back instead of leaving. */
  get stays() { return this.hasAttribute('stays'); }
  set stays(v) { this.toggleAttribute('stays', Boolean(v)); }

  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(v) { this.toggleAttribute('disabled', Boolean(v)); }
}

customElements.define('glk-swipe-action', GlkSwipeAction);

export { GlkSwipeAction };

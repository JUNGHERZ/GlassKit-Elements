import { GlkElement } from './base.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';

// <glk-card fill> stretches the visible card to the height of its grid or flex
// cell. The host becomes a flex row for this: it is stretched by the outer
// layout but keeps height:auto, so a percentage height on the inner card has
// nothing definite to resolve against. A flex row stretches its single child
// instead, which needs no percentage at all. Until 1.46.1 the host was a grid,
// and Safari kept the card's height of the width before after a resize or a
// rotation, the last button cut off (#116). The card also becomes a flex
// column so a footer can be pushed down with margin-top:auto.
//
// Both boxes are items of a flex or grid box now, and an item's min-width:auto
// is its min-content width — content that cannot wrap (a nowrap list subtitle)
// would widen the card past its cell instead of being truncated. min-width:0
// lets the card and the host yield to the cell; min-height:0 does the same for
// a cell of fixed height, so a scrollable child inside the card can shrink and
// scroll.
//
// A card on glass (since 1.42.0) — in another <glk-card>, a <glk-modal> or a
// <glk-sheet>, or in an element with GlassKit's .glass-card, .glass-modal or
// .glass-sheet, in any shadow root on the way up — is GlassKit's
// .glass-card--nested: the controls on it take the deeper --gl-nested-*
// values, as each glass surface adds white over what lies below it. The
// card looks on every connect; nested marks one whose pane is glass of
// another kind.
//
// Attributes: glow, fill, nested (since 1.42.0)
// Part:       card
const GLASS = '.glass-card, .glass-modal, .glass-sheet, glk-card, glk-modal, glk-sheet';

/** Whether a glass surface lies around the element, through slots and shadow roots. */
function onGlass(el) {
  let node = el;
  for (;;) {
    const next = node.assignedSlot || node.parentNode;
    if (!next) return false;
    node = next instanceof ShadowRoot ? next.host : next;
    if (node.nodeType === Node.ELEMENT_NODE && node.matches(GLASS)) return true;
  }
}

const fillSheet = new CSSStyleSheet();
fillSheet.replaceSync(`
  :host([fill]) { display: flex; min-width: 0; }
  :host([fill]) .glass-card { flex: 1 1 auto; display: flex; flex-direction: column; min-width: 0; min-height: 0; }
`);

class GlkCard extends GlkElement {
  static get observedAttributes() {
    return ['glow', 'fill', 'nested'];
  }

  static get hostStyles() { return fillSheet; }

  render() {
    this._card = this.createElement('div', this._computeClasses(), { part: 'card' });
    this._card.appendChild(document.createElement('slot'));
    this._wrapper.appendChild(this._card);
  }

  setupEvents() {
    this._onGlass = onGlass(this);
    this._card.className = this._computeClasses().join(' ');
  }

  onAttributeChanged(name) {
    if ((name === 'glow' || name === 'nested') && this._card) {
      this._card.className = this._computeClasses().join(' ');
    }
  }

  _computeClasses() {
    const classes = ['glass-card'];
    if (this.getBoolAttr('glow')) {
      classes.push('glass-card--glow');
    }
    if (this.getBoolAttr('nested') || this._onGlass) classes.push('glass-card--nested');
    return classes;
  }

  get glow() { return this.getBoolAttr('glow'); }
  set glow(v) { this.setBoolAttr('glow', v); }

  get fill() { return this.getBoolAttr('fill'); }
  set fill(v) { this.setBoolAttr('fill', v); }

  get nested() { return this.getBoolAttr('nested'); }
  set nested(v) { this.setBoolAttr('nested', v); }
}

customElements.define('glk-card', GlkCard);

export { GlkCard };

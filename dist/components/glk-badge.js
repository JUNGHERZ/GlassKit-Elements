import { GlkElement, CONTROL_NAME_ATTRS, applyControlName, applyControlDescription } from './base.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';

// warning since 1.18.0 (needs GlassKit 1.18.0). Any other value falls back to
// the neutral badge, as an unknown value of an enumerated attribute does.
//
// size="md" (since 1.33.0) makes a chip to choose with, 36px high in the
// small text of a form — GlassKit's .glass-badge--md; interactive, it takes
// taps on 44px. Part badge (since 1.33.0): the span, or the button.
//
// tone (since 1.42.0) tints the badge in a colour of the page's choosing,
// for the values of a choice that are no states — shifts, kinds, teams:
// GlassKit's .glass-badge--tone, coloured by --gl-badge-tone, which the
// page sets on the element or around it. A colour as the attribute's value,
// tone="#2f7cf6" or tone="teal", sets it on the badge itself. The text is a
// third of the tone in the theme's text colour, so any tone reads 4.5:1 in
// both themes. Over a variant, the tone wins.
//
// A chip's name and description from the host (since 1.44.5, #109): an
// interactive badge is a native <button> in the shadow root, and that is
// what assistive technology reads. aria-label and aria-labelledby name it
// instead of its text, aria-describedby and title describe it, as on
// <glk-button>. Before, they stayed on the host, which has no role, and
// the button was named by its text alone.
//
// action (since 1.44.5): an interactive badge is a filter chip, a toggle
// whose aria-pressed follows selected. A chip that does something instead,
// such as opening a record, takes action and is a plain button without
// aria-pressed; selected then only marks it.
const VARIANTS = ['primary', 'success', 'warning', 'error'];
const DESCRIBED = 'aria-describedby';

class GlkBadge extends GlkElement {
  static get displayInline() { return true; }
  static get observedAttributes() {
    return ['variant', 'interactive', 'selected', 'size', 'tone', 'action', 'title', ...CONTROL_NAME_ATTRS, DESCRIBED];
  }

  render() {
    // One slot for the lifetime of the element — it moves between hosts when
    // the badge turns into a chip and back, so the light-DOM children never
    // have to be re-assigned.
    this._slot = document.createElement('slot');
    this._mount();
  }

  // A chip is a real <button>, so the keyboard, the focus ring and the
  // aria-pressed announcement come for free; a plain badge stays a <span>.
  // Toggling `interactive` therefore swaps the element, not just a class.
  _mount() {
    const interactive = this.getBoolAttr('interactive');
    const el = this.createElement(interactive ? 'button' : 'span', this._computeClasses(), { part: 'badge' });
    if (interactive) {
      el.type = 'button';
      this._applyPressed(el);
      this._applyTitle(el);
      applyControlName(this, el);
      applyControlDescription(this, el);
    }
    el.appendChild(this._slot);
    this._applyTone(el);

    if (this._badge) {
      this._badge.removeEventListener('click', this._onClick);
      this._badge.replaceWith(el);
    } else {
      this._wrapper.appendChild(el);
    }
    this._badge = el;
    // setupEvents() has not run yet on the very first mount; it attaches then.
    if (this._onClick) el.addEventListener('click', this._onClick);
  }

  setupEvents() {
    // aria-labelledby and aria-describedby may name elements parsed after this one.
    requestAnimationFrame(() => {
      if (this._badge?.localName !== 'button') return;
      applyControlName(this, this._badge);
      applyControlDescription(this, this._badge);
    });
    // Forward clicks as glk-click — only for chips, like glk-list-item.
    this._onClick = () => {
      if (this.getBoolAttr('interactive')) {
        this.emit('glk-click');
      }
    };
    this._badge.addEventListener('click', this._onClick);
  }

  teardownEvents() {
    this._badge?.removeEventListener('click', this._onClick);
    // Forget the handler, or a swap while disconnected would re-attach it and
    // the next connect would add a second one — two glk-click per click.
    this._onClick = null;
  }

  onAttributeChanged(name) {
    if (!this._badge) return;
    switch (name) {
      case 'interactive':
        this._mount();
        break;
      case 'variant':
      case 'selected':
      case 'size':
      case 'tone':
        this._badge.className = this._computeClasses().join(' ');
        this._applyTone(this._badge);
        this._applyPressed(this._badge);
        break;
      case 'action':
        this._applyPressed(this._badge);
        break;
      case 'title':
        this._applyTitle(this._badge);
        break;
      case 'aria-label':
      case 'aria-labelledby':
        if (this._badge.localName === 'button') applyControlName(this, this._badge);
        break;
      case DESCRIBED:
        if (this._badge.localName === 'button') applyControlDescription(this, this._badge);
        break;
    }
  }

  /** A chip announces itself as a toggle, pressed or not; with action it is a plain button. */
  _applyPressed(el) {
    if (el.localName !== 'button') return;
    if (this.getBoolAttr('action')) el.removeAttribute('aria-pressed');
    else el.setAttribute('aria-pressed', String(this.getBoolAttr('selected')));
  }

  /** The host's title describes the chip's button too; the host keeps it for a plain badge. */
  _applyTitle(el) {
    if (el.localName !== 'button') return;
    const title = this.getAttribute('title');
    if (title === null) el.removeAttribute('title');
    else el.setAttribute('title', title);
  }

  /** A colour in tone="…" becomes --gl-badge-tone on the badge; without one it comes from around. */
  _applyTone(el) {
    const tone = (this.getAttribute('tone') || '').trim();
    if (tone && CSS.supports('color', tone)) el.style.setProperty('--gl-badge-tone', tone);
    else el.style.removeProperty('--gl-badge-tone');
  }

  get tone() { return this.getAttribute('tone'); }
  set tone(v) {
    if (v === null || v === false || v === undefined) this.removeAttribute('tone');
    else this.setAttribute('tone', v === true ? '' : String(v));
  }

  _computeClasses() {
    const classes = ['glass-badge'];
    const variant = this.getAttribute('variant');
    if (variant && VARIANTS.includes(variant)) {
      classes.push(`glass-badge--${variant}`);
    }
    if (this.getAttribute('size') === 'md') classes.push('glass-badge--md');
    if (this.hasAttribute('tone')) classes.push('glass-badge--tone');
    if (this.getBoolAttr('interactive')) classes.push('glass-badge--interactive');
    if (this.getBoolAttr('selected')) classes.push('glass-badge--selected');
    return classes;
  }

  /**
   * A chip takes the focus on its button (since 1.33.2). Not delegated: a
   * plain badge has nothing to focus, and a click on it must still reach a
   * row or card around it that takes the focus.
   */
  focus(options) {
    if (this._badge?.localName === 'button') this._badge.focus(options);
    else super.focus(options);
  }

  get variant() { return this.getAttribute('variant'); }
  set variant(v) { this.setAttribute('variant', v); }

  get interactive() { return this.getBoolAttr('interactive'); }
  set interactive(v) { this.setBoolAttr('interactive', v); }

  get selected() { return this.getBoolAttr('selected'); }
  set selected(v) { this.setBoolAttr('selected', v); }

  /** An interactive badge that acts instead of being chosen: a plain button (since 1.44.5). */
  get action() { return this.getBoolAttr('action'); }
  set action(v) { this.setBoolAttr('action', v); }

  /** "sm" (the default) or "md", a chip to choose with. */
  get size() { return this.getAttribute('size') === 'md' ? 'md' : 'sm'; }
  set size(v) {
    if (v === 'md') this.setAttribute('size', 'md');
    else this.removeAttribute('size');
  }
}

customElements.define('glk-badge', GlkBadge);

export { GlkBadge };

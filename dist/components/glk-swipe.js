import { GlkElement } from './base.js';
import { b as attachSwipe, a as actionOf, m as menuOf } from './shared/swipe-BsdDiD-i.js';
import './glk-swipe-action.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';
import './haptics.js';
import './shared/overlay-Dck7iRK4.js';
import './glk-menu.js';
import './glk-menu-item.js';

// A row that uncovers an action when it is swiped (since 1.51.0, #134), as
// in mail and task lists — GlassKit's .glass-swipe. It wraps any row, and
// its one or two <glk-swipe-action> children say what the swipes do:
//
//   <glk-swipe>
//     <glk-swipe-action slot="start" value="archive" label="Archive" tone="success"><svg>…</svg></glk-swipe-action>
//     <glk-swipe-action slot="end" value="delete" label="Delete" tone="error"><svg>…</svg></glk-swipe-action>
//     <a class="row" href="…">…</a>
//   </glk-swipe>
//
// In a <glk-list> the items take the actions themselves, without this
// element around them. How the gesture works, and why, is told in swipe.js.
//
// Touch and pen only, unless mouse says otherwise: at a desk the mouse drags
// rows elsewhere and marks their text. disabled lets nothing be swiped.
// actions="menu" puts the same actions in a menu as well, on a right click,
// on the context menu key and under a finger that rests on the row. A
// gesture must not be the only way to anything. menu="<id>" opens a
// <glk-menu> of the page's own there instead (since 1.52.0), with actions or
// without; menu.source is this element. While it is open under a finger the
// element carries data-lifted, for a page that lets the other rows step back.
//
// The row slides out of the element's box, as far as the page lets it be
// seen, to the edge of the screen or of the pane it lies in, and gives
// nothing around it a scroll range.
//
// Attributes: disabled, mouse, actions (menu), menu (since 1.52.0)
// Slots:      default (the row), start, end (one <glk-swipe-action> each)
// Events:     glk-swipe { side, value }, cancelable, on letting go;
//             glk-swiped { side, value }, once the row is out and its place
//             has closed, or with stays at once
// Method:     swipe(side) does the same without a finger
// Parts:      row, swipe-action, swipe-icon, swipe-label

class GlkSwipe extends GlkElement {
  static get observedAttributes() { return ['disabled']; }

  render() {
    this._place = document.createElement('div');
    this._row = this.createElement('div', ['glass-swipe__row'], { part: 'row' });
    this._row.append(document.createElement('slot'));
    this._place.append(this._row);
    this._wrapper.append(this._place);
  }

  setupEvents() {
    this._swipe = attachSwipe(this, {
      place: this._place,
      row: this._row,
      mouse: () => this.mouse,
      menu: () => !this.disabled && (menuOf(this, this.menu) ?? this.actions === 'menu'),
    });
    this._applySwipe();
  }

  teardownEvents() {
    this._swipe?.destroy();
    this._swipe = null;
  }

  onAttributeChanged() { this._applySwipe(); }

  /** Called by its actions as they come, go and change: without any the row is a plain box. */
  _applySwipe() {
    this._place?.classList.toggle('glass-swipe', !this.disabled && Boolean(actionOf(this, 'start') || actionOf(this, 'end')));
  }

  /**
   * Does what a swipe does, without a finger: for a button of the page's
   * own that archives the row as well. The same events, the same way out.
   * Returns false without an action on that side, or where the page
   * cancelled it.
   */
  swipe(side) { return this._swipe?.swipe(side) ?? false; }

  get disabled() { return this.getBoolAttr('disabled'); }
  set disabled(v) { this.setBoolAttr('disabled', v); }

  /** The id of the <glk-menu> the row opens (since 1.52.0). */
  get menu() { return this.getAttribute('menu') || ''; }
  set menu(v) { if (v) this.setAttribute('menu', v); else this.removeAttribute('menu'); }

  get mouse() { return this.getBoolAttr('mouse'); }
  set mouse(v) { this.setBoolAttr('mouse', v); }

  /** "menu": the actions lie in a menu as well; null otherwise. */
  get actions() { return this.getAttribute('actions') === 'menu' ? 'menu' : null; }
  set actions(v) { if (v === 'menu') this.setAttribute('actions', 'menu'); else this.removeAttribute('actions'); }
}

customElements.define('glk-swipe', GlkSwipe);

export { GlkSwipe };

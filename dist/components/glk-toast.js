import { GlkElement } from './base.js';
import { h as hasLeft } from './shared/overlay-Dck7iRK4.js';
import { t as topDialog, i as insideOf, f as followDialogs } from './shared/top-dialog-D-LcvBZN.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';

// A short message at the top of the screen that hides itself — and, since
// 1.19.0, one that offers something: "A new version · Reload".
//
// Attributes: message, variant (success | error | warning), duration (ms;
//             0 keeps it up), visible, action-label, action-value (reported
//             in glk-action; the label when missing), dismissible (an ×
//             without an action), close-label (name of the ×, "Close" by
//             default), placement="bottom" (since 1.52.0: it comes up from the
//             bottom, --gl-toast-bottom away from it, where a page has its
//             tools at the top)
// Slot:       icon — replaces the built-in icon; leave its stroke unset and
//             it takes the variant colour
// Methods:    show(message, variant, duration)
//             show(message, { variant, duration, action: { label, value }, dismissible })
//             dismiss()
// Events:     glk-dismiss — hidden after its duration
//             glk-action { action, label } — the action was used; the toast
//             closes unless a listener calls preventDefault() or shows the
//             next message from the handler
//             glk-close — closed with the × or Escape
//             glk-closed — it has faded out, however it was closed (since
//             1.52.0): a page may take the element away now
//
// A toast with an action brings an × and stays until one of them is used,
// unless a duration is set; while the pointer or the focus is on a toast
// with buttons, it does not time out. It is a polite live region, so the
// message is announced; hidden, its buttons are inert. Closing it from the
// keyboard hands the focus back to where it came from.
//
// In the top layer (since 1.39.0): a <glk-sheet> or <glk-modal> lies there
// as a native dialog, and the toast, fixed in the page, stood under it and
// its blurred overlay — the "That name is taken" of a sheet's form could
// not be read. The toast is a popover="manual" now, open while it is in the
// document — hidden it stays invisible and lets the pointer through, and as
// a live region it keeps being read — and every show() puts it in again,
// last and so above a dialog opened since. A browser without the popover API
// keeps it in the page, as before.
//
// In the dialog (since 1.50.0, #130): whatever lies outside an open modal
// dialog is inert, in the top layer too. Its action was dead beside a sheet,
// no screen reader heard it, and a click on it went through to the overlay
// and closed the sheet. So its panel moves into the modal dialog on top — a
// <glk-sheet>, a <glk-modal> or a <dialog> of the page's own — while one is
// open, and back when it closes. The element itself stays where the page put
// it, its events and methods with it: a framework finds its node in place.
// In the dialog the panel stands in an outlet with a shadow root and the
// styles of this one; what a page set on the element for it, and an icon in
// its slot, go along as copies. An icon that needs the page's own styles or
// ids, a font's or a sprite's, cannot: the built-in one shows there. A toast
// that lies in the dialog already stays at home.

const VARIANTS = ['success', 'error', 'warning'];
const DEFAULT_DURATION = 3000;

// Stroke, fill and caps come from .glass-toast__icon, so the variant colours
// the icon — an own stroke attribute here would win over the inherited one.
const ICONS = {
  success: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  error: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
  warning: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
};
// What a page may set on the element, or on an ancestor of it, for the toast.
const TOKENS = ['--gl-toast-top', '--gl-toast-bottom', '--gl-toast-bg', '--gl-toast-ground', '--gl-float-ground'];
// What its text inherits from the page, so that a dialog with centred or
// small text of its own does not change it.
const TEXT = ['color', 'font-family', 'font-size', 'font-style', 'font-weight', 'line-height', 'letter-spacing', 'word-spacing', 'text-align', 'text-indent', 'text-transform', 'white-space'];

/** Whether an icon draws the same outside of the page's reach. */
const isPortable = (icon) => (icon.matches('svg, img, picture') || icon.localName.includes('-'))
  && ![...icon.querySelectorAll('use')].some(use => (use.getAttribute('href') ?? use.getAttribute('xlink:href') ?? '').startsWith('#'));

const CLOSE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

class GlkToast extends GlkElement {
  static get observedAttributes() {
    return ['message', 'variant', 'placement', 'duration', 'visible', 'action-label', 'action-value', 'dismissible', 'close-label'];
  }

  render() {
    // Whether the pointer and the focus are on it, each for itself.
    this._on = { pointer: false, focus: false };
    this._toast = this.createElement('div', this._computeClasses(), { role: 'status', 'aria-live': 'polite' });

    this._iconEl = this.createElement('span', ['glass-toast__icon']);
    this._iconSlot = this.createElement('slot', [], { name: 'icon' });
    this._iconEl.appendChild(this._iconSlot);
    this._textEl = this.createElement('span', ['glass-toast__text']);
    this._textEl.textContent = this.getAttribute('message') || '';
    this._actionBtn = this.createElement('button', ['glass-toast__action'], { type: 'button' });
    this._closeBtn = this.createElement('button', ['glass-toast__close'], { type: 'button' });
    this._closeBtn.innerHTML = CLOSE_ICON;

    this._updateIcon();
    this._toast.append(this._iconEl, this._textEl);
    this._wrapper.appendChild(this._toast);
    this._syncControls();

    if (this.getBoolAttr('visible')) this._show();
  }

  /**
   * Puts the panel where it can be used: into the modal dialog on top, home
   * without one, or where the element lies in it (since 1.50.0). Returns
   * whether it moved.
   */
  _place(closing) {
    const dialog = this.isConnected ? topDialog(closing) : null;
    const root = dialog && !insideOf(this, dialog) ? this._openOutlet(dialog) : this._shadow;
    if (this._wrapper.parentNode === root) return false;
    root.appendChild(this._wrapper);
    if (root === this._shadow) {
      this._outlet.remove();
      this._iconObserver.disconnect();
    }
    // The pointer and the focus are lost on the way, and no event says so.
    this._on.pointer = false;
    this._on.focus = false;
    return true;
  }

  /** The outlet in a dialog, with what the element hands on. Without a box of its own it takes no room there. */
  _openOutlet(dialog) {
    if (!this._outlet) {
      this._outlet = document.createElement('div');
      this._outlet.style.all = 'initial';
      this._outlet.style.display = 'contents';
      this._outlet.attachShadow({ mode: 'open' }).adoptedStyleSheets = this._shadow.adoptedStyleSheets;
      this._iconObserver = new MutationObserver(() => this._copyIcon());
    }
    if (this._outlet.parentNode !== dialog) {
      dialog.appendChild(this._outlet);
      this._iconObserver.observe(this, { childList: true, subtree: true, characterData: true });
    }
    const own = getComputedStyle(this);
    this._outlet.dir = own.direction;
    for (const name of [...TOKENS, ...TEXT]) {
      const value = own.getPropertyValue(name);
      if (value) this._outlet.style.setProperty(name, value);
      else this._outlet.style.removeProperty(name);
    }
    this._copyIcon();
    return this._outlet.shadowRoot;
  }

  _copyIcon() {
    const icons = [...this.children].filter(child => child.slot === 'icon');
    this._outlet.replaceChildren(...(icons.every(isPortable) ? icons.map(icon => icon.cloneNode(true)) : []));
  }

  /** Another dialog is on top, or none: the panel goes along, a shown one above it. */
  _follow(closing) {
    const moved = this._place(closing);
    if (!moved && !this.getBoolAttr('visible')) return;
    this._raise(closing);
    this._arm();
  }

  /** Into the top layer, last and so on top; open already, in again. */
  _raise(closing) {
    this._place(closing);
    if (typeof this._toast.showPopover !== 'function' || !this.isConnected) return;
    this._toast.popover = 'manual';
    if (this._toast.matches(':popover-open')) this._toast.hidePopover();
    this._toast.showPopover();
  }

  setupEvents() {
    this._raise();
    this._onClick = (event) => {
      const path = event.composedPath();
      if (path.includes(this._closeBtn)) this._close();
      else if (path.includes(this._actionBtn)) this._takeAction();
    };
    // Handled, so that a dialog around it does not close on the same key.
    this._onKeydown = (event) => {
      if (event.key !== 'Escape' || !this._hasButtons()) return;
      event.stopPropagation();
      event.preventDefault();
      this._close();
    };
    // While the pointer or the focus is on a toast with buttons, it waits. The
    // events say so, not :hover: that is still true in Safari when the pointer
    // leaves a toast that has just been hidden, and turns false without a word.
    // The toast waited for good then, and no later message went away (#132).
    this._onPointer = (event) => this._hold('pointer', event.type === 'pointerenter');
    this._onFocus = (event) => {
      if (this._toast.contains(event.relatedTarget)) return;   // from one of its buttons to the other
      if (event.type === 'focusin') this._returnFocus = event.relatedTarget;
      this._hold('focus', event.type === 'focusin');
    };
    this._toast.addEventListener('click', this._onClick);
    this._toast.addEventListener('keydown', this._onKeydown);
    this._toast.addEventListener('pointerenter', this._onPointer);
    this._toast.addEventListener('focusin', this._onFocus);
    this._toast.addEventListener('pointerleave', this._onPointer);
    this._toast.addEventListener('focusout', this._onFocus);
    this._unfollow = followDialogs((closing) => this._follow(closing));
  }

  teardownEvents() {
    clearTimeout(this._timer);
    this._unfollow?.();
    if (!this._toast) return;
    this._place();   // out of the document: home, and out of a dialog that stays
    this._toast.removeEventListener('click', this._onClick);
    this._toast.removeEventListener('keydown', this._onKeydown);
    this._toast.removeEventListener('pointerenter', this._onPointer);
    this._toast.removeEventListener('focusin', this._onFocus);
    this._toast.removeEventListener('pointerleave', this._onPointer);
    this._toast.removeEventListener('focusout', this._onFocus);
  }

  onAttributeChanged(name) {
    if (!this._toast) return;
    switch (name) {
      case 'message':
        this._textEl.textContent = this.getAttribute('message') || '';
        break;
      case 'variant':
        this._toast.className = this._computeClasses().join(' ');
        this._updateIcon();
        break;
      case 'placement':
        this._toast.className = this._computeClasses().join(' ');
        break;
      case 'visible':
        if (this.getBoolAttr('visible')) this._show();
        else this._hide();
        break;
      case 'action-label':
      case 'action-value':
      case 'dismissible':
      case 'close-label':
        this._syncControls();
        break;
    }
  }

  _wordsChanged() { this._syncControls(); }

  _computeClasses() {
    const classes = ['glass-toast'];
    const variant = this.getAttribute('variant');
    if (variant && VARIANTS.includes(variant)) classes.push(`glass-toast--${variant}`);
    if (this.getAttribute('placement') === 'bottom') classes.push('glass-toast--bottom');
    if (this.getBoolAttr('visible')) classes.push('is-visible');
    return classes;
  }

  _updateIcon() {
    // Fallback content of the icon slot: shown while nothing is slotted.
    this._iconSlot.innerHTML = ICONS[this.getAttribute('variant')] || ICONS.success;
  }

  _hasButtons() { return this._actionBtn.isConnected || this._closeBtn.isConnected; }

  // The action and the × sit in the tree only when they are wanted: an
  // action brings its ×, `dismissible` brings the × alone.
  _syncControls() {
    const label = this.getAttribute('action-label');
    if (label) {
      this._actionBtn.textContent = label;
      if (!this._actionBtn.isConnected) this._textEl.after(this._actionBtn);
    } else {
      this._actionBtn.remove();
    }
    if (label || this.getBoolAttr('dismissible')) {
      if (!this._closeBtn.isConnected) this._toast.appendChild(this._closeBtn);
    } else {
      this._closeBtn.remove();
    }
    this._closeBtn.setAttribute('aria-label', this._word('close', 'close-label'));
    this._syncInert();
  }

  _syncInert() {
    const hidden = !this.getBoolAttr('visible');
    this._actionBtn.inert = hidden;
    this._closeBtn.inert = hidden;
  }

  // Effective duration: the attribute when set; otherwise none for a toast
  // with an action, the default for a plain one.
  _duration() {
    const attr = this.getAttribute('duration');
    if (attr !== null && attr.trim() !== '' && Number.isFinite(Number(attr))) return Number(attr);
    return this.getAttribute('action-label') ? 0 : DEFAULT_DURATION;
  }

  _hold(by, on) {
    this._on[by] = on;
    if (this._hasButtons()) this._arm();
  }

  /** A button that went with the focus on it takes the focus along, without an event: asked again. */
  _held() {
    return this._hasButtons() && (this._on.pointer || (this._on.focus && this._hasFocus()));
  }

  _hasFocus() { return this._toast.contains(this._toast.getRootNode().activeElement); }

  _arm() {
    clearTimeout(this._timer);
    const duration = this._duration();
    if (duration > 0 && !this._held() && this.getBoolAttr('visible')) {
      this._timer = setTimeout(() => {
        this.removeAttribute('visible');
        this.emit('glk-dismiss');
      }, duration);
    }
  }

  _show() {
    this._leaves = null;
    this._raise();
    this._toast.classList.add('is-visible');
    this._syncInert();
    this._arm();
  }

  _hide() {
    this._toast.classList.remove('is-visible');
    clearTimeout(this._timer);
    this._on.pointer = false;
    this._on.focus = false;
    // A hidden toast must not keep the focus: hand it back, else let it go.
    if (this._hasFocus()) {
      const back = this._returnFocus;
      if (back?.isConnected) back.focus({ preventScroll: true });
      if (this._hasFocus()) this._toast.getRootNode().activeElement.blur();
    }
    this._returnFocus = null;
    this._syncInert();
    this._gone();
  }

  /** glk-closed, once it has faded out, unless it shows again. */
  async _gone() {
    const turn = this._leaves = {};
    await hasLeft(this._toast);
    if (this._leaves === turn && this.isConnected) this.emit('glk-closed', null, { bubbles: false });
  }

  _close() {
    this.removeAttribute('visible');
    this.emit('glk-close', null, { bubbles: false });
  }

  _takeAction() {
    const label = this.getAttribute('action-label') || '';
    const action = this.getAttribute('action-value') ?? label;
    const shown = this._shown;
    // A listener that shows the next message ("Restored") keeps the toast up,
    // and so does one that calls preventDefault().
    if (this.emit('glk-action', { action, label }, { cancelable: true }) && this._shown === shown) {
      this.removeAttribute('visible');
    }
  }

  /**
   * show(message, variant, duration) — as before.
   * show(message, { variant, duration, action: { label, value }, dismissible })
   * — keys that are left out keep their attribute, except action: a message
   * without one shows no button, and one with an action but no duration stays.
   */
  show(message, variantOrOptions, duration) {
    this._shown = (this._shown ?? 0) + 1;
    if (message) this.setAttribute('message', message);
    if (variantOrOptions && typeof variantOrOptions === 'object') {
      const o = variantOrOptions;
      if ('variant' in o) this._setOrRemove('variant', o.variant);
      if (o.action) {
        this.setAttribute('action-label', String(o.action.label ?? o.action.value ?? ''));
        this._setOrRemove('action-value', o.action.value);
      } else {
        this.removeAttribute('action-label');
        this.removeAttribute('action-value');
      }
      if ('duration' in o) this._setOrRemove('duration', o.duration);
      else if (o.action) this.removeAttribute('duration');
      if ('dismissible' in o) this.setBoolAttr('dismissible', o.dismissible);
    } else {
      if (variantOrOptions) this.setAttribute('variant', variantOrOptions);
      if (duration) this.setAttribute('duration', String(duration));
    }
    // Already visible: the attribute does not change, so restart by hand.
    if (this.getBoolAttr('visible')) this._show();
    else this.setAttribute('visible', '');
  }

  _setOrRemove(name, value) {
    if (value == null || value === '') this.removeAttribute(name);
    else this.setAttribute(name, String(value));
  }

  dismiss() {
    this.removeAttribute('visible');
  }

  get dismissible() { return this.getBoolAttr('dismissible'); }
  set dismissible(v) { this.setBoolAttr('dismissible', v); }
}

customElements.define('glk-toast', GlkToast);

export { GlkToast };

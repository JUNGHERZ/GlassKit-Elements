import { GlkElement } from './base.js';
import { s as scrollLock } from './shared/scroll-lock-CPPPbHHK.js';
import { b as panelOpenWithin } from './shared/overlay-Dck7iRK4.js';
import { d as dialogClosed, a as dialogOpened } from './shared/top-dialog-D-LcvBZN.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';

// Bottom sheet — the mobile sibling of <glk-modal>. Came back from
// EhrenPfoten in 1.15.0.
//
// Attributes: open, inline (no overlay, always visible), title; since
//             1.35.0 label (the name without a visible title), dismissible
//             and close-label (a close button in the head; default
//             "Close"), placement (bottom | start | end) and modeless;
//             since 1.39.0 initial-focus ("panel": a modal sheet starts at
//             its panel, not at the first field it holds); since 1.42.0
//             contained (a modeless sheet in a pane: placed against the
//             nearest positioned element around it, not the window)
// Properties: open, inline, label, dismissible, closeLabel, placement,
//             modeless, initialFocus, contained · Methods: show(), close() —
//             close() returns a promise that settles with glk-closed
//             (since 1.32.0)
// Slots:      default (content), actions; since 1.35.0 eyebrow (a short
//             line above the title), leading and trailing (before and
//             after it, in the head); since 1.36.0 subtitle (below it)
// Events:     glk-open — whenever it opens: attribute, property or show()
//             (since 1.30.0); glk-close — only when the user closes it
//             (scrim click, Escape), like <glk-modal>; glk-closed — once
//             the sheet has slid out and its dialog closed, however it
//             closed, at once under prefers-reduced-motion (since 1.32.0):
//             a page that renders the sheet from state drops it there, and
//             the slide-out shows
// Parts:      overlay, sheet, title, body, actions; since 1.35.0 grip,
//             head, eyebrow, leading, trailing, close; since 1.36.0
//             subtitle, close-icon (the glyph; GlassKit's
//             --gl-sheet-close-size, -icon-size and -icon-stroke size them)
//
// Since 1.35.0 the events glk-open, glk-close and glk-closed stay at the
// element: they do not bubble, so a sheet's listener no longer takes the
// glk-close of a popover inside it for its own.
//
// placement="start" or "end" (since 1.35.0) puts the panel at that side of
// the window, full height, without a grip and with its actions side by
// side — a side panel on a desktop. modeless opens it with show() instead
// of showModal(): no scrim, the page stays usable and other dialogs open
// above it; Escape inside it closes it — a popover or menu open in it
// first (since 1.36.0) —, a click outside does not, and the focus moves
// into it on opening and back where it came from on closing.
//
// contained (since 1.42.0) keeps a modeless sheet inside a pane: GlassKit's
// .glass-sheet-overlay--contained puts the overlay against the nearest
// positioned element around the sheet — the pane, position: relative —
// and --gl-sheet-side-inset measures from that box, so the panes beside it
// and the page's header stay in view and usable. A modal sheet lies in the
// top layer, which no element holds: there it changes nothing. A side
// sheet's head and actions stay at the panel's two ends, and its body
// scrolls between them (since 1.42.0, in GlassKit).
//
// Since 1.30.0 the overlay is a native <dialog> opened with showModal(), as
// <glk-modal>'s. It lies in the top layer, above every fixed or transformed
// element of the page whatever its z-index — a fixed tab bar with a
// backdrop filter landed above the old fixed div now and then on iOS — the
// page behind it is inert and does not scroll, and Escape arrives as the
// dialog's cancel event. Inline, the panel sits in the flow and the dialog
// stays closed.
//
// Opening and closing are animated by the CSS block: .is-active is added one
// frame after showModal(), and on closing the dialog closes only after the
// panel's transitionend (safety net 400 ms). Under prefers-reduced-motion it
// switches at once.

const HIDE_FALLBACK_MS = 400;
const PLACEMENTS = ['start', 'end'];
const CLOSE = '<svg viewBox="0 0 24 24" aria-hidden="true" part="close-icon"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>';

/** The scroll positions of the boxes around an element, through shadow roots, and the page's. */
function scrollPlaces(el) {
  const places = [];
  for (let n = el.parentNode || el.host; n; n = n.parentNode || n.host) {
    if (n.nodeType === Node.ELEMENT_NODE && (n.scrollTop || n.scrollLeft || n.scrollHeight > n.clientHeight || n.scrollWidth > n.clientWidth)) {
      places.push([n, n.scrollTop, n.scrollLeft]);
    }
  }
  const page = document.scrollingElement;
  if (page) places.push([page, page.scrollTop, page.scrollLeft]);
  return places;
}

/** The element that has the focus, through shadow roots. */
function deepActive() {
  let a = document.activeElement;
  while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement;
  return a;
}

function reducedMotion() {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// A word that does not fit breaks, as GlassKit has it for the body. On the
// host (since 1.49.0), so that a page may have it otherwise, as it could until
// 1.46.1: glk-sheet { overflow-wrap: anywhere }.
const wrapSheet = new CSSStyleSheet();
wrapSheet.replaceSync(`
  :host { overflow-wrap: break-word; }
  .glass-sheet__body { overflow-wrap: inherit; }
`);

class GlkSheet extends GlkElement {
  static get hostStyles() { return wrapSheet; }

  static get observedAttributes() {
    return ['open', 'inline', 'title', 'label', 'dismissible', 'close-label', 'placement', 'modeless', 'initial-focus', 'contained'];
  }

  render() {
    this._overlay = this.createElement('dialog', ['glass-sheet-overlay'], { part: 'overlay' });
    this._panel = this.createElement('div', ['glass-sheet'], { part: 'sheet' });
    this._panel.appendChild(this.createElement('div', ['glass-sheet__grip'], { 'aria-hidden': 'true', part: 'grip' }));
    // The head (since 1.35.0): leading, eyebrow over the title, trailing, ×.
    // With only a title it lays the title out as before.
    this._head = this.createElement('div', ['glass-sheet__head'], { part: 'head' });
    this._places = {};
    const place = (name, tag = 'span') => {
      const el = this.createElement(tag, [`glass-sheet__${name}`], { part: name, hidden: '' });
      const slot = this.createElement('slot', [], { name });
      slot.addEventListener('slotchange', () => this._applyHead());
      el.appendChild(slot);
      this._places[name] = { el, slot };
      return el;
    };
    const heading = this.createElement('div', ['glass-sheet__heading']);
    this._titleEl = this.createElement('h2', ['glass-sheet__title'], { id: 'title', part: 'title' });
    // subtitle (since 1.36.0): below the title, where a badge leaves it its width.
    heading.append(place('eyebrow'), this._titleEl, place('subtitle'));
    this._closeBtn = this.createElement('button', ['glass-sheet__close'], { type: 'button', part: 'close', hidden: '' });
    this._closeBtn.innerHTML = CLOSE;
    this._head.append(place('leading'), heading, place('trailing'), this._closeBtn);
    const body = this.createElement('div', ['glass-sheet__body'], { part: 'body' });
    body.appendChild(document.createElement('slot'));
    const actions = this.createElement('div', ['glass-sheet__actions'], { part: 'actions' });
    actions.appendChild(this.createElement('slot', [], { name: 'actions' }));
    this._panel.append(this._head, body, actions);
    this._wrapper.appendChild(this._overlay);
    this._scrollLock = scrollLock();
    this.takeTitle();
    this._applyMode();
    this._applyPlacement();
    this._applyClose();
    // `open` is applied in setupEvents, which also runs when a moved element
    // comes back.
  }

  /**
   * The title names the dialog, or the inline panel; without one, `label`
   * does (since 1.35.0). Before, a sheet without a title had no name.
   */
  _applyTitle() {
    if (!this._titleEl) return;
    const title = this._title || '';
    this._titleEl.textContent = title;
    this._titleEl.hidden = !title;
    const named = this.inline ? this._panel : this._overlay;
    const other = this.inline ? this._overlay : this._panel;
    other.removeAttribute('aria-labelledby');
    other.removeAttribute('aria-label');
    if (title) named.setAttribute('aria-labelledby', 'title');
    else named.removeAttribute('aria-labelledby');
    const label = this.getAttribute('label');
    if (label) named.setAttribute('aria-label', label);
    else named.removeAttribute('aria-label');
    this._applyHead();
  }

  /** Each place of the head shows while it holds something; the head while any does. */
  _applyHead() {
    if (!this._head) return;
    let any = Boolean(this._title) || this.dismissible;
    for (const { el, slot } of Object.values(this._places)) {
      el.hidden = slot.assignedNodes().length === 0;
      if (!el.hidden) any = true;
    }
    this._head.hidden = !any;
  }

  _wordsChanged() { this._applyClose(); }

  /** dismissible: a close button at the end of the head, named by close-label. */
  _applyClose() {
    this._closeBtn.hidden = !this.dismissible;
    this._closeBtn.setAttribute('aria-label', this.closeLabel);
    this._applyHead();
  }

  /** placement and modeless: the overlay's side and whether it holds the page. */
  _applyPlacement() {
    for (const p of PLACEMENTS) this._overlay.classList.toggle(`glass-sheet-overlay--${p}`, this.placement === p);
    this._overlay.classList.toggle('glass-sheet-overlay--modeless', this.modeless);
    this._overlay.classList.toggle('glass-sheet-overlay--contained', this.modeless && this.contained);
    // Modeless, or with initial-focus="panel" (since 1.39.0), the panel takes
    // the focus when nothing inside asks for it. As the dialog's autofocus
    // the panel is what showModal() focuses, not the first field: a text
    // field there brought up the keyboard of a phone over the sheet.
    const panel = this.modeless || this.initialFocus === 'panel';
    if (panel) this._panel.tabIndex = -1;
    else this._panel.removeAttribute('tabindex');
    this._panel.autofocus = !this.modeless && this.initialFocus === 'panel';
  }

  /** Inline the panel sits in the flow; else it lives in the dialog. */
  _applyMode() {
    const inline = this.inline;
    this._panel.classList.toggle('glass-sheet--inline', inline);
    if (inline) {
      this._settle();
      this._overlay.classList.remove('is-active');
      this._shut();
      this._scrollLock.release();
      this._panel.setAttribute('role', 'dialog');
      this._wrapper.appendChild(this._panel);
    } else {
      this._panel.removeAttribute('role');
      this._overlay.appendChild(this._panel);
    }
    this._applyTitle();
  }

  /** Closes the dialog; a toast in it goes home in the same turn (since 1.50.0). */
  _shut() {
    if (this._overlay.open) this._overlay.close();
    dialogClosed(this._overlay);
  }

  /** Drops a pending close. */
  _settle() {
    clearTimeout(this._hideTimer);
    if (this._onHidden) this._panel.removeEventListener('transitionend', this._onHidden);
  }

  _show() {
    const dialog = this._overlay;
    this._settle();
    let places = [];
    if (!dialog.open) {
      if (this.modeless) {
        // In the page, not over it: where the focus was, it goes back to.
        this._returnFocus = deepActive();
        // Firefox scrolls to the first focus that show() gives: a sheet in
        // a pane (contained) lies in the page, and the page or the pane
        // moved to the panel still waiting outside to slide in. They go
        // back below.
        places = scrollPlaces(this);
        dialog.show();
      } else {
        dialog.showModal();
        this._scrollLock.hold();
        dialogOpened(dialog);
      }
      // Modal, the dialog puts the focus on what it holds first; modeless, the
      // browsers differ, so the panel takes it — or what asks with autofocus.
      // Without scrolling (since 1.39.0): the panel still slides in, and a
      // scroll to the focus moved it to its place at once.
      const autofocus = this.querySelector('[autofocus]');
      if (autofocus) autofocus.focus({ preventScroll: true });
      else if (this.modeless || this.initialFocus === 'panel') this._panel.focus({ preventScroll: true });
      // A browser's own scroll to its first focus undone; GlassKit 1.39.0's
      // overlay clips without scrolling anyway.
      dialog.scrollTop = 0;
      dialog.scrollLeft = 0;
      for (const [el, top, left] of places) {
        if (el.scrollTop !== top || el.scrollLeft !== left) el.scrollTo({ top, left, behavior: 'instant' });
      }
      this.emit('glk-open', null, { bubbles: false });
    }
    void dialog.offsetHeight; // reflow, so the transition starts from the closed state
    requestAnimationFrame(() => {
      // WebKit scrolls to show()'s first focus a frame later, past the
      // restore above: a contained sheet moved the page by its pane's
      // offset (since 1.44.0 it goes back before the frame is drawn).
      for (const [el, top, left] of places) {
        if (el.scrollTop !== top || el.scrollLeft !== left) el.scrollTo({ top, left, behavior: 'instant' });
      }
      if (this.open && !this.inline) dialog.classList.add('is-active');
    });
  }

  _hide() {
    const dialog = this._overlay;
    dialog.classList.remove('is-active');
    this._onHidden = (event) => {
      if (event && event.target !== this._panel) return;   // a transition inside the panel
      this._settle();
      if (!this.open) this._shut();
    };
    if (!dialog.open || reducedMotion()) {
      this._onHidden();
      return;
    }
    this._panel.addEventListener('transitionend', this._onHidden);
    this._hideTimer = setTimeout(this._onHidden, HIDE_FALLBACK_MS);
  }

  /** Closed by the user — a click outside, Escape. */
  _dismiss() {
    if (!this.open) return;
    this.removeAttribute('open');
    this.emit('glk-close', null, { bubbles: false });
  }

  setupEvents() {
    this._onOverlayClick = (event) => {
      if (event.target === this._overlay && !this.modeless) this._dismiss();
    };
    this._onCloseClick = () => this._dismiss();
    // A modeless sheet has no cancel event: Escape inside it closes it,
    // unless something inside — a popover, a menu — took the key. A panel
    // still open in it closes first (since 1.36.0): the popover hears the
    // key only at the document, after the dialog, and the sheet used to
    // close before it and leave it open in the top layer.
    this._onKeydown = (event) => {
      if (event.key !== 'Escape' || !this.modeless || event.defaultPrevented) return;
      if (panelOpenWithin(this._overlay)) return;
      event.preventDefault();
      this._dismiss();
    };
    // Escape: the dialog would close at once; it slides out like a click outside.
    this._onCancel = (event) => {
      event.preventDefault();
      this._dismiss();
    };
    // Every close ends the lock. The browser may also close the dialog by
    // itself — Chrome does on a second Escape without user activation.
    this._onClose = () => {
      if (this._overlay.open) return;       // a late event from an earlier close
      dialogClosed(this._overlay);
      this._overlay.classList.remove('is-active');
      this._scrollLock.release();
      // Modeless, the browser leaves the focus where it was: on the panel
      // that is gone. It goes back to where it was before the sheet opened.
      const back = this._returnFocus;
      this._returnFocus = null;
      if (back?.isConnected && (this._overlay.contains(deepActive()) || document.activeElement === document.body)) back.focus({ preventScroll: true });
      if (this.open && !this.inline) this._dismiss();
      if (!this.open) this._closed();       // not when it turned inline
    };
    this._overlay.addEventListener('click', this._onOverlayClick);
    this._overlay.addEventListener('cancel', this._onCancel);
    this._overlay.addEventListener('close', this._onClose);
    this._overlay.addEventListener('keydown', this._onKeydown);
    this._closeBtn.addEventListener('click', this._onCloseClick);
    if (this.open && !this.inline) this._show();
  }

  teardownEvents() {
    this._overlay?.removeEventListener('click', this._onOverlayClick);
    this._overlay?.removeEventListener('cancel', this._onCancel);
    this._overlay?.removeEventListener('close', this._onClose);
    this._overlay?.removeEventListener('keydown', this._onKeydown);
    this._closeBtn?.removeEventListener('click', this._onCloseClick);
    // Taken out of the document, the dialog leaves the top layer but stays
    // open. Closed now, it opens as a modal again when the element comes back.
    this._settle();
    this._overlay?.classList.remove('is-active');
    if (this._overlay) this._shut();
    this._scrollLock?.release();
    this._settleClosing();
  }

  /** The dialog has closed: glk-closed, and the promises of close() settle. */
  _closed() {
    this.emit('glk-closed', null, { bubbles: false });
    this._settleClosing();
  }

  _settleClosing() {
    for (const resolve of this._closing?.splice(0) ?? []) resolve();
  }

  onAttributeChanged(name, _old, value) {
    if (!this._overlay) return;
    switch (name) {
      case 'open':
        if (this.inline || !this.isConnected) return;   // setupEvents applies it on connect
        if (this.open) this._show();
        else this._hide();
        break;
      case 'inline':
        this._applyMode();
        if (!this.inline && this.open && this.isConnected) this._show();
        break;
      case 'title': if (this.takeTitle(value)) this._applyTitle(); break;
      case 'label': this._applyTitle(); break;
      case 'dismissible':
      case 'close-label': this._applyClose(); break;
      case 'placement':
      case 'contained':
      case 'initial-focus': this._applyPlacement(); break;
      case 'modeless':
        this._applyPlacement();
        // Open, it reopens in the other mode.
        if (this.open && !this.inline && this.isConnected && this._overlay.open) {
          this._settle();
          this._shut();
          // The page's lock follows the mode (since 1.40.0). The dialog's close
          // event comes late and finds it open again, so _onClose leaves the
          // lock alone: a sheet turned modeless held the page until it closed.
          if (this.modeless) this._scrollLock.release();
          this._show();
        }
        break;
    }
  }

  show() { this.setAttribute('open', ''); }

  /** Settles once the sheet has slid out — at once when nothing is shown. */
  close() {
    const shown = !this.inline && Boolean(this._overlay?.open) && this.isConnected;
    this.removeAttribute('open');
    if (!shown) return Promise.resolve();
    return new Promise(resolve => (this._closing ??= []).push(resolve));
  }

  // `title` is the heading, never a tooltip — see GlkElement.takeTitle().
  get title() { return this._title ?? ''; }
  set title(v) {
    this._title = v == null ? '' : String(v);
    this._applyTitle();
  }

  get open() { return this.getBoolAttr('open'); }
  set open(v) { this.setBoolAttr('open', v); }

  get inline() { return this.getBoolAttr('inline'); }
  set inline(v) { this.setBoolAttr('inline', v); }

  get label() { return this.getAttribute('label') || ''; }
  set label(v) {
    if (v) this.setAttribute('label', v);
    else this.removeAttribute('label');
  }

  get dismissible() { return this.getBoolAttr('dismissible'); }
  set dismissible(v) { this.setBoolAttr('dismissible', v); }

  get closeLabel() { return this._word('close', 'close-label'); }
  set closeLabel(v) {
    if (v) this.setAttribute('close-label', v);
    else this.removeAttribute('close-label');
  }

  /** "bottom" (default), "start" or "end". */
  get placement() {
    const p = this.getAttribute('placement');
    return PLACEMENTS.includes(p) ? p : 'bottom';
  }
  set placement(v) {
    if (PLACEMENTS.includes(v)) this.setAttribute('placement', v);
    else this.removeAttribute('placement');
  }

  /** "panel" starts a modal sheet at its panel; unset, at what it holds first. */
  get initialFocus() { return this.getAttribute('initial-focus') === 'panel' ? 'panel' : ''; }
  set initialFocus(v) {
    if (v === 'panel') this.setAttribute('initial-focus', 'panel');
    else this.removeAttribute('initial-focus');
  }

  get modeless() { return this.getBoolAttr('modeless'); }
  set modeless(v) { this.setBoolAttr('modeless', v); }

  get contained() { return this.getBoolAttr('contained'); }
  set contained(v) { this.setBoolAttr('contained', v); }
}

customElements.define('glk-sheet', GlkSheet);

export { GlkSheet };

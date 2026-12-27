import { GlkElement } from './base.js';
import { a as place, s as setText } from './shared/patch-DwCYIpay.js';
import { s as scrollLock } from './shared/scroll-lock-CPPPbHHK.js';
import { d as dialogClosed, a as dialogOpened } from './shared/top-dialog-D-LcvBZN.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';

// Since 1.20.0 the overlay is a native <dialog>, opened with showModal(). The
// browser then does what a modal needs: the dialog lies in the top layer, the
// page behind it is inert — for the pointer, the keyboard and screen readers
// alike — focus moves in on opening and goes back to where it came from on
// closing, and the content is out of reach while the modal is closed.
// GlassKit (1.20.0) styles dialog.glass-modal-overlay for this.
//
// The element keeps the fade: the dialog opens before .is-active is set and
// closes only after the overlay has faded (safety net 400 ms; at once under
// prefers-reduced-motion). Escape arrives as the dialog's cancel event and
// takes the same path as a click on the dimmed area.
//
// Which element gets the focus on opening, the browsers decide differently:
// Chrome takes the first field of the content, Safari the first action. An
// element marked autofocus — in the content or among the actions — settles
// it in both. Actions that change in the same step as open, before it or
// after it, count as if they had been there (since 1.49.0, #126): they are
// copied before the dialog opens, and where they come after it, the focus is
// settled once more unless the page has moved it.
//
// Since 1.30.0 it emits glk-open whenever it opens — attribute, property or
// show() — and the page does not scroll while it is open (glk-close stays
// the user's close only). Since 1.32.0 glk-closed follows once it has faded
// out and its dialog closed, however it closed, and close() returns a
// promise that settles then: a page that renders the modal from state drops
// it there, and the fade shows.
//
// variant="media" (since 1.43.0) shows a picture or a document large: the
// whole window less its safe areas, a dark scrim in both themes, no card —
// GlassKit's .glass-modal--media. A head bar with the title, slot="meta"
// (one muted line: who took it, when) and slot="head-actions" (a download,
// say), and a close button, always there (close-label, default "Close"),
// which closes it as the user does (glk-close). The body centres what it
// holds and a picture fits whole. Escape closes as ever; the arrow keys are
// the page's, for a gallery. slot="meta" works on the card as well.
// Parts since 1.43.0: heading, meta, head-actions, close.

const CLOSE_FALLBACK_MS = 400;
const VARIANTS = ['media'];

// What GlassKit's rules for the body's children cannot reach in a slot.
const mediaSheet = new CSSStyleSheet();
mediaSheet.replaceSync(`
  /* A word that does not fit breaks. On the host (since 1.49.0), so that a
     page may have it otherwise: glk-modal { overflow-wrap: anywhere }. */
  :host { overflow-wrap: break-word; }
  .glass-modal__body { overflow-wrap: inherit; }
  .glass-modal--media .glass-modal__body ::slotted(*) { margin: auto; }
  .glass-modal--media .glass-modal__body ::slotted(img),
  .glass-modal--media .glass-modal__body ::slotted(video),
  .glass-modal--media .glass-modal__body ::slotted(picture),
  .glass-modal--media .glass-modal__body ::slotted(canvas),
  .glass-modal--media .glass-modal__body ::slotted(svg),
  .glass-modal--media .glass-modal__body ::slotted(iframe) { max-width: 100%; max-height: 100%; object-fit: contain; }
`);
const CLOSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>';

function reducedMotion() {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// The copies carry no inline handlers (onclick="…"): a click on a copy is
// handed to its original, and until 1.28.0 such a handler ran twice.
const isHandler = name => name.startsWith('on');

function copyOf(node) {
  const copy = node.cloneNode(true);
  if (copy.nodeType === Node.ELEMENT_NODE) {
    for (const el of [copy, ...copy.querySelectorAll('*')]) {
      for (const { name } of [...el.attributes]) if (isHandler(name)) el.removeAttribute(name);
    }
  }
  return copy;
}

// An action with aria-busy="true" (since 1.47.0, #125) is under way: GlassKit
// turns a ring beside its label. Its copy keeps the focus, which a disabled
// one loses, says with aria-disabled that a press does nothing, and hands no
// click on. disabled wins, as on a <glk-button busy>.
const isBusy = action => action.getAttribute('aria-busy') === 'true';

/** Gives an action's copy the attributes and the content of its original. */
function mirror(copy, original) {
  for (const { name } of [...copy.attributes]) {
    if (!original.hasAttribute(name) && !(name === 'aria-disabled' && isBusy(original))) copy.removeAttribute(name);
  }
  for (const { name, value } of original.attributes) {
    if (!isHandler(name) && copy.getAttribute(name) !== value) copy.setAttribute(name, value);
  }
  // A label is written where it stands: replaced, a press on it is no click
  // any more in Safari.
  const label = n => n.childNodes.length === 1 && n.firstChild.nodeType === Node.TEXT_NODE;
  if (label(copy) && label(original)) {
    setText(copy, original.textContent);
  } else if (copy.innerHTML !== original.innerHTML) {
    copy.replaceChildren(...[...original.childNodes].map(copyOf));
  }
}

class GlkModal extends GlkElement {
  static get observedAttributes() {
    return ['open', 'title', 'variant', 'close-label'];
  }

  static get observesLightDom() { return true; }

  static get hostStyles() { return mediaSheet; }

  render() {
    this._overlay = this.createElement('dialog', ['glass-modal-overlay'], { part: 'overlay' });

    const modal = this.createElement('div', ['glass-modal'], { part: 'modal' });
    this._modal = modal;

    // Header — the title names the dialog; meta below it, actions and a
    // close button after it (since 1.43.0).
    const header = this.createElement('div', ['glass-modal__header'], { part: 'header' });
    const heading = this.createElement('div', ['glass-modal__heading'], { part: 'heading' });
    this._titleEl = this.createElement('h2', ['glass-modal__title'], { id: 'title' });
    this.takeTitle();
    this._applyTitle();
    this._places = {};
    const place = (name, cls) => {
      const el = this.createElement('div', [cls], { part: name, hidden: '' });
      const slot = this.createElement('slot', [], { name });
      slot.addEventListener('slotchange', () => { el.hidden = slot.assignedNodes().length === 0; });
      el.appendChild(slot);
      this._places[name] = el;
      return el;
    };
    heading.append(this._titleEl, place('meta', 'glass-modal__meta'));
    this._closeBtn = this.createElement('button', ['glass-modal__close'], { type: 'button', part: 'close', hidden: '' });
    this._closeBtn.innerHTML = CLOSE;
    header.append(heading, place('head-actions', 'glass-modal__head-actions'), this._closeBtn);

    // Body
    const body = this.createElement('div', ['glass-modal__body'], { part: 'body' });
    body.appendChild(document.createElement('slot'));

    // Footer — clone action buttons from light DOM into shadow DOM
    this._footer = this.createElement('div', ['glass-modal__footer'], { part: 'footer' });

    modal.appendChild(header);
    modal.appendChild(body);
    modal.appendChild(this._footer);

    // Defer footer population — children may not be parsed yet
    requestAnimationFrame(() => this.projectLightDom());

    this._overlay.appendChild(modal);
    this._wrapper.appendChild(this._overlay);
    this._scrollLock = scrollLock();
    this._applyVariant();
    // `open` is applied in setupEvents, which also runs when a moved element
    // comes back.
  }

  projectLightDom() {
    const buttons = [...this.querySelectorAll('[slot="actions"] button')];
    const signature = buttons.map(b => b.outerHTML).join('');
    if (signature === this._footerSignature) return;
    this._footerSignature = signature;

    // An action that is still there keeps its copy, also with one more or
    // one less (since 1.47.0): the copy takes its original's attributes and
    // content in place, so the focus stays and a press on it is a click — a
    // confirm button that the page enables, or relabels while it works. A
    // framework that renders new buttons gets the copies at their places, or,
    // where their number changed, those with the same words.
    const copies = [...this._footer.children];
    this._originals ??= new WeakMap();
    const own = new Map(copies.map(copy => [this._originals.get(copy), copy]));
    const free = copies.map(copy => (buttons.includes(this._originals.get(copy)) ? null : copy));
    const words = el => el.textContent.trim();
    place(this._footer, buttons.map((btn, i) => {
      let copy = own.get(btn);
      if (!copy) {
        const at = copies.length === buttons.length ? i : free.findIndex(c => c && words(c) === words(btn));
        copy = free[at];
        if (copy) free[at] = null;
      }
      if (copy) {
        mirror(copy, btn);
      } else {
        copy = copyOf(btn);
        // Look the original up again at click time instead of closing over it: a
        // framework that re-renders replaces the node, and a captured reference
        // would then forward the click to a button no longer in the document.
        copy.addEventListener('click', () => {
          if (isBusy(copy)) return;
          const at = [...this._footer.children].indexOf(copy);
          this.querySelectorAll('[slot="actions"] button')[at]?.click();
        });
      }
      if (isBusy(btn)) copy.setAttribute('aria-disabled', 'true');
      this._originals.set(copy, btn);
      return copy;
    }));
    // Changed right after opening: as if they had been there, unless somebody
    // has moved the focus since.
    if (this._opening && this._focused() === (this._focusedAt?.isConnected ? this._focusedAt : null)) this._settleFocus(true);
  }

  /** The element with the focus in the dialog, its content included; null without one. */
  _focused() {
    const inside = this._shadow.activeElement;
    if (inside) return inside;
    const active = this.getRootNode().activeElement;
    return active && active !== this && this.contains(active) ? active : null;
  }

  /**
   * The focus on opening: what is marked autofocus, among the actions (their
   * originals are not shown) or in the content, else where the browser has
   * put it. pick: the browser did not choose among the actions that are there
   * now. On one of them, or lost with one that went, the focus takes the
   * first that can be used; in the content it stays.
   */
  _settleFocus(pick) {
    const now = this._focused();
    const marked = this._footer.querySelector('[autofocus]:not(:disabled)') || this.querySelector('[autofocus]:not(:disabled)');
    if (marked) marked.focus();
    else if (pick && (!now || now === this._overlay || this._footer.contains(now))) {
      [...this._footer.children].find(action => !action.disabled)?.focus();
    }
    this._focusedAt = this._focused();
  }

  setupEvents() {
    // Close on overlay click (outside modal)
    this._onOverlayClick = (e) => {
      if (e.target === this._overlay) this._dismiss();
    };
    this._overlay.addEventListener('click', this._onOverlayClick);
    this._onCloseClick = () => this._dismiss();
    this._closeBtn.addEventListener('click', this._onCloseClick);

    // Escape: the dialog would close at once; it fades out like a click outside.
    this._onCancel = (e) => {
      e.preventDefault();
      this._dismiss();
    };
    this._overlay.addEventListener('cancel', this._onCancel);

    // The browser may also close the dialog by itself — Chrome does on a
    // second Escape without user activation in between, skipping cancel.
    this._onClose = () => {
      if (this._overlay.open) return;       // a late event from an earlier close
      dialogClosed(this._overlay);
      this._overlay.classList.remove('is-active');
      this._scrollLock.release();
      if (this.open) this._dismiss();
      this._closed();
    };
    this._overlay.addEventListener('close', this._onClose);

    if (this.open) this._show();
  }

  teardownEvents() {
    this._overlay?.removeEventListener('click', this._onOverlayClick);
    this._closeBtn?.removeEventListener('click', this._onCloseClick);
    this._overlay?.removeEventListener('cancel', this._onCancel);
    this._overlay?.removeEventListener('close', this._onClose);
    // Taken out of the document, the dialog leaves the top layer but stays
    // open — shown in place, not modal. Closed now, it opens as a modal again
    // when the element comes back.
    clearTimeout(this._closeTimer);
    this._overlay?.removeEventListener('transitionend', this._onFaded);
    this._overlay?.classList.remove('is-active');
    if (this._overlay) this._shut();
    this._scrollLock?.release();
    this._settleClosing();
  }

  /** Closes the dialog; a toast in it goes home in the same turn (since 1.50.0). */
  _shut() {
    if (this._overlay.open) this._overlay.close();
    dialogClosed(this._overlay);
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
        if (!this.isConnected) return;      // setupEvents applies it on connect
        if (this.open) this._show();
        else this._hide();
        break;
      case 'title':
        if (this.takeTitle(value)) this._applyTitle();
        break;
      case 'variant':
      case 'close-label':
        this._applyVariant();
        break;
    }
  }

  _wordsChanged() { this._applyVariant(); }

  /** variant="media": the whole window, a head bar and a close button (since 1.43.0). */
  _applyVariant() {
    const media = this.variant === 'media';
    this._overlay.classList.toggle('glass-modal-overlay--media', media);
    this._modal.classList.toggle('glass-modal--media', media);
    this._closeBtn.hidden = !media;
    this._closeBtn.setAttribute('aria-label', this._word('close', 'close-label'));
  }

  _show() {
    const dialog = this._overlay;
    if (dialog.open && dialog.classList.contains('is-active')) return;   // open already
    clearTimeout(this._closeTimer);
    dialog.removeEventListener('transitionend', this._onFaded);
    // The actions as they are now: the browser looks for the focus among them.
    this.projectLightDom();
    const fading = dialog.open;           // opened again while it still fades out
    if (!fading) {
      dialog.showModal();
      this._scrollLock.hold();
      dialogOpened(dialog);
    }
    this._settleFocus(fading);
    this._opening = true;
    if (!fading) this.emit('glk-open', null, { bubbles: false });
    void dialog.offsetHeight; // reflow, so the fade starts from the closed state
    requestAnimationFrame(() => {
      this._opening = false;
      if (this.open) dialog.classList.add('is-active');
    });
  }

  _hide() {
    const dialog = this._overlay;
    dialog.classList.remove('is-active');
    this._onFaded = (event) => {
      if (event && event.target !== dialog) return;   // the panel's own transition
      clearTimeout(this._closeTimer);
      dialog.removeEventListener('transitionend', this._onFaded);
      if (!this.open) this._shut();
    };
    if (!dialog.open || reducedMotion()) {
      this._onFaded();
      return;
    }
    dialog.addEventListener('transitionend', this._onFaded);
    this._closeTimer = setTimeout(this._onFaded, CLOSE_FALLBACK_MS);
  }

  /** Closed by the user — a click outside, Escape. */
  _dismiss() {
    if (!this.open) return;               // Escape again while it fades out
    this.removeAttribute('open');
    this.emit('glk-close', null, { bubbles: false });
  }

  show() { this.setAttribute('open', ''); }

  /** Settles once the modal has faded out — at once when nothing is shown. */
  close() {
    const shown = Boolean(this._overlay?.open) && this.isConnected;
    this.removeAttribute('open');
    if (!shown) return Promise.resolve();
    return new Promise(resolve => (this._closing ??= []).push(resolve));
  }

  _applyTitle() {
    if (!this._titleEl) return;
    this._titleEl.textContent = this._title || '';
    if (this._title) this._overlay.setAttribute('aria-labelledby', 'title');
    else this._overlay.removeAttribute('aria-labelledby');
  }

  // `title` is the heading, never a tooltip — see GlkElement.takeTitle().
  get title() { return this._title ?? ''; }
  set title(v) {
    this._title = v == null ? '' : String(v);
    this._applyTitle();
  }

  get open() { return this.getBoolAttr('open'); }
  set open(v) { this.setBoolAttr('open', v); }

  /** "media", or null for the card (since 1.43.0). */
  get variant() {
    const v = this.getAttribute('variant');
    return VARIANTS.includes(v) ? v : null;
  }
  set variant(v) {
    if (VARIANTS.includes(v)) this.setAttribute('variant', v);
    else this.removeAttribute('variant');
  }
}

customElements.define('glk-modal', GlkModal);

export { GlkModal };

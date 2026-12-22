import { GlkElement } from './base.js';
import { C as COPY_ICON, c as copyButton } from './shared/clipboard--FCojlIa.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';

// A code block (since 1.44.0) — GlassKit's .glass-code: text to read and to
// copy, not to edit, in the fixed-width font. The body a webhook sends, the
// names of the headers it signs with, a command, an embed snippet, an API
// key. A <figure> with its caption as the <figcaption>; the text below it
// in a well. Long lines scroll sideways inside the block, never the page;
// wrap breaks them at any character and keeps their indent. max-height
// caps the block: it scrolls down then, and its last 16px fade while more
// waits below. A block that scrolls takes the keyboard's focus, named by
// the caption, and the arrow keys move it. inline is one value on a row:
// the caption above it, the button at the row's end.
//
// The text is the element's own, whitespace kept — the line break after
// the opening tag and the indent before the closing one left out. Or a
// <pre> the page highlighted itself, in the default slot: its markup and
// its colours stay the page's, and the block gives it its font, its frame
// and its scrolling. language is passed on as data-lang on the pre part;
// the element highlights nothing. Not lang: that names the human language
// of the text, and lang="ts" or "pl" would have it read as Tsonga or
// Polish.
//
// copy adds a button at the caption's end, named "Copy: <caption>"
// (copy-label): it puts the text on the clipboard, shows a check, and its
// name and a polite live region say copied-label ("Copied") for two
// seconds — clipboard.js, the behaviour of <glk-input copy>.
// glk-copy { copied, text } follows every press; where the browser refuses
// the clipboard, copied is false and glk-error { name, message } goes out
// as well, and the button stays as it was. The text stays selectable for a
// copy of a part.
//
// Attributes: caption, copy, copy-label (default "Copy"), copied-label
//             (default "Copied"), wrap, max-height (a CSS length, or a
//             number of px), inline, language
// Properties: text (what the block shows and copies; set, it replaces the
//             element's content), caption, copy, wrap, inline, maxHeight,
//             language
// Slots:      default (the text, or the page's own <pre>)
// Events:     glk-copy { copied, text }, glk-error { name, message }
// Parts:      frame (the figure), caption, copy, pre

const sheet = new CSSStyleSheet();
sheet.replaceSync(`
  .glk-hidden-text {
    position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
    overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
    /* At the start corner of what contains it, not at its place in the
       flow (since 1.44.4): far down a long form in a scrolling body it gave
       the panel around a scroll range of its own (#107). */
    inset-block-start: 0; inset-inline-start: 0;
  }
  /* The page's own <pre> takes the block's font, wrap and colour; its
     classes and the rules of its highlighting stay the page's and win.
     Around it the whitespace of the markup is no text. Simple selectors
     only inside ::slotted(). */
  .glk-own-pre { white-space: normal; }
  ::slotted(pre) {
    margin: 0; padding: 0; border: 0; background: none;
    font: inherit; white-space: pre; overflow: visible;
  }
  ::slotted(code) { font: inherit; }
  .glass-code--wrap ::slotted(pre) { white-space: pre-wrap; overflow-wrap: anywhere; }
`);

/** The text as written, without the line break after the opening tag and the indent before the closing one. */
const trimCode = text => String(text).replace(/^[ \t]*\r?\n/, '').replace(/\r?\n[ \t]*$/, '');

const blank = node => node.nodeType === Node.TEXT_NODE && !node.data.trim();

class GlkCode extends GlkElement {
  static get observedAttributes() {
    return ['caption', 'copy', 'copy-label', 'copied-label', 'wrap', 'max-height', 'inline', 'language'];
  }

  static get hostStyles() { return sheet; }

  static get observesLightDom() { return true; }

  render() {
    this._frame = this.createElement('figure', ['glass-code'], { part: 'frame' });
    this._caption = this.createElement('figcaption', ['glass-code__caption'], { part: 'caption', id: 'caption' });
    this._copyBtn = this.createElement('button', ['glass-code__copy'], { type: 'button', part: 'copy', hidden: '' });
    this._copyBtn.innerHTML = COPY_ICON;
    this._pre = this.createElement('pre', ['glass-code__pre'], { part: 'pre', translate: 'no' });
    this._slot = document.createElement('slot');
    this._live = this.createElement('span', ['glk-hidden-text'], { role: 'status' });
    this._frame.append(this._caption, this._copyBtn, this._pre, this._live);
    // The element's own width, on a probe of no height (see setupEvents).
    this._probe = this.createElement('div', [], { 'aria-hidden': 'true', style: 'height:0;overflow:hidden' });
    this._wrapper.append(this._probe, this._frame);
    this._copier = copyButton(this._copyBtn, this._live, { onEnd: () => this._applyCopy() });
    this._apply();
    this.projectLightDom();
  }

  /**
   * The content: text is copied into the block; elements — the page's own
   * <pre>, or spans it coloured — are slotted, so its rules reach them.
   */
  projectLightDom() {
    if (!this._pre) return;
    const own = [...this.children].length > 0;
    if (own) {
      if (this._slot.parentNode !== this._pre) this._pre.replaceChildren(this._slot);
      this._pre.classList.toggle('glk-own-pre', [...this.children].some(el => el.localName === 'pre'));
    } else {
      const text = this.text;
      if (this._slot.parentNode === this._pre || this._pre.textContent !== text) this._pre.textContent = text;
      this._pre.classList.remove('glk-own-pre');
    }
    this._applyCopy();
    this._measure();
  }

  /** Caption, shape, height, language and the button. */
  _apply() {
    if (!this._frame) return;
    const inline = this.getBoolAttr('inline');
    this._frame.classList.toggle('glass-code--inline', inline);
    this._frame.classList.toggle('glass-code--wrap', this.getBoolAttr('wrap'));
    this._caption.textContent = this.getAttribute('caption') || '';
    const max = (this.getAttribute('max-height') || '').trim();
    if (max && !inline) this._frame.style.setProperty('--gl-code-max-height', /^\d+(\.\d+)?$/.test(max) ? `${max}px` : max);
    else this._frame.style.removeProperty('--gl-code-max-height');
    const language = this.getAttribute('language');
    if (language) this._pre.dataset.lang = language;
    else delete this._pre.dataset.lang;
    this._applyCopy();
    this._measure();
  }

  /** The button: shown with copy, named after the caption, off while there is nothing to copy. */
  _applyCopy() {
    if (!this._copyBtn) return;
    this._copyBtn.hidden = !this.getBoolAttr('copy');
    this._copyBtn.disabled = this.text === '';
    if (!this._copier?.copied) {
      const label = this._word('copy', 'copy-label');
      const caption = (this.getAttribute('caption') || '').trim();
      this._copyBtn.setAttribute('aria-label', caption ? `${label}: ${caption}` : label);
    }
  }

  /**
   * Whether the block scrolls: then it takes the focus, as a group named
   * by the caption, and marks the edge where more waits below. Nothing
   * here changes a size, so the observer that calls it sees no loop.
   */
  _measure() {
    const pre = this._pre;
    if (!pre || !this.isConnected) return;
    const inline = this.getBoolAttr('inline');
    const scrolls = !inline && (pre.scrollHeight > pre.clientHeight + 1 || pre.scrollWidth > pre.clientWidth + 1);
    if (scrolls) {
      pre.tabIndex = 0;
      pre.setAttribute('role', 'group');
      if (this.getAttribute('caption')) pre.setAttribute('aria-labelledby', 'caption');
      else pre.removeAttribute('aria-labelledby');
    } else {
      for (const name of ['tabindex', 'role', 'aria-labelledby']) pre.removeAttribute(name);
    }
    this._markMore();
  }

  _markMore() {
    const pre = this._pre;
    const more = !this.getBoolAttr('inline') && pre.scrollHeight - pre.clientHeight - pre.scrollTop > 1;
    if (pre.hasAttribute('data-more-below') !== more) pre.toggleAttribute('data-more-below', more);
  }

  async _copy() {
    const text = this.text;
    const { copied, error } = await this._copier.copy(text, () => this._word('copied', 'copied-label'));
    this.emit('glk-copy', { copied, text });
    if (!copied) this.emit('glk-error', { name: error?.name || 'Error', message: error?.message || '' });
  }

  setupEvents() {
    this._onCopy = () => this._copy();
    this._copyBtn.addEventListener('click', this._onCopy);
    this._onScroll = () => this._markMore();
    this._pre.addEventListener('scroll', this._onScroll, { passive: true });
    // The element's width, on a probe of no height: a width that changes
    // can make lines scroll or wrap. The block itself is not observed —
    // its height follows its text, and a height that changed while the
    // observers were being served made WebKit report a loop. The text is
    // the light DOM's (its observer measures again), the height the
    // attributes'; fonts and the page's own rules for a slotted <pre> may
    // arrive later.
    this._resize = new ResizeObserver(() => this._measure());
    this._resize.observe(this._probe);
    this._onSlotChange = () => this._measure();
    this._slot.addEventListener('slotchange', this._onSlotChange);
    this._onLoad = () => this._measure();
    if (document.readyState !== 'complete') window.addEventListener('load', this._onLoad, { once: true });
    document.fonts?.ready.then(() => { if (this.isConnected) this._measure(); });
  }

  teardownEvents() {
    this._copyBtn?.removeEventListener('click', this._onCopy);
    this._pre?.removeEventListener('scroll', this._onScroll);
    this._slot?.removeEventListener('slotchange', this._onSlotChange);
    window.removeEventListener('load', this._onLoad);
    this._resize?.disconnect();
    this._copier?.end();
  }

  onAttributeChanged() { this._apply(); }

  _wordsChanged() { this._applyCopy(); }

  /** The text the block shows and copies. Set, it replaces the element's content. */
  get text() {
    const nodes = [...this.childNodes].filter(n => n.nodeType === Node.TEXT_NODE || n.nodeType === Node.ELEMENT_NODE);
    if (this.children.length) {
      while (nodes.length && blank(nodes[0])) nodes.shift();
      while (nodes.length && blank(nodes[nodes.length - 1])) nodes.pop();
    }
    return trimCode(nodes.map(n => n.textContent).join(''));
  }
  set text(v) { this.textContent = v == null ? '' : String(v); }

  get caption() { return this.getAttribute('caption') || ''; }
  set caption(v) { if (v) this.setAttribute('caption', v); else this.removeAttribute('caption'); }

  get copy() { return this.getBoolAttr('copy'); }
  set copy(v) { this.setBoolAttr('copy', v); }

  get wrap() { return this.getBoolAttr('wrap'); }
  set wrap(v) { this.setBoolAttr('wrap', v); }

  get inline() { return this.getBoolAttr('inline'); }
  set inline(v) { this.setBoolAttr('inline', v); }

  get maxHeight() { return this.getAttribute('max-height') || ''; }
  set maxHeight(v) { if (v || v === 0) this.setAttribute('max-height', String(v)); else this.removeAttribute('max-height'); }

  get language() { return this.getAttribute('language') || ''; }
  set language(v) { if (v) this.setAttribute('language', v); else this.removeAttribute('language'); }
}

customElements.define('glk-code', GlkCode);

export { GlkCode };

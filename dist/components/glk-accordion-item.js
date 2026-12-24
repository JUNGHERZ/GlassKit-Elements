import { GlkElement } from './base.js';
import { s as setText } from './shared/patch-DwCYIpay.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';

const CHEVRON_SVG = `<span class="glass-accordion__trigger-icon"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg></span>`;

// Open, the content takes its own height (GlassKit 1.30.0: a grid row that
// slides from 0fr to 1fr; until then it ended at 500 px). Parts since
// 1.30.0: item, trigger, content, body.
//
// slot="summary" (since 1.39.0) puts a summary into the head, after the
// title — the values of a closed entry, a headline and a date — inside the
// trigger, so a click on it, Enter and Space open the item as on the
// title: GlassKit's .glass-accordion__summary, one muted line with an
// ellipsis. It shows while something is slotted, open or closed; a page
// hides it while open with glk-accordion-item[open] [slot="summary"].
// Part summary.

class GlkAccordionItem extends GlkElement {
  static get observedAttributes() {
    return ['title', 'open'];
  }

  render() {
    this._item = this.createElement('div', ['glass-accordion__item'], { part: 'item' });

    // Trigger button — says whether its section is open, and which one it is
    this._trigger = this.createElement('button', ['glass-accordion__trigger'], {
      type: 'button',
      'aria-controls': 'content',
      part: 'trigger'
    });
    this.takeTitle();
    // In a <span> without a class, as GlassKit writes it (since 1.49.0): a
    // word that does not fit breaks, and in a cell or a row beside other
    // things the item stays wide enough for the title's words.
    const heading = document.createElement('span');
    this._triggerText = document.createTextNode(this._title || '');
    heading.appendChild(this._triggerText);
    this._trigger.appendChild(heading);
    this._summary = this.createElement('span', ['glass-accordion__summary'], { part: 'summary', hidden: '' });
    const summarySlot = this.createElement('slot', [], { name: 'summary' });
    summarySlot.addEventListener('slotchange', () => {
      this._summary.hidden = summarySlot.assignedNodes().length === 0;
    });
    this._summary.appendChild(summarySlot);
    this._trigger.appendChild(this._summary);
    this._trigger.insertAdjacentHTML('beforeend', CHEVRON_SVG);

    // Content
    this._content = this.createElement('div', ['glass-accordion__content'], { id: 'content', part: 'content' });
    const body = this.createElement('div', ['glass-accordion__body'], { part: 'body' });
    body.appendChild(document.createElement('slot'));
    this._content.appendChild(body);

    this._item.appendChild(this._trigger);
    this._item.appendChild(this._content);

    this._wrapper.appendChild(this._item);
    this._applyOpen();
  }

  /**
   * A closed section is only squeezed to zero height; its links and fields
   * stayed in the tab order. inert takes them out, and out of the
   * accessibility tree, until the section opens.
   */
  _applyOpen() {
    const open = this.getBoolAttr('open');
    this._item.classList.toggle('is-open', open);
    this._trigger.setAttribute('aria-expanded', String(open));
    this._content.inert = !open;
  }

  setupEvents() {
    this._onClick = () => {
      this.setBoolAttr('open', !this.getBoolAttr('open'));
      this.emit('glk-toggle', { open: this.getBoolAttr('open') });
    };
    this._trigger.addEventListener('click', this._onClick);
  }

  teardownEvents() {
    this._trigger?.removeEventListener('click', this._onClick);
  }

  onAttributeChanged(name, _old, value) {
    if (!this._item) return;
    switch (name) {
      case 'open':
        this._applyOpen();
        break;
      case 'title':
        if (this.takeTitle(value)) this._applyTitle();
        break;
    }
  }

  _applyTitle() {
    if (this._triggerText) setText(this._triggerText, this._title || '');
  }

  // `title` is the heading, never a tooltip — see GlkElement.takeTitle().
  /** The trigger takes the focus (since 1.33.2). */
  focus(options) {
    if (this._trigger) this._trigger.focus(options);
    else super.focus(options);
  }

  get title() { return this._title ?? ''; }
  set title(v) {
    this._title = v == null ? '' : String(v);
    this._applyTitle();
  }

  get open() { return this.getBoolAttr('open'); }
  set open(v) { this.setBoolAttr('open', v); }
}

customElements.define('glk-accordion-item', GlkAccordionItem);

export { GlkAccordionItem };

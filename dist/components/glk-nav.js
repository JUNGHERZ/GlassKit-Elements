import { GlkElement } from './base.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';

class GlkNav extends GlkElement {
  render() {
    const nav = this.createElement('nav', ['glass-nav']);
    nav.appendChild(document.createElement('slot'));
    this._wrapper.appendChild(nav);
  }
}

customElements.define('glk-nav', GlkNav);

export { GlkNav };

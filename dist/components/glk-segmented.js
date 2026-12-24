import { GlkFormElement, markBusy } from './base.js';
import { a as place, p as patch, s as setText } from './shared/patch-DwCYIpay.js';
import { r as revealCentered } from './shared/reveal-CjjzoxTa.js';
import { t as tooltipBehaviour } from './shared/overlay-Cqo4TAXj.js';
import { a as attachDroplet } from './shared/glasskit-droplet-Dt4YZHNN.js';
import './glk-menu.js';
import './glk-menu-item.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';

// One button per option, the chosen one marked aria-pressed="true" — GlassKit
// styles exactly that attribute. Came back from EhrenPfoten in 1.15.0.
//
// Attributes: options (JSON [{value,label,tone?,disabled?,badge?,badgeLabel?,
//             badgeTone?}] — badge since 1.29.0: a count after the label,
//             GlassKit's .glass-segmented__badge, in the tone's colour where
//             one is set; missing, empty or 0 shows none; badgeLabel words it
//             for the name, "1 open"; badgeTone since 1.31.0: primary,
//             success, warning or error colours the count alone, without the
//             dot a tone puts before the label), value, full,
//             overflow ("scroll" | "wrap": what happens when the options
//             do not fit — without it the row stays one line and runs past
//             the edge), label (aria-label of the group), name (form field),
//             disabled (the whole row; since 1.22.3, as is a disabled
//             fieldset around it), droplet (since 1.27.0: the chosen option
//             sits on a drop of glass that glides to the next one and can be
//             dragged — GlassKit's .glass-segmented--droplet), icon-only
//             (since 1.28.0: the options show their icons alone, each label
//             becomes the button's aria-label and title — GlassKit's
//             .glass-segmented--icons), icon-style (since 1.35.0: "line",
//             the default, strokes an SVG icon in the option's colour;
//             "color" keeps a coloured logo's own fills and strokes —
//             GlassKit's .glass-segmented__icon--color; an option's
//             iconStyle overrides it for that option), tooltip-placement
//             (since 1.39.0: top, the default, bottom, start or end — where
//             the options' tooltips open), size (since 1.42.0: "sm", a row
//             of about 32px beside small buttons, the icon-only options
//             26px square — GlassKit's .glass-segmented--sm; the compact
//             density gives every row that size); since 1.43.0
//             overflow="menu" (the options that do not fit fold into a last
//             option that opens a menu of them), more-label (its text, with
//             {count}; default "{count} more"), more-badge ("sum", the
//             default, or "dot": how the counts of folded options show on
//             it), inherited (the value is not set here, a general rule's
//             applies — GlassKit's .glass-segmented--inherited) and
//             inherited-label (its description, default "inherited"); since
//             1.49.0 busy (the page saves: a ring turns on the chosen
//             option, the row keeps the focus and nothing can be chosen)
//
// Tooltips (since 1.39.0): an option of an icon-only row shows its label in
// a tooltip, as <glk-tooltip> does — on hover after a moment, at once on
// keyboard focus, on a long press — where it had a native title, which
// showed neither on focus nor on touch. An option's hint ("hint" in
// options) is the tooltip's second line, GlassKit's .glass-tooltip__hint,
// and the button's aria-description; in a row with labels an option with a
// hint shows the hint alone.
// Properties: value, options (array or JSON text), full, overflow, label,
//             disabled, droplet, iconOnly, iconStyle, size; since 1.43.0
//             moreLabel, moreBadge, inherited, inheritedLabel; since 1.49.0
//             busy
// Slots:      icon-<value> (since 1.28.0) — the icon of the option with that
//             value: an <svg>, a font icon, an <img>. It sits in GlassKit's
//             .glass-segmented__icon before the label and takes the option's
//             colour; an option without one has no icon box.
// Event:      glk-change { value } — only on a change made by the user
// Parts:      group, item (each option's button), badge (its count) — item
//             and badge since 1.31.0; more (the "more" option, since 1.43.0)
//
// Form-associated: a surrounding <form> receives name=value, reset restores
// the initial value. A value change only re-sets aria-pressed, never rebuilds,
// so focus stays on the button that was pressed. New options fill the
// buttons in place (since 1.29.0 those of the same values in the same order,
// a count that changed; since 1.47.0 every value that is still there keeps
// its button), so the focus, a press and the drop stay as well.
//
// overflow="scroll" keeps the chosen option in view: it is centred in the
// row after the first layout, on every value change and when the row's width
// changes, through the row's own scrolling, so the page never moves (since
// 1.17.0). The attribute is not called "scroll": that is a method of every
// element, and a framework that sets a property whenever the element has one
// (hybrids, Vue, React 19) would overwrite the method instead of setting the
// attribute.
//
// The edges of a row that scrolls (since 1.43.0): while it can scroll
// towards its start or its end, the row carries data-more-start or
// data-more-end, and GlassKit fades it out over --gl-segmented-fade there,
// as the table shades the edge where more columns wait. While every option
// fits, it carries data-fits instead (since 1.44.5), and GlassKit lets it
// clip nothing: the shadow under the chosen option shows in full, as in a
// row that does not scroll.
//
// overflow="menu" (since 1.43.0) keeps the row one line and every option
// one step away: the element measures itself — on every change of its
// width, its options or its value — and folds the options that do not fit
// into a last option, GlassKit's .glass-segmented__more, that opens a
// <glk-menu> of them. The chosen option never folds: it takes the place of
// the last one shown. A choice in the menu is a choice like any other
// (glk-change { value }), and the focus goes to the chosen option, unless a
// listener put it elsewhere on the page (since 1.45.1). The counts of
// folded options show on "more": their sum, or a dot where one is no number
// or more-badge="dot". The element measures its own width, so give it its
// room: a block of its own, or flex: 1 1 auto and min-width: 0 in a row.
//
// inherited (since 1.43.0): the row shows the value that applies from a
// general rule, not one set here — a dashed frame and the option outlined.
// The group is described as "inherited" (inherited-label). A choice emits
// glk-change as ever; the page removes inherited when it sets the value.
//
// busy (since 1.49.0): the chosen option says aria-busy and shows the ring,
// beside its label or in place of its icon or its dot, and the row stays as
// wide as it is. Every option says aria-disabled, "more" too, whose menu
// stays shut. aria-busy is not on the group: assistive technology may leave
// out what such a region holds. See base.js.

const TONES = ['success', 'warning', 'error'];
const BADGE_TONES = ['primary', ...TONES];
const OVERFLOWS = ['scroll', 'wrap', 'menu'];
const PLACEMENTS = ['top', 'bottom', 'start', 'end'];
const TONE_ORDER = ['error', 'warning', 'success', 'primary'];
const CHEVRON = '<svg class="glass-segmented__chevron" viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';

// The menu of folded options is a flex item of the row, so the "more"
// option stretches like the others.
//
// overflow="scroll" in a flex or grid row (since 1.44.5, #108): the host
// yields to its container, and the row scrolls in it. A flex item's
// min-width: auto is its content's width, the whole row of options side by
// side, so the element grew past its container and never scrolled.
const sheet = new CSSStyleSheet();
sheet.replaceSync(`
  :host([overflow="scroll"]) { min-width: 0; max-width: 100%; }
  .glass-segmented > glk-menu { display: flex; }
  .glass-segmented > glk-menu[hidden] { display: none; }
  .glass-segmented__more > span[hidden] { display: none; }
  .glk-hidden-text {
    position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
    overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
    /* At the start corner of what contains it, not at its place in the
       flow (since 1.44.4): far down a long form in a scrolling body it gave
       the panel around a scroll range of its own (#107). */
    inset-block-start: 0; inset-inline-start: 0;
  }
`);

function parseList(json) {
  try {
    const list = JSON.parse(json || '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

/** The text of an option's count; empty when there is none to show. */
function badgeText(badge) {
  if (badge == null || badge === false) return '';
  const text = String(badge).trim();
  return text === '0' ? '' : text;
}

class GlkSegmented extends GlkFormElement {
  static get observedAttributes() { return ['options', 'value', 'full', 'overflow', 'label', 'droplet', 'icon-only', 'icon-style', 'tooltip-placement', 'size', 'more-label', 'more-badge', 'inherited', 'inherited-label', 'busy']; }

  static get hostStyles() { return sheet; }

  // A row of buttons with one tab stop: delegated focus would land on the
  // first button, not the chosen one.
  static get delegatesFocus() { return false; }

  render() {
    this._group = this.createElement('div', ['glass-segmented'], { role: 'group', part: 'group' });
    // The description of an inherited value (since 1.43.0).
    this._inheritedNote = this.createElement('span', ['glk-hidden-text'], { id: 'inherited-note', hidden: '' });
    this._wrapper.append(this._group, this._inheritedNote);
    this._initialValue = this.value;
    this._build();
    this._applyLayout();
    this._applyLabel();
    this._applyInherited();
  }

  /** The options' buttons, without the "more" option. */
  _buttons() { return [...this._group.querySelectorAll(':scope > button[data-value]')]; }

  _build() {
    const list = parseList(this.getAttribute('options'));
    const iconOnly = this.iconOnly;
    // A value that is still there keeps its button, also with one option
    // more or less (since 1.47.0, #124): the row was built anew then, and
    // the focus and a press on it were gone.
    const before = this._buttons(), there = new Map();
    for (const button of before) there.set(button.dataset.value, [...(there.get(button.dataset.value) ?? []), button]);
    const buttons = list.map(option => there.get(String(option.value ?? ''))?.shift()
      ?? this.createElement('button', [], { type: 'button', part: 'item' }));
    const gone = [...there.values()].flat();
    const lost = gone.includes(this._shadow.activeElement);
    for (const button of gone) {
      this._applyTip(button, '', '');
      this._optionObserver?.unobserve(button);
    }
    place(this._group, [...buttons, ...[...this._group.children].filter(node => !before.includes(node))]);
    for (const button of buttons) if (!before.includes(button)) this._optionObserver?.observe(button);
    this._menuSignature = null;
    buttons.forEach((button, i) => this._fill(button, list[i], iconOnly));
    this._syncIcons();
    this.applyDisabled(this._actuallyDisabled);
    this._syncValue();
    // The option that had the focus went: the chosen one has it.
    if (lost) this.focus({ preventScroll: true });
  }

  /** Gives an option's button its tone, icon box, label and count. */
  _fill(button, option, iconOnly) {
    const value = String(option.value ?? '');
    const label = String(option.label ?? value);
    const parts = [];
    button.className = 'glass-segmented__item';
    button.dataset.value = value;
    if (TONES.includes(option.tone)) {
      button.classList.add(`glass-segmented__item--${option.tone}`);
      parts.push(this.createElement('span', ['glass-segmented__dot']));
    }
    // The label names the button; an icon font's text must not join it.
    const icon = this.createElement('span', ['glass-segmented__icon'], { 'aria-hidden': 'true' });
    if ((option.iconStyle ?? this.iconStyle) === 'color') icon.classList.add('glass-segmented__icon--color');
    icon.appendChild(this.createElement('slot', [], { name: `icon-${value}` }));
    parts.push(icon);
    if (!iconOnly) parts.push(document.createTextNode(label));
    // The count after the label, or at the icon's corner in an icon-only row;
    // the name says it in words — "Tickets, 1 open".
    const badge = badgeText(option.badge);
    let name = label;
    if (badge) {
      const tone = BADGE_TONES.includes(option.badgeTone) ? [`glass-segmented__badge--${option.badgeTone}`] : [];
      const pill = this.createElement('span', ['glass-segmented__badge', ...tone], { part: 'badge' });
      pill.textContent = badge;
      if (iconOnly) icon.appendChild(pill);
      else parts.push(pill);
      name = `${label}, ${option.badgeLabel ? String(option.badgeLabel) : badge}`;
    }
    patch(button, parts);
    if (iconOnly || badge) button.setAttribute('aria-label', name);
    else button.removeAttribute('aria-label');
    // A tooltip instead of the native title (since 1.39.0).
    button.removeAttribute('title');
    const hint = option.hint == null ? '' : String(option.hint);
    if (hint) button.setAttribute('aria-description', hint);
    else button.removeAttribute('aria-description');
    this._applyTip(button, iconOnly ? label : '', hint);
  }

  /**
   * An option's tooltip: its label in an icon-only row, its hint as the
   * second line — or alone where the label shows. None without either.
   */
  _applyTip(button, label, hint) {
    this._tips ??= new Map();
    let entry = this._tips.get(button);
    if (!label && !hint) {
      if (entry) {
        entry.tip.destroy();
        entry.panel.remove();
        this._tips.delete(button);
      }
      return;
    }
    if (!entry) {
      const panel = this.createElement('div', ['glass-tooltip'], { 'aria-hidden': 'true', part: 'tooltip' });
      this._wrapper.appendChild(panel);
      const tip = tooltipBehaviour(button, panel, {
        side: () => this.tooltipPlacement,
        anchor: () => button,
        offset: () => parseFloat(getComputedStyle(panel).getPropertyValue('--gl-tooltip-offset')) || 8,
      });
      entry = { panel, tip };
      this._tips.set(button, entry);
    }
    const lines = label ? [document.createTextNode(label)] : [];
    if (hint && label) lines.push(Object.assign(this.createElement('span', ['glass-tooltip__hint']), { textContent: hint }));
    else if (hint) lines.push(document.createTextNode(hint));
    entry.panel.replaceChildren(...lines);
  }

  /** An option shows its icon box only while an icon is slotted into it. */
  _syncIcons() {
    for (const slot of this._group.querySelectorAll('.glass-segmented__icon > slot')) {
      slot.parentElement.hidden = slot.assignedElements().length === 0;
    }
  }

  /** The whole row is disabled, or an option by its own `disabled`. */
  applyDisabled(disabled) {
    const options = this.options;
    this._group.querySelectorAll('button[data-value]').forEach((button, i) => {
      button.disabled = disabled || Boolean(options[i]?.disabled);
    });
    if (this._moreButton) this._moreButton.disabled = disabled;
    this._menuSignature = null;
    this._applyBusy();
  }

  /** The chosen option says that it works, every one that a press does nothing. */
  _applyBusy() {
    const busy = this._held;
    for (const button of this._buttons()) markBusy(button, busy && button.getAttribute('aria-pressed') === 'true', busy);
    if (this._moreButton) markBusy(this._moreButton, false, busy);
    if (busy && this._menu?.open) this._menu.close();
  }

  _syncValue() {
    const value = this.value;
    for (const button of this._buttons()) {
      button.setAttribute('aria-pressed', String(button.dataset.value === value));
    }
    this._applyBusy();
    this.setFormValue(value);
    this._fit();
    this._reveal(this._revealedAt ? 'smooth' : 'instant');
  }

  _applyLayout() {
    const overflow = this.overflow;
    this._group.classList.toggle('glass-segmented--full', this.getBoolAttr('full'));
    this._group.classList.toggle('glass-segmented--droplet', this.getBoolAttr('droplet'));
    this._group.classList.toggle('glass-segmented--icons', this.iconOnly);
    this._group.classList.toggle('glass-segmented--sm', this.size === 'sm');
    // menu is no class of GlassKit's: the row stays one line and folds.
    for (const mode of ['scroll', 'wrap']) this._group.classList.toggle(`glass-segmented--${mode}`, overflow === mode);
    if (overflow === 'menu') {
      this._ensureMenu();
      if (this._menu.parentNode !== this._group) this._group.appendChild(this._menu);
    } else if (this._menu?.parentNode) {
      this._menu.remove();
      for (const button of this._buttons()) button.hidden = false;
    }
    this._fit();
    this._reveal('instant');
    this._markEdges();
  }

  _reveal(behavior) {
    if (this.overflow !== 'scroll') return;
    const pressed = this._group.querySelector('[aria-pressed="true"]');
    if (revealCentered(this._group, pressed, behavior === 'smooth')) this._revealedAt = this._group.clientWidth;
    this._markEdges();
  }

  /**
   * data-more-start and data-more-end while the row can scroll that way;
   * data-fits (since 1.44.5) while every option fits and the row has
   * nothing to scroll. GlassKit then lets the row clip nothing, so the
   * shadow under the chosen option shows in full (GlassKit #39).
   */
  _markEdges() {
    const group = this._group;
    const scroll = this.overflow === 'scroll';
    const fits = scroll && this._optionsFit();
    const wasFit = group.hasAttribute('data-fits');
    group.toggleAttribute('data-fits', fits);
    let start = false, end = false;
    if (scroll && !fits) {
      const left = Math.abs(group.scrollLeft), room = group.scrollWidth - group.clientWidth;
      start = left > 1;
      end = room - left > 1;
    }
    group.toggleAttribute('data-more-start', start);
    group.toggleAttribute('data-more-end', end);
    // A row that stopped fitting scrolls again: the chosen option into view.
    if (wasFit && !fits) this._reveal('instant');
  }

  /**
   * Whether the options fit the row side by side, measured by their own
   * boxes: the same whether the row scrolls or clips nothing, and in a
   * scaled container. A row without a box yet fits nothing.
   */
  _optionsFit() {
    const group = this._group;
    const width = group.offsetWidth;
    if (!width) return false;
    let left = Infinity, right = -Infinity;
    for (const button of this._buttons()) {
      if (button.hidden) continue;
      const box = button.getBoundingClientRect();
      left = Math.min(left, box.left);
      right = Math.max(right, box.right);
    }
    if (right < left) return true;
    const scale = group.getBoundingClientRect().width / width || 1;
    const style = getComputedStyle(group);
    const room = group.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    return (right - left) / scale <= room + 1;
  }

  /** The "more" option and its menu, made once and kept while overflow is "menu". */
  _ensureMenu() {
    if (this._menu) return;
    this._menu = document.createElement('glk-menu');
    this._menu.setAttribute('placement', 'end');
    this._moreButton = this.createElement('button', ['glass-segmented__item', 'glass-segmented__more'], { type: 'button', slot: 'trigger', part: 'more' });
    this._moreText = document.createElement('span');
    this._moreSign = this.createElement('span', [], { hidden: '' });
    this._moreButton.append(this._moreText, this._moreSign);
    this._moreButton.insertAdjacentHTML('beforeend', CHEVRON);
    this._menu.appendChild(this._moreButton);
    this._menu.hidden = true;
    this._applyBusy();
  }

  /**
   * Folds the options that do not fit into the "more" option's menu. The
   * chosen one stays and takes the place of the last one shown. Where not
   * even the chosen one and "more" fit, the row that needs the least room
   * stays (since 1.45.1): "1 more" is often wider than the one option it
   * holds, and the row of two stuck out further folded than whole.
   */
  _fit() {
    if (this.overflow !== 'menu' || !this._menu) return;
    const buttons = this._buttons(), n = buttons.length;
    const focused = this._shadow.activeElement;
    const chosen = buttons.findIndex(b => b.dataset.value === this.value);
    const show = (k) => {
      const shown = new Set();
      for (let i = 0; i < Math.min(k, n); i++) shown.add(i);
      if (k < n && chosen >= k && k > 0) { shown.delete(k - 1); shown.add(chosen); }
      buttons.forEach((b, i) => { b.hidden = !shown.has(i); });
      this._menu.hidden = k >= n;
      const folded = buttons.filter((_, i) => !shown.has(i));
      this._fillMore(folded);
      return folded;
    };
    const group = this._group;
    const overflows = () => group.scrollWidth > group.clientWidth + 1;
    let k = n, best = n, least = Infinity;
    let folded = show(k);
    while (overflows()) {
      if (group.scrollWidth < least) { least = group.scrollWidth; best = k; }
      if (k <= 1) {
        if (best !== k) folded = show(best);
        break;
      }
      folded = show(--k);
    }
    this._fillMenu(folded);
    // The focus goes with its option into the menu, and out of it (since 1.47.0).
    if (focused?.hidden && buttons.includes(focused)) this._moreButton.focus({ preventScroll: true });
    else if (focused === this._moreButton && this._menu.hidden) this.focus({ preventScroll: true });
  }

  /** The "more" option's text — its count — and the sign of the counts it holds. */
  _fillMore(folded) {
    const options = this.options;
    const label = this.moreLabel.replace('{count}', String(folded.length));
    setText(this._moreText, label);
    const counted = folded.map(b => options[this._buttons().indexOf(b)]).filter(o => o && badgeText(o.badge));
    let name = label;
    this._moreSign.hidden = !counted.length;
    if (counted.length) {
      const tone = TONE_ORDER.find(t => counted.some(o => (BADGE_TONES.includes(o.badgeTone) ? o.badgeTone : o.tone) === t));
      const numbers = counted.map(o => Number(badgeText(o.badge)));
      const sum = this.getAttribute('more-badge') !== 'dot' && numbers.every(Number.isFinite);
      if (sum) {
        const total = String(numbers.reduce((a, b) => a + b, 0));
        this._moreSign.className = ['glass-segmented__badge', ...(tone ? [`glass-segmented__badge--${tone}`] : [])].join(' ');
        this._moreSign.removeAttribute('style');
        this._moreSign.textContent = total;
        const one = counted.length === 1 && counted[0].badgeLabel;
        name = `${label}, ${one ? String(counted[0].badgeLabel) : total}`;
      } else {
        this._moreSign.className = 'glass-segmented__dot';
        this._moreSign.textContent = '';
        if (tone) this._moreSign.style.setProperty('--gl-segmented-tone', `var(--gl-color-${tone})`);
        else this._moreSign.removeAttribute('style');
      }
    }
    this._moreButton.setAttribute('aria-label', name);
  }

  /** The menu's items: the folded options in their order, with their counts. */
  _fillMenu(folded) {
    const options = this.options, buttons = this._buttons();
    const signature = folded.map(b => b.dataset.value).join('\u0001') + '|' + JSON.stringify(folded.map(b => options[buttons.indexOf(b)]));
    if (signature === this._menuSignature) return;
    this._menuSignature = signature;
    const there = new Map([...this._menu.children].map(node => [node.getAttribute('value'), node]));
    const items = folded.map(button => {
      const option = options[buttons.indexOf(button)] || {};
      const { value } = button.dataset;
      const label = String(option.label ?? value);
      const item = there.get(value) ?? document.createElement('glk-menu-item');
      there.delete(value);
      const parts = [document.createTextNode(label)];
      item.setAttribute('value', value);
      item.toggleAttribute('disabled', button.disabled);
      const badge = badgeText(option.badge);
      if (badge) {
        const tone = BADGE_TONES.includes(option.badgeTone) ? [`glass-segmented__badge--${option.badgeTone}`] : [];
        const pill = this.createElement('span', ['glass-segmented__badge', ...tone], { slot: 'trailing' });
        if (!tone.length && TONES.includes(option.tone)) pill.classList.add(`glass-segmented__badge--${option.tone}`);
        pill.textContent = badge;
        parts.push(pill);
        item.setAttribute('aria-label', `${label}, ${option.badgeLabel ? String(option.badgeLabel) : badge}`);
      } else {
        item.removeAttribute('aria-label');
      }
      patch(item, parts);
      return item;
    });
    place(this._menu, [this._moreButton, ...items]);
  }

  /** inherited: GlassKit's dashed row, and the group described as such. */
  _applyInherited() {
    const on = this.getBoolAttr('inherited');
    this._group.classList.toggle('glass-segmented--inherited', on);
    this._inheritedNote.textContent = this.inheritedLabel;
    if (on) this._group.setAttribute('aria-describedby', 'inherited-note');
    else this._group.removeAttribute('aria-describedby');
  }

  _applyLabel() {
    const label = this.getAttribute('label');
    if (label) this._group.setAttribute('aria-label', label);
    else this._group.removeAttribute('aria-label');
  }

  setupEvents() {
    this._onClick = (event) => {
      // The option's button from the event's path. A click on a slotted icon
      // has that icon as its target, in the light DOM, where closest() never
      // meets the button — until 1.28.1 such a tap chose nothing.
      const button = event.composedPath().find(node => node.parentNode === this._group && node.localName === 'button');
      if (!button || button.disabled || this._held) return;
      const { value } = button.dataset;
      if (value === this.value) return;
      this.value = value;
      this.emit('glk-change', { value });
    };
    // Any change of the row's or the element's size measures again: a font
    // that arrives late widens the options without widening the element.
    this._onResize = () => {
      if (this._group.clientWidth !== this._revealedAt) this._reveal('instant');
      this._fit();
      this._markEdges();
    };
    this._onSlotChange = () => { this._syncIcons(); this._fit(); };
    this._onScroll = () => this._markEdges();
    // A choice in the menu of folded options (since 1.43.0). The menu's own
    // event stays inside: the page hears glk-change.
    this._onMenuSelect = (event) => {
      if (!this._menu || !event.composedPath().includes(this._menu)) return;
      event.stopPropagation();
      const value = String(event.detail?.value ?? '');
      const button = this._buttons().find(b => b.dataset.value === value);
      if (!button || button.disabled || this._held) return;
      if (value !== this.value) {
        this.value = value;
        this.emit('glk-change', { value });
      }
      // After the menu has given the focus back to "more" — unless a listener
      // of glk-change has put it elsewhere on the page (since 1.45.1).
      requestAnimationFrame(() => {
        const active = document.activeElement;
        if (active && active !== document.body && !this._shadow.activeElement) return;
        this._buttons().find(b => b.dataset.value === value)?.focus();
      });
    };
    // While the row is busy, "more" does not open its menu: caught on the
    // way down, before the menu hears of it.
    this._onHold = (event) => {
      if (!this._held || !this._moreButton || !event.composedPath().includes(this._moreButton)) return;
      if (event.type === 'keydown' && event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      event.stopPropagation();
    };
    this._group.addEventListener('click', this._onHold, true);
    this._group.addEventListener('keydown', this._onHold, true);
    this._group.addEventListener('click', this._onClick);
    this._group.addEventListener('slotchange', this._onSlotChange);
    this._group.addEventListener('scroll', this._onScroll, { passive: true });
    this._wrapper.addEventListener('glk-select', this._onMenuSelect);
    this._resizeObserver = new ResizeObserver(this._onResize);
    this._resizeObserver.observe(this._group);
    this._resizeObserver.observe(this);
    // The options' own sizes (since 1.44.5): a row with full keeps its width
    // when a font that arrives late widens its options past it, and a row
    // that fits must stop clipping nothing then. Only the marks follow, which
    // change no option's size.
    this._optionObserver = new ResizeObserver(() => this._markEdges());
    for (const button of this._buttons()) this._optionObserver.observe(button);
    this._syncIcons();
    this._applyDroplet();
    this._fit();
    this._markEdges();
    document.fonts?.ready.then(() => { if (this.isConnected) { this._fit(); this._markEdges(); } });
  }

  teardownEvents() {
    this._group?.removeEventListener('click', this._onHold, true);
    this._group?.removeEventListener('keydown', this._onHold, true);
    this._group?.removeEventListener('click', this._onClick);
    this._group?.removeEventListener('slotchange', this._onSlotChange);
    this._group?.removeEventListener('scroll', this._onScroll);
    this._wrapper?.removeEventListener('glk-select', this._onMenuSelect);
    this._resizeObserver?.disconnect();
    this._resizeObserver = null;
    this._optionObserver?.disconnect();
    this._optionObserver = null;
    this._droplet?.destroy();
    this._droplet = null;
    for (const { tip } of this._tips?.values() ?? []) tip.hide();
  }

  // The drop follows aria-pressed inside this shadow root by itself; a drag
  // that ends on an option clicks it, the same path as a tap.
  _applyDroplet() {
    const on = this.getBoolAttr('droplet') && this.isConnected;
    if (on && !this._droplet) this._droplet = attachDroplet(this._group);
    else if (!on && this._droplet) { this._droplet.destroy(); this._droplet = null; }
  }

  onAttributeChanged(name) {
    if (!this._group) return;
    switch (name) {
      case 'value': this._syncValue(); break;
      case 'options': this._build(); break;
      case 'full':
      case 'size':
      case 'overflow': this._applyLayout(); break;
      case 'more-label':
      case 'more-badge': this._menuSignature = null; this._fit(); break;
      case 'inherited':
      case 'inherited-label': this._applyInherited(); break;
      case 'busy': this._applyBusy(); break;
      case 'droplet': this._applyLayout(); this._applyDroplet(); break;
      case 'icon-only': this._build(); this._applyLayout(); break;
      case 'icon-style': this._build(); break;
      case 'label': this._applyLabel(); break;
    }
  }

  _wordsChanged() {
    this._menuSignature = null;
    this._fit();
    this._applyInherited();
  }

  resetValue() { this.value = this._initialValue; }
  restoreValue(state) { if (typeof state === 'string') this.value = state; }

  /** The chosen option takes the focus, else the first that can (since 1.33.2). */
  focus(options) {
    const buttons = [...(this._group?.querySelectorAll('button[data-value]') ?? [])].filter(button => !button.disabled);
    const target = buttons.find(button => button.getAttribute('aria-pressed') === 'true') ?? buttons[0];
    if (target) target.focus(options);
    else super.focus(options);
  }

  get value() { return this.getAttribute('value') ?? ''; }
  set value(v) {
    if (v == null) this.removeAttribute('value');
    else this.setAttribute('value', String(v));
  }

  get options() { return parseList(this.getAttribute('options')); }
  set options(v) { this.setAttribute('options', typeof v === 'string' ? v : JSON.stringify(v ?? [])); }

  get full() { return this.getBoolAttr('full'); }
  set full(v) { this.setBoolAttr('full', v); }

  /** Where the options' tooltips open: top (the default), bottom, start or end. */
  get tooltipPlacement() {
    const p = this.getAttribute('tooltip-placement');
    return PLACEMENTS.includes(p) ? p : 'top';
  }
  set tooltipPlacement(v) {
    if (PLACEMENTS.includes(v)) this.setAttribute('tooltip-placement', v);
    else this.removeAttribute('tooltip-placement');
  }

  /** What the last change started is under way: the row rests and keeps its focus (since 1.49.0). */
  get busy() { return this.getBoolAttr('busy'); }
  set busy(v) { this.setBoolAttr('busy', v); }

  get droplet() { return this.getBoolAttr('droplet'); }
  set droplet(v) { this.setBoolAttr('droplet', v); }

  get size() { return this.getAttribute('size'); }
  set size(v) { if (v) this.setAttribute('size', v); else this.removeAttribute('size'); }

  get iconOnly() { return this.getBoolAttr('icon-only'); }
  set iconOnly(v) { this.setBoolAttr('icon-only', v); }

  /** "line" (default) or "color", for every option without an iconStyle of its own. */
  get iconStyle() { return this.getAttribute('icon-style') === 'color' ? 'color' : 'line'; }
  set iconStyle(v) {
    if (v === 'color') this.setAttribute('icon-style', 'color');
    else this.removeAttribute('icon-style');
  }

  get overflow() {
    const v = this.getAttribute('overflow');
    return OVERFLOWS.includes(v) ? v : '';
  }

  /** The "more" option's text, with {count}; "{count} more" when unset. */
  get moreLabel() { return this._word('more', 'more-label'); }
  set moreLabel(v) { if (v) this.setAttribute('more-label', v); else this.removeAttribute('more-label'); }

  /** "sum" (the default) or "dot". */
  get moreBadge() { return this.getAttribute('more-badge') === 'dot' ? 'dot' : 'sum'; }
  set moreBadge(v) { if (v === 'dot') this.setAttribute('more-badge', 'dot'); else this.removeAttribute('more-badge'); }

  get inherited() { return this.getBoolAttr('inherited'); }
  set inherited(v) { this.setBoolAttr('inherited', v); }

  get inheritedLabel() { return this._word('inherited', 'inherited-label'); }
  set inheritedLabel(v) { if (v) this.setAttribute('inherited-label', v); else this.removeAttribute('inherited-label'); }
  set overflow(v) {
    if (v) this.setAttribute('overflow', String(v));
    else this.removeAttribute('overflow');
  }

  get label() { return this.getAttribute('label') || ''; }
  set label(v) {
    if (v) this.setAttribute('label', v);
    else this.removeAttribute('label');
  }
}

customElements.define('glk-segmented', GlkSegmented);

export { GlkSegmented };

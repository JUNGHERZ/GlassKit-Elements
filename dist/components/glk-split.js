import { GlkElement } from './base.js';
import './glk-popover.js';
import './glk-sheet.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './words.js';
import './shared/overlay-Dck7iRK4.js';
import './shared/scroll-lock-CPPPbHHK.js';
import './shared/top-dialog-D-LcvBZN.js';

// A surface for wide tools (since 1.44.0), GlassKit's .glass-split: three
// panes of glass side by side — a rail of navigation at the start, the work
// area, and a column of details at the end. Sections, a form, the chosen
// field; saved views, a table, the chosen record.
//
// As the element narrows, the parts give way in a fixed order, decided by
// the element's own width (measured, never the window's): beside it a pane
// may open — help, an assistant — and the editor is narrower than the
// window.
//   1. Below rail-below (1460) the rail folds into a button, first in the
//      work area's head. The button names where the user is ("Sections:
//      Projects") and opens the rail's content in a <glk-popover>; a link
//      or a button chosen there closes it.
//   2. Below aside-below (1040) the detail column becomes a modeless
//      <glk-sheet> inside the element, at its end, over the work area,
//      which keeps its width; aside-open is its state there.
//   3. Below aside-bottom-below (900) it becomes a sheet from below.
//   4. From cap (2240) on the surface is capped at that width and centred,
//      and the rail and the column take their wide widths; below
//      aside-narrow-below (1160) the column takes its narrow one.
// The widths are GlassKit's tokens: --gl-split-rail-width (264px) and
// -wide (280px), --gl-split-aside-width (400px), -narrow (372px) and -wide
// (440px), --gl-split-gap and --gl-split-sheet-inset. A pane without
// content takes no room: the layout says "none" for it.
//
// The content moves, not a copy: the page's elements stay where they are
// in its DOM, and only the element's own slots change places, so state,
// listeners and the focus go with them. A focus in the rail when it folds
// goes to the button; when the rail comes back while its popover is open,
// the popover closes and the focus stays on the same element, or goes to
// the rail's current entry (aria-current), else to its first. A focus in
// the detail column stays where it is when the column becomes a sheet — the
// sheet opens for it (aside-open, glk-split-aside { open: true }) — and when
// the sheet becomes a column again. A change of layout swaps the column
// and the sheet in place, without a slide; opened or closed by the page
// or the user, the sheet slides as <glk-sheet> does, and not under
// prefers-reduced-motion.
//
// The rail is a navigation landmark named by rail-label, folded as well
// (it moves into the popover); the button carries aria-expanded (from
// <glk-popover>) and aria-controls. The detail column is a complementary
// region named by aside-label, and as a sheet a modeless dialog of that
// name, with a close button (close-label); Escape closes it, as its button
// does, and the element emits glk-split-aside { open: false } — closing it
// clears the choice. The panes are glass for the controls in them.
//
// Attributes: rail-below, aside-below, aside-bottom-below,
//             aside-narrow-below, cap (widths in px; cap="none" for no
//             cap), rail-label, aside-label (default "Details"),
//             close-label (default "Close"), aside-open
// Properties: layout (read-only: { rail: "column" | "folded" | "none",
//             aside: "column" | "sheet" | "bottom" | "none", width }),
//             railBelow, asideBelow, asideBottomBelow, asideNarrowBelow,
//             cap, railLabel, asideLabel, closeLabel, asideOpen
// Slots:      rail, rail-foot (rows below a line at the rail's foot),
//             rail-button-label (where the user is, on the folded
//             button), head (the work area's tabs and actions; the folded
//             button goes first), default (the work area), aside-head,
//             aside, aside-foot (the detail column's head, body and foot;
//             in the sheet, its head and actions)
// Events:     glk-split-layout { rail, aside, width } — once measured, and
//             after each change of layout, not on every resize;
//             glk-split-aside { open } — the user closed the detail
//             sheet, or the element opened it for the focus (a prefixed
//             name: a collapsible <glk-list> in the rail emits glk-toggle)
// Parts:      rail, main, aside, rail-button, rail-popover, aside-sheet,
//             rail-foot, head, body, aside-head, aside-body, aside-foot

const DEFAULTS = { 'rail-below': 1460, 'aside-below': 1040, 'aside-bottom-below': 900, 'aside-narrow-below': 1160, cap: 2240 };
const LIST_ICON = '<svg class="glass-split__railbutton-icon" viewBox="0 0 24 24" aria-hidden="true"><line x1="9" y1="6" x2="20" y2="6"/><line x1="9" y1="12" x2="20" y2="12"/><line x1="9" y1="18" x2="20" y2="18"/><line x1="4" y1="6" x2="4.01" y2="6"/><line x1="4" y1="12" x2="4.01" y2="12"/><line x1="4" y1="18" x2="4.01" y2="18"/></svg>';
const CHEVRON = '<svg class="glass-split__railbutton-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
// What, chosen in the folded rail, closes its popover: a link or a button —
// not one that opens or folds something there.
const CHOICE = 'a[href], button, [role="link"], [role="button"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]';

const splitSheet = new CSSStyleSheet();
splitSheet.replaceSync(`
  /* As high as its container, as .glass-split is. Its width never comes
     from its content: in a row beside another pane it shrinks, and folds,
     instead of pushing that pane away. */
  :host { height: 100%; contain: inline-size; }
  /* The sheet's overlay lies over the panes, out of their row. */
  .glass-split > glk-sheet { display: contents; }
  /* The folded button keeps its width up to half of the head (GlassKit's
     rule for its anchor): the head's content gives way first. */
  .glass-split__head > glk-popover { flex: none; max-width: 50%; }
  /* What the page puts in a head fills it, so its last action stands at
     the end; in the sheet the column's head takes the place before the
     close button, and its foot the row of actions. */
  .glass-split__head ::slotted(*),
  .glass-split__sheet ::slotted(:is([slot="aside-head"], [slot="aside-foot"])) { flex: 1 1 auto; min-width: 0; }
  /* The sheet's heading, empty here, has no part: the leading place
     takes all but a thousandth of the room. */
  .glass-split__sheet::part(leading) { flex: 1000 1 auto; min-width: 0; }
  /* The sheet's layer has the corners of the panes (since 1.45.1), as
     GlassKit's .glass-split__sheet has: a rectangle let the panel's shadow
     show in the corners they leave free. */
  .glass-split__sheet::part(overlay) { border-radius: var(--gl-radius-card); }
  /* A change of layout swaps the column and the sheet in place. */
  .glass-split__sheet.is-instant::part(overlay),
  .glass-split__sheet.is-instant::part(sheet) { transition: none; }
  .glass-split__railbutton-prefix {
    position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
    overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
  }
`);

/** The element that has the focus, through shadow roots. */
function deepActive() {
  let a = document.activeElement;
  while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement;
  return a;
}

/** Whether node lies in container as it is rendered: through slots and shadow roots. */
function flatWithin(node, container) {
  for (let n = node; n; n = n.assignedSlot || n.parentNode || n.host) if (n === container) return true;
  return false;
}

/**
 * The focus back on an element that lost it on the way, without a scroll and
 * with the caret or the selection of a text field where it was: a focus()
 * selected all of a field's text in Chrome, and the next key replaced it.
 */
function refocus(el) {
  if (!el?.isConnected || deepActive() === el) return;
  let range = null;
  try { if (typeof el.selectionStart === 'number') range = [el.selectionStart, el.selectionEnd, el.selectionDirection]; } catch { /* no selection */ }
  el.focus({ preventScroll: true });
  if (range) try { el.setSelectionRange(...range); } catch { /* a kind without one */ }
}

/** Whether an element takes the focus now: in the tab order or focusable by script, enabled, shown. */
function focusable(el) {
  if (!(el.tabIndex >= 0) || el.disabled || el.closest('[inert]')) return false;
  return el.checkVisibility ? el.checkVisibility() : el.getClientRects().length > 0;
}

/** The first element among els and in them — their shadow roots as well — that test() accepts. */
function findDeep(els, test) {
  for (const el of els) {
    if (test(el)) return el;
    const inner = (el.shadowRoot && findDeep(el.shadowRoot.children, test)) || findDeep(el.children, test);
    if (inner) return inner;
  }
  return null;
}

class GlkSplit extends GlkElement {
  static get observedAttributes() {
    return ['rail-below', 'aside-below', 'aside-bottom-below', 'aside-narrow-below', 'cap', 'rail-label', 'aside-label', 'close-label', 'aside-open'];
  }

  static get hostStyles() { return splitSheet; }

  render() {
    this._width = 0;
    const slot = (name) => this.createElement('slot', [], name ? { name } : {});
    // The width is read from a probe of no height: a layout that changes
    // the panes changes the element's height, and an observer of the
    // element itself reported a loop in WebKit.
    this._probe = this.createElement('div', [], { 'aria-hidden': 'true', style: 'height:0;overflow:hidden' });
    this._split = this.createElement('div', ['glass-split']);

    // The rail: its navigation moves into the popover when it folds.
    this._railPane = this.createElement('div', ['glass-split__pane', 'glass-split__rail'], { part: 'rail', hidden: '' });
    this._nav = this.createElement('nav', ['glass-split__nav'], { id: 'nav' });
    const list = this.createElement('div', ['glass-split__list']);
    this._railSlot = slot('rail');
    list.appendChild(this._railSlot);
    this._railFoot = this.createElement('div', ['glass-split__foot'], { part: 'rail-foot', hidden: '' });
    this._railFootSlot = slot('rail-foot');
    this._railFoot.appendChild(this._railFootSlot);
    this._nav.append(list, this._railFoot);
    this._railPane.appendChild(this._nav);

    // The work area, its head first: the folded rail's button, then the page's head.
    this._main = this.createElement('div', ['glass-split__pane', 'glass-split__main'], { part: 'main' });
    this._head = this.createElement('div', ['glass-split__head'], { part: 'head', hidden: '' });
    this._railMenu = this.createElement('glk-popover', [], { placement: 'start', part: 'rail-popover', hidden: '' });
    this._railButton = this.createElement('button', ['glass-split__railbutton'], { type: 'button', slot: 'trigger', part: 'rail-button', 'aria-controls': 'nav' });
    const label = this.createElement('span', ['glass-split__railbutton-label']);
    this._railPrefix = this.createElement('span', ['glass-split__railbutton-prefix']);
    this._railLabelSlot = slot('rail-button-label');
    label.append(this._railPrefix, this._railLabelSlot);
    this._railButton.innerHTML = LIST_ICON;
    this._railButton.append(label);
    this._railButton.insertAdjacentHTML('beforeend', CHEVRON);
    this._railMenu.appendChild(this._railButton);
    this._headSlot = slot('head');
    this._head.append(this._railMenu, this._headSlot);
    const body = this.createElement('div', ['glass-split__body'], { part: 'body' });
    this._mainSlot = slot();
    body.appendChild(this._mainSlot);
    this._main.append(this._head, body);

    // The detail column: its three slots move into the sheet and back.
    this._asidePane = this.createElement('aside', ['glass-split__pane', 'glass-split__aside'], { part: 'aside', hidden: '' });
    this._asideHead = this.createElement('div', ['glass-split__head'], { part: 'aside-head', hidden: '' });
    this._asideBody = this.createElement('div', ['glass-split__body'], { part: 'aside-body' });
    this._asideFoot = this.createElement('div', ['glass-split__foot'], { part: 'aside-foot', hidden: '' });
    this._asideHeadSlot = slot('aside-head');
    this._asideSlot = slot('aside');
    this._asideFootSlot = slot('aside-foot');
    this._asideHead.appendChild(this._asideHeadSlot);
    this._asideBody.appendChild(this._asideSlot);
    this._asideFoot.appendChild(this._asideFootSlot);
    this._asidePane.append(this._asideHead, this._asideBody, this._asideFoot);
    this._sheet = this.createElement('glk-sheet', ['glass-split__sheet'], { part: 'aside-sheet', modeless: '', contained: '', dismissible: '', placement: 'end' });

    this._split.append(this._railPane, this._main, this._asidePane, this._sheet);
    this._wrapper.append(this._probe, this._split);

    // What the page puts in or takes out: the places, and the layout.
    const onSlots = () => { this._applyPlaces(); this._applyLayout(); };
    for (const s of [this._railSlot, this._railFootSlot, this._headSlot, this._asideHeadSlot, this._asideSlot, this._asideFootSlot]) {
      s.addEventListener('slotchange', onSlots);
    }
    this._railLabelSlot.addEventListener('slotchange', () => this._applyLabels());
    this._applyLabels();
    this._applyPlaces();
  }

  setupEvents() {
    // A focus in the rail is remembered: the rail that comes back puts it there again.
    this._onNavFocus = (e) => { this._railLast = e.composedPath()[0]; };
    this._nav.addEventListener('focusin', this._onNavFocus);
    this._onNavClick = (e) => this._chosenInRail(e);
    this._nav.addEventListener('click', this._onNavClick);
    this._onSheetClose = () => {
      if (!this.asideOpen) return;
      this._focusWasInSheet = flatWithin(deepActive(), this._sheet);
      this.removeAttribute('aside-open');
      this.emit('glk-split-aside', { open: false });
    };
    this._sheet.addEventListener('glk-close', this._onSheetClose);
    this._onSheetClosed = () => this._afterSheetClosed();
    this._sheet.addEventListener('glk-closed', this._onSheetClosed);
    this._resize = new ResizeObserver((entries) => {
      const box = entries[entries.length - 1];
      const width = box.contentBoxSize?.[0]?.inlineSize ?? box.contentRect.width;
      if (width === this._width) return;
      this._width = width;
      this._applyLayout();
    });
    this._resize.observe(this._probe);
    // Moved in the page, the sheet connects again after the element, and
    // <glk-sheet> opens an open sheet anew: here in place, and the focus
    // stays where it is, as for a change of layout.
    if (this._sheet.open) {
      const before = deepActive();
      this._sheet.classList.add('is-instant');
      this._sheet.inert = true;
      queueMicrotask(() => {
        this._sheet.inert = false;
        if (before && before !== document.body && !flatWithin(before, this._sheet)) refocus(before);
        this._releaseInstant();
      });
    }
    // Measured at once, so the first frame shows the right layout.
    this._width = parseFloat(getComputedStyle(this._probe).width) || 0;
    this._applyLayout();
  }

  teardownEvents() {
    this._resize?.disconnect();
    this._resize = null;
    this._nav?.removeEventListener('focusin', this._onNavFocus);
    this._nav?.removeEventListener('click', this._onNavClick);
    this._sheet?.removeEventListener('glk-close', this._onSheetClose);
    this._sheet?.removeEventListener('glk-closed', this._onSheetClosed);
    cancelAnimationFrame(this._instantFrame);
  }

  onAttributeChanged(name) {
    if (!this._split) return;
    switch (name) {
      case 'rail-label':
      case 'aside-label':
      case 'close-label':
        this._applyLabels();
        break;
      case 'aside-open':
        if (this._asSheet()) this._setSheetOpen(this.asideOpen);
        break;
      default:
        this._applyLayout();
    }
  }

  /** A threshold in px, or its default. */
  _num(name) {
    const v = parseFloat(this.getAttribute(name));
    return Number.isFinite(v) && v >= 0 ? v : DEFAULTS[name];
  }

  /** The cap in px; 0 for none. */
  _capPx() {
    const raw = this.getAttribute('cap');
    if (raw === null) return DEFAULTS.cap;
    const v = parseFloat(raw);
    return Number.isFinite(v) && v > 0 ? v : (/^\s*none\s*$/i.test(raw) || v === 0 ? 0 : DEFAULTS.cap);
  }

  _hasRail() { return this._railSlot.assignedNodes().length + this._railFootSlot.assignedNodes().length > 0; }
  _hasAside() {
    return [this._asideHeadSlot, this._asideSlot, this._asideFootSlot].some(s => s.assignedNodes().length > 0);
  }
  _asSheet() { return this._asideForm === 'sheet' || this._asideForm === 'bottom'; }

  _wordsChanged() { this._applyLabels(); }

  /** The names: the rail's landmark and button, the column's region and sheet, the close button. */
  _applyLabels() {
    const rail = this.getAttribute('rail-label') || '';
    const aside = this.asideLabel;
    if (rail) this._nav.setAttribute('aria-label', rail);
    else this._nav.removeAttribute('aria-label');
    // "Sections: Projects" — the rail's name, then where the user is; read
    // from the button's content, so a new section's name needs nothing.
    const where = this._railLabelSlot.assignedNodes({ flatten: true }).some(n => n.textContent.trim());
    this._railPrefix.textContent = rail ? (where ? `${rail}: ` : rail) : (where ? '' : this._word('split.rail'));
    this._asidePane.setAttribute('aria-label', aside);
    this._sheet.setAttribute('label', aside);
    this._sheet.setAttribute('close-label', this.closeLabel);
  }

  /** Each head and foot shows while it holds something; the work area's head also for the folded button. */
  _applyPlaces() {
    this._head.hidden = this._railForm !== 'folded' && this._headSlot.assignedNodes().length === 0;
    this._railFoot.hidden = this._railFootSlot.assignedNodes().length === 0;
    this._asideHead.hidden = this._asideHeadSlot.assignedNodes().length === 0;
    this._asideFoot.hidden = this._asideFootSlot.assignedNodes().length === 0;
  }

  /** The layout for the measured width: the forms of the rail and the column, the widths, the cap. */
  _applyLayout() {
    const width = this._width;
    if (!this._split || !(width > 0)) return;      // not rendered: the last layout stays
    const rail = !this._hasRail() ? 'none' : width < this._num('rail-below') ? 'folded' : 'column';
    const aside = !this._hasAside() ? 'none'
      : width < this._num('aside-bottom-below') ? 'bottom'
        : width < this._num('aside-below') ? 'sheet' : 'column';
    const cap = this._capPx();
    this._split.style.setProperty('--gl-split-cap', cap ? `${cap}px` : 'none');
    this._split.classList.toggle('glass-split--wide', cap > 0 && width >= cap);
    this._split.classList.toggle('glass-split--narrow', width < this._num('aside-narrow-below'));
    const changed = rail !== this._railForm || aside !== this._asideForm;
    if (rail !== this._railForm) this._placeRail(rail);
    if (aside !== this._asideForm) this._placeAside(aside);
    this._applyPlaces();
    if (changed) this.emit('glk-split-layout', this.layout);
    if (this._openedForFocus) {
      this._openedForFocus = false;
      this.emit('glk-split-aside', { open: true });
    }
  }

  /** The rail as a column, folded into the popover, or gone. */
  _placeRail(form) {
    const before = deepActive();
    const inRail = Boolean(before && flatWithin(before, this._nav));
    const onButton = Boolean(before && !inRail && flatWithin(before, this._railMenu));
    const folded = form === 'folded';
    this._railForm = form;
    if (folded) {
      this._railMenu.appendChild(this._nav);
    } else {
      // The navigation goes back first, so the focused row is never out of sight.
      this._railPane.appendChild(this._nav);
      if (this._railMenu.open) this._railMenu.close();
    }
    this._railPane.hidden = form !== 'column';
    this._railMenu.hidden = !folded;
    this._split.classList.toggle('glass-split--rail-folded', folded);
    if (folded) {
      if (inRail) this._railButton.focus({ preventScroll: true });
    } else if (form === 'column') {
      if (inRail) {
        refocus(before);
      } else if (onButton) {
        this._railPlace()?.focus({ preventScroll: true });
      }
    }
  }

  /** Where the focus goes in a rail that comes back: the last place, the current entry, the first. */
  _railPlace() {
    const last = this._railLast;
    if (last?.isConnected && flatWithin(last, this._nav) && focusable(last)) return last;
    const els = [...this._railSlot.assignedElements(), ...this._railFootSlot.assignedElements()];
    const current = findDeep(els, el => el.matches('[aria-current]:not([aria-current="false"])'));
    const inCurrent = current && (focusable(current) ? current : findDeep([...current.children, ...(current.shadowRoot?.children ?? [])], focusable));
    return inCurrent || findDeep(els, focusable);
  }

  /** A link or a button chosen in the folded rail closes the popover; the focus goes to the button. */
  _chosenInRail(e) {
    if (this._railForm !== 'folded' || !this._railMenu.open) return;
    const hit = e.composedPath().find(n => n.nodeType === Node.ELEMENT_NODE && n.matches(CHOICE));
    if (!hit || hit.disabled || hit.getAttribute('aria-disabled') === 'true') return;
    if (hit.hasAttribute('aria-expanded') || hit.hasAttribute('aria-haspopup')) return;
    const active = deepActive();
    const inside = !active || active === document.body || flatWithin(active, this._nav);
    this._railMenu.close();
    if (inside) this._railButton.focus({ preventScroll: true });
  }

  /** The detail column as a column, a sheet at the end or from below, or gone. */
  _placeAside(form) {
    const before = deepActive();
    const prev = this._asideForm;
    const inContent = Boolean(before && [this._asideHeadSlot, this._asideSlot, this._asideFootSlot].some(s => flatWithin(before, s)));
    const inSheet = Boolean(before && flatWithin(before, this._sheet));
    this._asideForm = form;
    if (this._asSheet()) {
      this._sheet.placement = form === 'bottom' ? 'bottom' : 'end';
      // A focus in the column keeps its place: the sheet opens for it. It
      // opens before the content moves in, so a focused field is never out
      // of sight.
      const forFocus = inContent && prev === 'column' && !this.asideOpen;
      this._setSheetOpen(this.asideOpen || forFocus, true);
      if (this._asideSlot.parentNode !== this._sheet) {
        this._asideHeadSlot.slot = 'leading';
        this._asideFootSlot.slot = 'actions';
        this._sheet.append(this._asideHeadSlot, this._asideSlot, this._asideFootSlot);
      }
      this._split.classList.add('glass-split--aside-sheet');
      this._asidePane.hidden = true;
      if (inContent) refocus(before);
      if (forFocus) {
        this.setAttribute('aside-open', '');
        this._openedForFocus = true;      // said after the layout's event
      }
    } else {
      // Back into the column first, then the sheet closes.
      if (this._asideSlot.parentNode !== this._asideBody) {
        this._asideHeadSlot.removeAttribute('slot');
        this._asideFootSlot.removeAttribute('slot');
        this._asideHead.appendChild(this._asideHeadSlot);
        this._asideBody.appendChild(this._asideSlot);
        this._asideFoot.appendChild(this._asideFootSlot);
      }
      this._split.classList.toggle('glass-split--aside-sheet', form !== 'column');
      this._asidePane.hidden = form !== 'column';
      this._setSheetOpen(false, true);
      if (form === 'column') {
        // The same element, now in the column; from the sheet's own head or
        // panel, the column's first place.
        if (inContent) refocus(before);
        else if (inSheet) findDeep([...this._asideHeadSlot.assignedElements(), ...this._asideSlot.assignedElements(), ...this._asideFootSlot.assignedElements()], focusable)?.focus({ preventScroll: true });
      }
    }
  }

  /**
   * Opens or closes the sheet. quiet: for a change of layout — in place,
   * without a slide, and the focus stays where it is: <glk-sheet> moves it
   * into a sheet it opens, and an inert sheet takes none (WebKit, Firefox).
   */
  _setSheetOpen(open, quiet = false) {
    const sheet = this._sheet;
    if (sheet.open === open) return;
    if (!open) this._focusWasInSheet = flatWithin(deepActive(), sheet);
    if (!quiet) { sheet.open = open; return; }
    const before = deepActive();
    sheet.classList.add('is-instant');
    if (open) sheet.inert = true;
    sheet.open = open;
    sheet.inert = false;
    // Chromium's show() drops the focus even so; it goes back, caret and all.
    if (open && before && before !== document.body && !flatWithin(before, sheet)) refocus(before);
    this._releaseInstant();
  }

  /** The sheet slides again after two frames: <glk-sheet> sets its open state one frame after show(). */
  _releaseInstant() {
    cancelAnimationFrame(this._instantFrame);
    this._instantFrame = requestAnimationFrame(() => {
      this._instantFrame = requestAnimationFrame(() => this._sheet.classList.remove('is-instant'));
    });
  }

  /**
   * After the sheet closed, with the focus in it: <glk-sheet> gives it back
   * to where it was before; where that was in the sheet itself — it opened
   * for a focus in the column — or is gone, it goes to the work area: the
   * folded rail's button, else the first place in its head or its body.
   */
  _afterSheetClosed() {
    const was = this._focusWasInSheet;
    this._focusWasInSheet = false;
    if (!was || this._asideForm === 'column') return;
    const active = deepActive();
    if (active && active !== document.body && !flatWithin(active, this._sheet)) return;
    const target = this._railForm === 'folded' ? this._railButton
      : findDeep([...this._headSlot.assignedElements(), ...this._mainSlot.assignedElements()], focusable);
    target?.focus({ preventScroll: true });
  }

  /** The current layout: the rail's form, the column's form and the measured width. */
  get layout() {
    return { rail: this._railForm ?? 'none', aside: this._asideForm ?? 'none', width: this._width ?? 0 };
  }

  get railBelow() { return this._num('rail-below'); }
  set railBelow(v) { this.setAttribute('rail-below', String(v)); }

  get asideBelow() { return this._num('aside-below'); }
  set asideBelow(v) { this.setAttribute('aside-below', String(v)); }

  get asideBottomBelow() { return this._num('aside-bottom-below'); }
  set asideBottomBelow(v) { this.setAttribute('aside-bottom-below', String(v)); }

  get asideNarrowBelow() { return this._num('aside-narrow-below'); }
  set asideNarrowBelow(v) { this.setAttribute('aside-narrow-below', String(v)); }

  /** The widest the surface grows, in px; 0 for none. */
  get cap() { return this._capPx(); }
  set cap(v) { this.setAttribute('cap', v === null || v === 0 || v === 'none' ? 'none' : String(v)); }

  get railLabel() { return this.getAttribute('rail-label') || ''; }
  set railLabel(v) { if (v) this.setAttribute('rail-label', v); else this.removeAttribute('rail-label'); }

  get asideLabel() { return this._word('split.aside', 'aside-label'); }
  set asideLabel(v) { if (v) this.setAttribute('aside-label', v); else this.removeAttribute('aside-label'); }

  get closeLabel() { return this._word('close', 'close-label'); }
  set closeLabel(v) { if (v) this.setAttribute('close-label', v); else this.removeAttribute('close-label'); }

  /** The detail sheet's state below aside-below. */
  get asideOpen() { return this.getBoolAttr('aside-open'); }
  set asideOpen(v) { this.setBoolAttr('aside-open', v); }
}

customElements.define('glk-split', GlkSplit);

export { GlkSplit };

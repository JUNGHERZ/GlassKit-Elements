import { tokensCss, componentsSheet } from '@jungherz-de/glasskit/glasskit-styles.js';
import { onWords, wordFor, groupFor, resolveLocale } from './words.js';

// ── Design Tokens ──
// The shadow roots deliberately adopt the *components* sheet only. Adopting
// the full GlassKit sheet would bring its [data-theme] blocks along, and those
// match the .glk-wrapper below — the tokens would then be re-declared inside
// every shadow root, where a matching rule always beats an inherited value.
// A project's own `:root { --gl-color-primary: … }` would never arrive.
//
// So the token defaults go on the document once, and every shadow root
// inherits them like any other custom property. They are wrapped in a cascade
// layer so an ordinary (unlayered) brand stylesheet wins over them, no matter
// whether it loads before or after this module.
//
// Only the custom properties go there. GlassKit's token blocks also set
// color-scheme, and on the document that is no default: it switches the whole
// page to dark — native controls, scrollbars, the root text colour, link
// colours — on pages that never asked for GlassKit's theme. The elements set
// color-scheme on their own theme wrapper instead (host sheet below).
//
// The --gl-* names themselves are still global. A page that declares them
// itself, or wants them on part of the page only, switches the defaults off
// with <html data-glk-defaults="off">. The attribute is watched, so it may
// also be set or removed later.

const TOKENS_INJECTED = '__glkDefaultTokensInjected';
const DEFAULTS_ATTR = 'data-glk-defaults';
let defaultTokensSheet = null;

function injectDefaultTokens() {
  if (typeof document === 'undefined') return;              // SSR / non-DOM
  if (globalThis[TOKENS_INJECTED]) return;                   // another bundle copy did it
  globalThis[TOKENS_INJECTED] = true;

  const tokens = tokensCss.replace(/color-scheme\s*:[^;}]*;?/g, '');
  defaultTokensSheet = new CSSStyleSheet();
  defaultTokensSheet.replaceSync(`@layer glasskit-defaults { ${tokens} }`);
  syncDefaultTokens();
}

/** Adopts or drops the default tokens to match <html data-glk-defaults>. */
function syncDefaultTokens() {
  if (!defaultTokensSheet) return;
  const wanted = document.documentElement.getAttribute(DEFAULTS_ATTR) !== 'off';
  const sheets = document.adoptedStyleSheets;
  if (wanted === sheets.includes(defaultTokensSheet)) return;
  // Add or remove only this sheet — never assign a fresh list — so an app's
  // own adopted sheets survive.
  document.adoptedStyleSheets = wanted
    ? [...sheets, defaultTokensSheet]
    : sheets.filter(sheet => sheet !== defaultTokensSheet);
}

injectDefaultTokens();

// ── Global Theme, Density & Surface Sync ──
// Single MutationObserver that watches data-theme, data-density and
// data-surface on <html> and notifies all GlkElement instances.
//
// The density and surface tokens themselves arrive from <html> by
// inheritance, like every other token: GlassKit's [data-density="compact"]
// and [data-surface="solid"] presets are part of tokensCss, not of the
// components sheet. The wrapper mirrors the attributes anyway, as it mirrors
// data-theme — a rule keyed on one (a component rule, a subclass's
// hostStyles) can match inside a shadow root only on an element there.

const instances = new Set();

function getCurrentTheme() {
  return document.documentElement.getAttribute('data-theme') || 'dark';
}

/** The density on <html>, or null — there is no default to fall back to. */
function getCurrentDensity() {
  return document.documentElement.getAttribute('data-density');
}

/** The surface preset on <html> (since 1.24.0), or null, like the density. */
function getCurrentSurface() {
  return document.documentElement.getAttribute('data-surface');
}

function syncAllThemes() {
  const theme = getCurrentTheme();
  for (const instance of instances) {
    instance._syncTheme(theme);
  }
}

function syncAllDensities() {
  const density = getCurrentDensity();
  for (const instance of instances) {
    instance._syncDensity(density);
  }
}

function syncAllSurfaces() {
  const surface = getCurrentSurface();
  for (const instance of instances) {
    instance._syncSurface(surface);
  }
}

// The elements' own words (words.js) and the language of <html> (both since
// 1.45.0): a word set later, or a page that switches its language, reaches
// the elements that are there. The count lets an element that was out of
// the document in the meantime catch up. A lang further down the page is
// read at the element's next change, as it always was.
let wordsCount = 0;

function syncAllWords(lang) {
  wordsCount += 1;
  for (const instance of instances) {
    instance._wordsSeen = wordsCount;
    instance._wordsChanged(lang);
  }
}

onWords(() => syncAllWords(false));

if (typeof window !== 'undefined' && typeof MutationObserver !== 'undefined') {
  const observer = new MutationObserver(records => {
    if (records.some(r => r.attributeName === 'data-theme')) syncAllThemes();
    if (records.some(r => r.attributeName === 'data-density')) syncAllDensities();
    if (records.some(r => r.attributeName === 'data-surface')) syncAllSurfaces();
    if (records.some(r => r.attributeName === DEFAULTS_ATTR)) syncDefaultTokens();
    if (records.some(r => r.attributeName === 'lang')) syncAllWords(true);
  });
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme', 'data-density', 'data-surface', DEFAULTS_ATTR, 'lang']
  });
}

// ── Host Stylesheet ──
// Sets display:block on all custom elements by default.
// Inline components (badge, avatar) override this.
//
// The wrapper carries the theme's color-scheme, so native parts inside the
// elements — a select's list, a date picker, scrollbars — match the element,
// whatever the page around it uses.

const wrapperRules = `
  .glk-wrapper { display: contents; }
  .glk-wrapper[data-theme="dark"] { color-scheme: dark; }
  .glk-wrapper[data-theme="light"] { color-scheme: light; }
`;

const hostSheet = new CSSStyleSheet();
hostSheet.replaceSync(`
  :host { display: block; }
  :host([hidden]) { display: none; }
  ${wrapperRules}
`);

const inlineHostSheet = new CSSStyleSheet();
inlineHostSheet.replaceSync(`
  :host { display: inline-block; }
  :host([hidden]) { display: none; }
  ${wrapperRules}
`);

/**
 * Host rules for glk-checkbox, glk-radio and glk-toggle. Their control is an
 * inline-flex label inside a block host; sitting on the text baseline it left
 * room for descenders below, so the host was about 4px taller than the
 * control and the control sat high in a centred row. Aligned to the top of
 * its line, the label is as tall as the host.
 */
const checkControlSheet = new CSSStyleSheet();
checkControlSheet.replaceSync(`
  .glass-checkbox, .glass-radio, .glass-toggle { vertical-align: top; }
  /* label-hidden (since 1.33.1): the text stays the control's name, out of
     sight — a switch at the end of a row whose title stands on the left. */
  :host([label-hidden]) :is(.glass-toggle__label, .glass-checkbox__label, .glass-radio__label) {
    position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
    overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
  }
  /* label-position="start": the text before the control. */
  :host([label-position="start"]) :is(.glass-toggle, .glass-checkbox, .glass-radio) { flex-direction: row-reverse; }
  /* full (since 1.39.0): the control over the whole row, text and control at
     its two ends — with label-position="start" the switch at the row's end,
     as in the settings of iOS. GlassKit's --full does the same. */
  :host([full]) :is(.glass-toggle, .glass-checkbox, .glass-radio) { display: flex; width: 100%; justify-content: space-between; }
`);

/**
 * Host rule for glk-input, glk-select and glk-textarea (since 1.36.0):
 * label-hidden keeps the label the field's name, out of sight, as on the
 * check controls — fields in a table under one shared header.
 */
const fieldLabelSheet = new CSSStyleSheet();
fieldLabelSheet.replaceSync(`
  :host([label-hidden]) .glass-label {
    position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
    overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
  }
`);

// What can be used in a slot over a field: an enabled control (<glk-button>,
// <glk-select> … are form-associated, so they count), a link, an element with
// tabindex, and since 1.45.0 the kit's own elements that are none of these —
// <glk-menu>, <glk-popover> and <glk-tooltip>, whose trigger lies inside them,
// <glk-pill> and an interactive <glk-badge> (#113).
const WRAPS_TRIGGER = ['glk-menu', 'glk-popover', 'glk-tooltip'];
const USABLE = [':enabled', 'a[href]', '[tabindex]:not(:disabled)', ...WRAPS_TRIGGER, 'glk-pill:not([disabled])', 'glk-badge[interactive]'];

/**
 * The rules for slots that lie over a field (glk-input's affixes, the actions
 * and the reference of glk-textarea), whose place lets the pointer through to
 * the field: what can be used takes it. GlassKit's own rule cannot reach
 * slotted elements, and ::slotted() sees the slotted element, not what is
 * inside it: a control wrapped in a <span> of the page's own needs
 * pointer-events: auto from the page. The panels of the three wrappers do not
 * take over the place's one line of text (since 1.45.0). Simple selectors
 * only inside ::slotted(), so that no browser drops the rule.
 */
const slotPointerRules = (...places) => {
  const each = list => places.flatMap(place => list.map(s => `${place} ::slotted(${s})`)).join(',\n  ');
  return `
  ${each(USABLE)} { pointer-events: auto; }
  ${each(WRAPS_TRIGGER)} { white-space: normal; }`;
};

/**
 * The controls among slotted elements: those with a disabled property, and
 * the triggers inside a menu, a popover and a tooltip (since 1.45.0).
 */
const slottedControls = els => els.flatMap(el => (WRAPS_TRIGGER.includes(el.localName)
  ? slottedControls([...el.children].filter(child => child.slot === 'trigger'))
  : 'disabled' in el ? [el] : []));

/** The host's naming attributes that check controls, fields and glk-button hand to their native control. */
const CONTROL_NAME_ATTRS = ['aria-label', 'aria-labelledby'];

// A name given to such a control from outside its host: <glk-tooltip
// as-label> (since 1.44.1). It goes before the host's aria-label and the text
// of its aria-labelledby, as the tooltip's aria-label replaces a plain
// control's own. Before, the element named its control once more a frame
// after it connected, for an aria-labelledby parsed after it, found no name
// on the host and took the tooltip's away (#103).
const givenNames = new WeakMap();
// Which host names which control, both ways.
const namingHosts = new WeakMap();
const namedControls = new WeakMap();

/**
 * Names the native control of glk-toggle, glk-checkbox and glk-radio from the
 * host (since 1.33.1), and of glk-button, glk-input, glk-select and
 * glk-textarea (since 1.36.0): aria-label goes on as it is; aria-labelledby through
 * element reflection, since an id from the light DOM does not reach into
 * the shadow root, and its text as the aria-label too — the reference wins
 * where a browser knows it, the text names the control where it does not.
 * Either names the control instead of its visible label. A name given with
 * giveControlName() goes before both.
 */
function applyControlName(host, input) {
  if (!input) return;
  namingHosts.set(input, host);
  namedControls.set(host, input);
  const label = host.getAttribute('aria-label');
  const ids = (host.getAttribute('aria-labelledby') || '').split(/\s+/).filter(Boolean);
  const root = host.getRootNode();
  const refs = ids.map(id => root.getElementById?.(id)).filter(Boolean);
  const reflects = 'ariaLabelledByElements' in input;
  if (reflects) input.ariaLabelledByElements = refs.length ? refs : null;
  const text = refs.length ? refs.map(el => el.textContent.trim()).join(' ') : null;
  const name = givenNames.get(input) || label || text;
  if (name) input.setAttribute('aria-label', name);
  else input.removeAttribute('aria-label');
}

/**
 * Names a control from outside its host (since 1.44.1, for <glk-tooltip
 * as-label>) where the host names it through applyControlName(): the name
 * goes before the host's own and stays when the host names its control
 * again; null takes it back, and the host's own name returns. Returns false
 * for any other control, which the caller names itself.
 */
function giveControlName(control, name) {
  const host = namingHosts.get(control);
  if (!host) return false;
  if (name) givenNames.set(control, name);
  else givenNames.delete(control);
  if (namedControls.get(host) === control) applyControlName(host, control);
  return true;
}

/** The control a host names through applyControlName(), or null (since 1.44.1). */
function namedControl(host) {
  return (host && namedControls.get(host)) || null;
}

/**
 * aria-describedby on the host describes the native control inside (since
 * 1.36.0, for glk-button), through element reflection: an id from the light
 * DOM does not reach into the shadow root. A browser without reflection
 * leaves the control undescribed.
 */
function applyControlDescription(host, control) {
  if (!control || !('ariaDescribedByElements' in control)) return;
  const ids = (host.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
  const root = host.getRootNode();
  const refs = ids.map(id => root.getElementById?.(id)).filter(Boolean);
  control.ariaDescribedByElements = refs.length ? refs : null;
}

// ── Clicks Aimed at the Host ──
// The innermost target of the latest pointerdown anywhere in the document;
// tracked once, on first use.
let lastPressed = null;
let trackingPresses = false;

/**
 * For elements whose control is a native input or button inside the shadow
 * root: glk-checkbox, glk-radio, glk-toggle, glk-button. A click aimed at the
 * host itself — host.click(), or the click a <label> around the element or
 * naming it dispatches — reaches only the host. The control never saw it, so
 * nothing changed where a native checkbox toggles and a native button
 * submits. Such a click is handed to the control; the original is stopped, so
 * listeners see one click, the control's.
 *
 * A pointer press on the host's own empty box (the host is a block, the
 * control is narrower) also lands on the host. Chrome cannot tell it apart
 * from a label's click by the event, only by where the pointer went down; it
 * stays a no-op, as before. Returns the teardown.
 */
function forwardHostClicks(host, getField) {
  if (!trackingPresses && typeof window !== 'undefined') {
    trackingPresses = true;
    window.addEventListener('pointerdown', e => { lastPressed = e.composedPath()[0]; },
      { capture: true, passive: true });
  }
  const onClick = (e) => {
    if (e.composedPath()[0] !== host) return;           // from inside: the input had it
    if (e.isTrusted && lastPressed === host) return;     // a press on the empty box
    const field = getField();
    if (!field || field.disabled) return;
    e.stopImmediatePropagation();
    field.click();
  };
  host.addEventListener('click', onClick);
  return () => host.removeEventListener('click', onClick);
}

// ── Busy Controls ──
// busy (since 1.49.0, #127) on glk-toggle, glk-checkbox, glk-radio,
// glk-segmented, glk-select and glk-range, as on glk-button since 1.47.0: a
// control that saves by itself rests until the answer is there. From a
// disabled one the browser takes the focus and gives it to the page, for
// good, and dimmed it says "you cannot do this". A busy one keeps its focus
// and its colours, a ring turns in the part that shows its value — GlassKit's
// look for [aria-busy="true"] —, and what the user does to it changes nothing
// and sends no event. The page still sets its value: back to what it was,
// where saving failed. disabled wins where both are set.

/** Says on a native control that it works, and that a press does nothing. */
function markBusy(control, busy, resting = busy) {
  for (const [name, on] of [['aria-busy', busy], ['aria-disabled', resting]]) {
    if (on) control.setAttribute(name, 'true');
    else control.removeAttribute(name);
  }
}

/**
 * For the check controls: while held() says so, a press changes nothing.
 * The input's click is what every way to it ends in, a pointer, the label,
 * Space and click(); prevented, the browser takes the change back before any
 * event tells of it. Returns the teardown.
 */
function holdClicks(input, held) {
  const onClick = (e) => {
    if (!held()) return;
    e.preventDefault();
    e.stopPropagation();
  };
  input.addEventListener('click', onClick);
  return () => input.removeEventListener('click', onClick);
}

// ── Enter in a Field ──
// Enter in a native field sends its form. The fields of glk-input,
// glk-search, glk-checkbox, glk-radio and glk-toggle lie in a shadow root
// and have no form, so nothing happened there until 1.45.0 (#112).

// The types that send a form without a submit button, as long as there is
// one such field only. What Chrome, Safari and Firefox do, not the longer
// list of the HTML standard: a date field neither sends such a form nor
// counts in it. type is read from the field: a browser without a month
// picker says "text" for it, and treats it as text.
const LINE_TYPES = new Set(['text', 'search', 'tel', 'url', 'email', 'password', 'number']);
const enterFields = new WeakMap();   // host → the native field inside

const isLine = el => LINE_TYPES.has((el.localName === 'input' ? el : enterFields.get(el))?.type);

/**
 * What Enter in a field does natively: a click on the form's first submit
 * button, nothing if that one is disabled; without a submit button the form
 * is sent if the field is its only line of text.
 */
function submitImplicitly(form, host) {
  // Through the prototype: a control named "elements" or "requestSubmit"
  // hides the form's own.
  const { get } = Object.getOwnPropertyDescriptor(HTMLFormElement.prototype, 'elements');
  const controls = [...get.call(form)];
  // <input type="image"> submits as well, but is not among the elements.
  const images = [...form.getRootNode().querySelectorAll('input[type="image" i]')].filter(el => el.form === form);
  const [button] = [...controls.filter(el => el.type === 'submit'), ...images]
    .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
  if (button) {
    if (!button.matches(':disabled')) button.click();
  } else if (isLine(host) && controls.filter(isLine).length === 1) {
    HTMLFormElement.prototype.requestSubmit.call(form);
  }
}

/**
 * For elements around one native field: Enter in it sends the element's
 * form, as Enter in a native field does. Returns the teardown.
 *
 * It listens to keypress, as the browsers do for their own fields: none
 * follows a keydown that was prevented, nor the Enter that ends an IME's
 * composition. The form is sent once the event has bubbled, so
 * preventDefault() on it counts too, and after the change event the browser
 * sends on Enter. A page that sent the form itself on this key — the way
 * around the missing Enter until 1.45.0 — has sent it once: no second time.
 */
function submitOnEnter(host, field) {
  enterFields.set(host, field);
  let watched = null, sent = false;
  const onSubmit = () => { sent = true; };
  const watch = (form) => {
    sent = false;
    if (form === watched) return;
    watched?.removeEventListener('submit', onSubmit, true);
    form?.addEventListener('submit', onSubmit, true);
    watched = form;
  };
  const onKeyDown = (e) => { if (e.key === 'Enter') watch(host.form); };
  const onKeyPress = (e) => {
    if (e.key !== 'Enter' || e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return;
    const form = host.form;
    if (!form) return;
    setTimeout(() => {
      if (!e.defaultPrevented && !sent && host.form === form) submitImplicitly(form, host);
    });
  };
  field.addEventListener('keydown', onKeyDown);
  field.addEventListener('keypress', onKeyPress);
  return () => {
    watch(null);
    field.removeEventListener('keydown', onKeyDown);
    field.removeEventListener('keypress', onKeyPress);
  };
}

// ── Base Class ──

class GlkElement extends HTMLElement {

  /** Override in subclass to use inline-block display */
  static get displayInline() { return false; }

  /**
   * Optional CSSStyleSheet with component-specific host rules, adopted after
   * the shared sheets — or an array of them (since 1.36.0). Keeps
   * per-component selectors out of the shared sheet so an attribute like
   * [fill] only means something where it is documented.
   */
  static get hostStyles() { return null; }

  /**
   * Opt in when the component copies light-DOM children into its shadow tree.
   * A MutationObserver then calls projectLightDom() again whenever those
   * children change — their content and, since 1.28.0, their attributes — so
   * a framework that swaps them or only binds `disabled` keeps the rendered
   * element in step. Without it the copy is made once and silently goes stale.
   */
  static get observesLightDom() { return false; }

  /**
   * Turned on by elements built around one native field or button: focus()
   * on the host, autofocus, a click on the label text and a <label for>
   * outside all land in that control. An element with more than one
   * control leaves it off and hands focus() to its tab stop.
   */
  static get delegatesFocus() { return false; }

  static get observedAttributes() {
    return [];
  }

  constructor() {
    super();
    this._initialized = false;
    this._shadow = this.attachShadow({ mode: 'open', delegatesFocus: this.constructor.delegatesFocus });
    const displaySheet = this.constructor.displayInline ? inlineHostSheet : hostSheet;
    const sheets = [componentsSheet, displaySheet];
    const extra = this.constructor.hostStyles;
    if (extra) sheets.push(...[].concat(extra));
    this._shadow.adoptedStyleSheets = sheets;
  }

  connectedCallback() {
    if (!this._initialized) {
      // Before _initialized: setters that set attributes must not reach
      // onAttributeChanged yet — render() reads the attributes anyway.
      this._upgradeProperties();
      this._initialized = true;
      this._wordsSeen = wordsCount;

      // Create theme wrapper (display:contents makes it layout-transparent)
      this._wrapper = document.createElement('div');
      this._wrapper.className = 'glk-wrapper';
      this._wrapper.setAttribute('data-theme', getCurrentTheme());
      this._syncDensity(getCurrentDensity());
      this._syncSurface(getCurrentSurface());
      this._shadow.appendChild(this._wrapper);

      this.render();
      if (this.constructor.formAssociated) this._syncDisabled();
    } else {
      // Back in the document. While it was out, the observer did not reach
      // it, so a theme, density or surface switched in the meantime is
      // caught up here — the wrapper's data-theme also sets the color-scheme
      // of the native parts inside.
      this._syncTheme(getCurrentTheme());
      this._syncDensity(getCurrentDensity());
      this._syncSurface(getCurrentSurface());
      if (this._wordsSeen !== wordsCount) {
        this._wordsSeen = wordsCount;
        this._wordsChanged(true);
      }
    }

    // Everything below runs on every connect, not just the first. Moving an
    // element in the DOM disconnects and reconnects it, and disconnectedCallback
    // tears all of this down — without re-arming it here a moved element would
    // keep its markup but silently stop reacting.
    this.setupEvents();
    instances.add(this);

    if (this.constructor.observesLightDom) {
      this._lightDomObserver ??= new MutationObserver(records => this.projectLightDom(records));
      // Attributes too: the copies show them. Until 1.27.0 a modal action
      // that started disabled stayed disabled in its copy after the page
      // enabled it, and the dialog could not be confirmed. The elements'
      // own projectLightDom() compare a signature first, so a change
      // elsewhere in the content costs a string comparison.
      this._lightDomObserver.observe(this, {
        childList: true, subtree: true, characterData: true, attributes: true
      });
    }
  }

  /**
   * A property set on the element before its class was defined — markup a
   * framework fills before the bundle has loaded — lands on the instance
   * and hides the class's accessor: the setter never ran, and the value was
   * lost (a glk-select kept its first option, a glk-progress stayed at 0).
   * Such a value is taken off the instance and set again through the
   * setter, which keeps what it cannot apply before render().
   */
  _upgradeProperties() {
    for (const key of Object.keys(this)) {
      let proto = Object.getPrototypeOf(this);
      let setter = null;
      while (proto && proto !== HTMLElement.prototype) {
        const desc = Object.getOwnPropertyDescriptor(proto, key);
        if (desc) { setter = desc.set; break; }
        proto = Object.getPrototypeOf(proto);
      }
      if (!setter) continue;
      const value = this[key];
      delete this[key];
      this[key] = value;
    }
  }

  disconnectedCallback() {
    instances.delete(this);
    this._lightDomObserver?.disconnect();
    this.teardownEvents();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (!this._initialized) return;
    if (oldValue === newValue) return;
    this.onAttributeChanged(name, oldValue, newValue);
  }

  _syncTheme(theme) {
    if (this._wrapper) {
      this._wrapper.setAttribute('data-theme', theme);
    }
  }

  /** Mirrors data-density from <html>; without one there, the wrapper has none. */
  _syncDensity(density) {
    if (!this._wrapper) return;
    if (density) {
      this._wrapper.setAttribute('data-density', density);
    } else {
      this._wrapper.removeAttribute('data-density');
    }
  }

  /** Mirrors data-surface from <html> (since 1.24.0), like the density. */
  _syncSurface(surface) {
    if (!this._wrapper) return;
    if (surface) {
      this._wrapper.setAttribute('data-surface', surface);
    } else {
      this._wrapper.removeAttribute('data-surface');
    }
  }

  /**
   * One of the element's own words (since 1.45.0): its attribute, else the
   * page's word for the language around the element (setWords), else English.
   * key is a name in words.js, "close" or "pager.next".
   */
  _word(key, attr) {
    return (attr && this.getAttribute(attr)) || wordFor(key, this._language());
  }

  /** A whole group of them, "month" or "sort", as an object. */
  _wordGroup(group) { return groupFor(group, this._language()); }

  /** The language of the element's words, dates and figures. */
  _language() { return resolveLocale(this.getAttribute('locale'), this); }

  /**
   * Subclasses with words, dates or figures of their own override it to
   * write them again: the page set words, or — lang is true — the language
   * of <html> changed.
   */
  _wordsChanged(lang) {}

  /** Subclasses override to build inner DOM inside this._wrapper. */
  render() {}

  /** Subclasses override to attach event listeners. */
  setupEvents() {}

  /** Subclasses override to remove event listeners. */
  teardownEvents() {}

  /** Subclasses override to react to attribute changes. */
  onAttributeChanged(name, oldValue, newValue) {}

  /**
   * Subclasses that set observesLightDom override this to (re-)copy their
   * light-DOM children into the shadow tree. Runs on every change to those
   * children, so it has to be safe to call repeatedly.
   */
  projectLightDom() {}

  /**
   * Escape hatch: re-copy the light-DOM children now. The observer covers the
   * ordinary cases; this is for the ones it cannot see, so nobody has to reach
   * into element.shadowRoot.
   */
  refresh() { this.projectLightDom(); }

  /**
   * Form-associated elements only. Such an element is disabled by its own
   * `disabled` attribute or by a <fieldset disabled> around it: the browser
   * counts both — :disabled, left out of the form data — and calls
   * formDisabledCallback() on every change, also when the element moves into
   * or out of such a fieldset. The native controls sit in the shadow root,
   * out of every fieldset's reach, so the state is handed on to them through
   * applyDisabled(). Until 1.22.2 only the element's own attribute reached
   * them: inside a disabled fieldset every field stayed usable, and a submit
   * button sent the form.
   */
  get _actuallyDisabled() { return this.matches(':disabled'); }

  formDisabledCallback() {
    if (this._initialized) this._syncDisabled();
  }

  _syncDisabled() { this.applyDisabled(this._actuallyDisabled); }

  /** Form-associated subclasses override to disable their native controls. */
  applyDisabled(disabled) {}

  // ── Utility Methods ──

  /**
   * For elements whose heading arrives as `title`. That is also the global
   * HTML attribute, and a title on the host shows as a browser tooltip — the
   * sheet's heading floating over its form. So the value is read into
   * this._title and the attribute is taken off the host; a later
   * setAttribute('title') comes through attributeChangedCallback, is taken
   * the same way and removed again, and the element's `title` accessor
   * answers from this._title. The removal fires the callback with null,
   * which is ignored here — only an empty string clears the heading.
   * Returns whether a value was taken.
   */
  takeTitle(value = this.getAttribute('title')) {
    if (value === null) return false;
    this._title = value;
    this.removeAttribute('title');
    return true;
  }

  getBoolAttr(name) {
    return this.hasAttribute(name);
  }

  setBoolAttr(name, value) {
    if (value) {
      this.setAttribute(name, '');
    } else {
      this.removeAttribute(name);
    }
  }

  createElement(tag, classes = [], attrs = {}) {
    const el = document.createElement(tag);
    if (classes.length) el.classList.add(...classes);
    for (const [key, val] of Object.entries(attrs)) {
      el.setAttribute(key, val);
    }
    return el;
  }

  /**
   * Dispatch a bubbling, composed CustomEvent. With { cancelable: true } a
   * listener may call preventDefault(); the return value is false then.
   * { bubbles: false } (since 1.35.0) keeps the event at the element, as the
   * native close and toggle events do: the state events glk-open, glk-close
   * and glk-closed of an overlay, which a container around it must not take
   * for its own.
   */
  emit(eventName, detail = null, { cancelable = false, bubbles = true } = {}) {
    return this.dispatchEvent(new CustomEvent(eventName, {
      bubbles,
      composed: bubbles,
      cancelable,
      detail
    }));
  }
}

// ── Form-Associated Base Class ──

class GlkFormElement extends GlkElement {

  static formAssociated = true;

  // One native field inside, so focus goes there. The button groups
  // (glk-segmented, glk-calendar) turn this off again: their first button is
  // not the chosen one.
  static get delegatesFocus() { return true; }

  constructor() {
    super();
    this._internals = this.attachInternals();
  }

  /**
   * The place at the end of a field's label row (since 1.33.0), for a link
   * such as "Forgot password?": slot="label-end", after the field in the
   * shadow tree so the keyboard reaches it after the field, and drawn on
   * the label's line by GlassKit's .glass-input-group--label-end.
   */
  _labelEndPlace(group) {
    const place = this.createElement('span', ['glass-input-group__label-end'], { part: 'label-end', hidden: '' });
    const slot = this.createElement('slot', [], { name: 'label-end' });
    // The counter of glk-input and glk-textarea (since 1.37.0) shares the
    // place, after a slotted link: GlassKit's .glass-input-group__counter.
    const counter = this.createElement('span', ['glass-input-group__counter'], { id: 'counter', part: 'counter', hidden: '' });
    this._labelEnd = { place, slot, counter, group };
    slot.addEventListener('slotchange', () => this._applyLabelEnd());
    place.append(slot, counter);
    return place;
  }

  /** The label-end place shows while it holds a link or a counter. */
  _applyLabelEnd() {
    const { place, slot, counter, group } = this._labelEnd;
    const on = slot.assignedNodes().length > 0 || !counter.hidden;
    place.hidden = !on;
    group.classList.toggle('glass-input-group--label-end', on);
  }

  /**
   * counter (since 1.37.0): the length of the field's value, with its
   * maxlength "12/145", in the error colour past it — a value set by
   * script may be longer, the limit only stops typing. Part of the field's
   * description, so a screen reader reads it with the field.
   */
  _applyCounter(field) {
    const counter = this._labelEnd?.counter;
    if (!counter || !field) return;
    const on = this.getBoolAttr('counter');
    counter.hidden = !on;
    if (on) {
      const length = field.value.length, max = field.maxLength;
      counter.textContent = max >= 0 ? `${length}/${max}` : String(length);
      counter.classList.toggle('is-over', max >= 0 && length > max);
    }
    this._applyLabelEnd();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    super.attributeChangedCallback(name, oldValue, newValue);
    // required, min, pattern, type … all change what counts as valid.
    if (this._initialized) this.syncValidity();
  }

  /**
   * Straight to the native field, wherever the focus is (since 1.45.1). The
   * shadow root delegates the focus as well, for autofocus and a <label for>
   * outside, but host.focus() delegates nothing in Chromium and Firefox while
   * the focus is in the element already: on a button in one of its slots, a
   * link in its label row, its own reveal button (#114). The caret stays
   * where it was, as in a native field: delegated, Chromium selected all of
   * an input's text.
   */
  focus(options) {
    const field = this._focusField;
    if (field) field.focus(options);
    else super.focus(options);
  }

  /** The native field that focus() goes to: the one whose validity the element reports. */
  get _focusField() { return this._validityField; }

  // Reflects the attribute, as on a native control: a disabled fieldset
  // around the element disables it without changing this.
  get disabled() { return this.getBoolAttr('disabled'); }
  set disabled(v) { this.setBoolAttr('disabled', v); }

  /** Whether the element, one of those that know busy, holds back what the user does. */
  get _held() { return this.getBoolAttr('busy') && !this._actuallyDisabled; }

  _syncDisabled() {
    super._syncDisabled();
    // A disabled field is barred from validation; enabled again, it counts.
    this.syncValidity();
  }

  get form() { return this._internals.form; }
  get validationMessage() { return this._internals.validationMessage; }
  get validity() { return this._internals.validity; }
  get willValidate() { return this._internals.willValidate; }

  checkValidity() { return this._internals.checkValidity(); }
  reportValidity() { return this._internals.reportValidity(); }

  formResetCallback() {
    this.resetValue();
  }

  formStateRestoreCallback(state, mode) {
    this.restoreValue(state);
  }

  /** Subclasses override. */
  resetValue() {}
  restoreValue(state) {}

  setFormValue(value) {
    this._internals.setFormValue(value);
    this.syncValidity();
  }

  setValidity(flags, message, anchor) {
    this._internals.setValidity(flags, message, anchor);
  }

  /**
   * The native field whose constraint validation the host reports, or null.
   * Subclasses built around one field return it.
   */
  get _validityField() { return null; }

  /**
   * A form asks the host — checkValidity(), reportValidity(), submitting — and
   * the host knows nothing by itself, so the inner field's verdict is copied
   * over after everything that can change it: a value (every setFormValue
   * lands here), an attribute, a reset. The field is the anchor: the browser's
   * bubble points at it, and reportValidity() focuses it.
   */
  syncValidity() {
    const field = this._validityField;
    if (!field) return;
    const message = field.validationMessage;
    // A field barred from validation (disabled) can still carry flags, but
    // it has no message, and setValidity() refuses flags without one.
    if (!field.willValidate || field.validity.valid || !message) {
      this._internals.setValidity({});
    } else {
      this._internals.setValidity(field.validity, message, field);
    }
  }
}

export { CONTROL_NAME_ATTRS, GlkElement, GlkFormElement, applyControlDescription, applyControlName, checkControlSheet, fieldLabelSheet, forwardHostClicks, giveControlName, holdClicks, markBusy, namedControl, slotPointerRules, slottedControls, submitOnEnter };

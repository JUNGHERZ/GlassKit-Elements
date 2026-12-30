import { namedControl } from '../base.js';

// Panels that open over the page — <glk-tooltip>, <glk-menu>, <glk-popover>
// and the overflow of <glk-breadcrumbs> — sit in the top layer (the popover
// API) since 1.32.0: above every stacking context and outside every box
// that clips, where the popover used to be cut off by an overflow: hidden
// around it and, closed, still widened the page by its box. Their place is
// measured: next to the anchor on the asked side, flipped to the other side
// where the viewport leaves no room, shifted along the side to stay inside
// it, and kept there while the page scrolls or a size changes. Measured
// rather than CSS anchor positioning: the anchor often sits in the light
// DOM and the panel in a shadow root, where an anchor name does not reach.
//
// Clear of the safe areas (since 1.51.0): in a web app on the home screen
// the window begins behind the status bar, and a long menu that opened
// upwards lay with its first items under the clock. A panel that fits on
// neither side of its anchor stays in the window and lies over the anchor;
// before, its end was cut off. It still leaves with an anchor that scrolls
// away.
//
// Next to a point as well as next to an element (since 1.52.0): pointOn()
// is an anchor without a size, somewhere on an element, and goes along when
// that scrolls.

const EDGE = 8;   // distance kept from the viewport's edges

const OPPOSITE = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };
const SIDES = Object.keys(OPPOSITE);

// The panels open right now (since 1.36.0), so that a container can tell
// whether one of them lies inside it: a modeless <glk-sheet> leaves Escape
// to an open popover or menu in it, which closes first.
const openPanels = new Set();

/** The node's parent in the flat tree: its slot, its parent, or the shadow root's host. */
function flatParent(node) {
  return node.assignedSlot || node.parentNode || node.host || null;
}

/** Whether a panel opened by openPanel() is open inside container, through slots and shadow roots. */
function panelOpenWithin(container) {
  for (const panel of openPanels) {
    for (let node = flatParent(panel); node; node = flatParent(node)) {
      if (node === container) return true;
    }
  }
  return false;
}

/** A popover kind the browser knows, else "manual". */
function kindOf(panel, kind) {
  panel.popover = kind;
  if (panel.popover !== kind) panel.popover = 'manual';
  return panel.popover;
}

/** The element of an anchor: itself, or the one its point lies on. */
const elementOf = anchor => (anchor instanceof Element ? anchor : anchor.el);

/**
 * A point of the window as an anchor for openPanel(), held on to by the
 * element it lies on. Without y it is a line down the element: the panel
 * opens above or below it and leaves it in sight.
 */
function pointOn(el, x, y = null) {
  const at = el.getBoundingClientRect();
  const dx = x - at.left, dy = y === null ? 0 : y - at.top;
  return {
    el,
    get isConnected() { return el.isConnected; },
    getBoundingClientRect() {
      const now = el.getBoundingClientRect();
      return new DOMRect(now.left + dx, now.top + dy, 0, y === null ? now.height : 0);
    },
  };
}

/**
 * Where a panel goes. side: top, bottom, start or end (start and end follow
 * the anchor's writing direction); align: center, start or end along it.
 */
function position(panel, anchor, { side, align, offset }) {
  const a = anchor.getBoundingClientRect();
  const w = panel.offsetWidth, h = panel.offsetHeight;
  const vw = document.documentElement.clientWidth, vh = document.documentElement.clientHeight;
  const rtl = getComputedStyle(elementOf(anchor)).direction === 'rtl';
  // The larger of the two at each edge: the distance, or the safe area there.
  const own = getComputedStyle(panel);
  const edge = Object.fromEntries(SIDES.map(at => [at, Math.max(EDGE, parseFloat(own.getPropertyValue(`--glk-safe-${at}`)) || 0)]));
  let s = side === 'start' ? (rtl ? 'right' : 'left') : side === 'end' ? (rtl ? 'left' : 'right') : side;
  const room = {
    top: a.top - offset - edge.top,
    bottom: vh - a.bottom - offset - edge.bottom,
    left: a.left - offset - edge.left,
    right: vw - a.right - offset - edge.right,
  };
  const need = s === 'top' || s === 'bottom' ? h : w;
  if (room[s] < need && room[OPPOSITE[s]] > room[s]) s = OPPOSITE[s];

  const clamp = (v, size, from, to) => Math.max(from, Math.min(v, to - size));
  const seen = a.bottom > 0 && a.top < vh && a.right > 0 && a.left < vw;
  let x, y;
  if (s === 'top' || s === 'bottom') {
    y = s === 'top' ? a.top - offset - h : a.bottom + offset;
    const start = rtl ? a.right - w : a.left, end = rtl ? a.left : a.right - w;
    x = align === 'start' ? start : align === 'end' ? end : a.left + a.width / 2 - w / 2;
    x = clamp(x, w, edge.left, vw - edge.right);
    if (seen) y = clamp(y, h, edge.top, vh - edge.bottom);
  } else {
    x = s === 'left' ? a.left - offset - w : a.right + offset;
    y = align === 'start' ? a.top : align === 'end' ? a.bottom - h : a.top + a.height / 2 - h / 2;
    y = clamp(y, h, edge.top, vh - edge.bottom);
    if (seen) x = clamp(x, w, edge.left, vw - edge.right);
  }
  panel.style.left = `${Math.round(x)}px`;
  panel.style.top = `${Math.round(y)}px`;
  panel.dataset.side = s;
  // Where the anchor is, seen from the panel: a menu grows from there.
  const within = (v, size) => `${Math.round(Math.max(0, Math.min(v, size)))}px`;
  panel.style.setProperty('--gl-float-origin', s === 'top' || s === 'bottom'
    ? `${within(a.left + a.width / 2 - x, w)} ${s === 'top' ? '100%' : '0%'}`
    : `${s === 'left' ? '100%' : '0%'} ${within(a.top + a.height / 2 - y, h)}`);
}

/**
 * Shows panel in the top layer next to anchor and keeps it there while it
 * is open: on every scroll, a resize, and a size change of either. kind is
 * the popover type ("manual", or "hint" for a tooltip, where the browser
 * knows it). Returns { update(), close() }; close() hides the panel and
 * stops following.
 */
function openPanel(panel, anchor, { side = 'bottom', align = 'center', offset = 8, kind = 'manual' } = {}) {
  if (panel.popover !== kind) kindOf(panel, kind);
  for (const at of SIDES) panel.style.setProperty(`--glk-safe-${at}`, `env(safe-area-inset-${at}, 0px)`);
  if (!panel.matches(':popover-open')) panel.showPopover();
  let frame = 0;
  const place = () => {
    if (openPanels.has(panel) && panel.isConnected && anchor.isConnected) position(panel, anchor, { side, align, offset });
  };
  const update = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(place);
  };
  position(panel, anchor, { side, align, offset });
  // A menu that comes into the page open is measured before its button is
  // built, and lay elsewhere for one frame (since 1.52.0, #135): once more
  // when the page's turn is over, and right before the first paint.
  queueMicrotask(place);
  update();
  const ro = new ResizeObserver(update);
  ro.observe(panel);
  ro.observe(elementOf(anchor));
  window.addEventListener('scroll', update, { capture: true, passive: true });
  window.addEventListener('resize', update, { passive: true });
  openPanels.add(panel);
  return {
    update,
    close() {
      openPanels.delete(panel);
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener('scroll', update, { capture: true });
      window.removeEventListener('resize', update);
      if (panel.matches(':popover-open')) panel.hidePopover();
    },
  };
}

/**
 * Waits until a panel has left: what it does on its way out, its own
 * transitions and animations, a moment later at the latest. At once where
 * nothing moves.
 */
async function hasLeft(panel) {
  const motions = document.hidden ? [] : panel.getAnimations?.() ?? [];
  if (!motions.length) return;
  let clock = 0;
  await Promise.race([
    Promise.allSettled(motions.map(motion => motion.finished)),
    new Promise(done => { clock = setTimeout(done, 800); }),
  ]);
  clearTimeout(clock);
}

/**
 * Tells when the focus goes into a frame outside of host (since 1.52.0,
 * #135): a click in there reaches no listener of the page, and neither does
 * Escape afterwards, so a menu stayed open. Another window in front is
 * something else, and closes nothing. Firefox does not always say that the
 * page has lost the focus, so it is asked as well. Returns what ends it.
 */
function onFrameFocus(host, done) {
  const active = () => {
    let el = document.activeElement;
    while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
    return el;
  };
  const before = active();
  const look = lost => {
    const el = active();
    if (!['iframe', 'frame', 'object', 'embed'].includes(el?.localName) || (el === before && !lost)) return;
    for (let node = el; node; node = flatParent(node)) if (node === host) return;
    done();
  };
  const onBlur = () => setTimeout(() => look(true));   // the focus arrives after the event
  window.addEventListener('blur', onBlur);
  const clock = setInterval(() => look(false), 250);
  return () => {
    window.removeEventListener('blur', onBlur);
    clearInterval(clock);
  };
}

/**
 * The element that takes the focus for a trigger: the trigger itself, or
 * where it is an element with its own shadow root (<glk-button>, <glk-pill>,
 * <glk-tab-item>), the first focusable element in there. An element that
 * names a control of its own gives that one (since 1.44.1): the text field
 * of <glk-chip-field>, not the remove button of its first chip.
 */
function focusTarget(trigger) {
  const named = namedControl(trigger);
  if (named) return named;
  const inner = trigger?.shadowRoot?.querySelector('button, a[href], input, select, textarea, [tabindex]');
  return inner || trigger;
}

/**
 * The behaviour of a tooltip, for <glk-tooltip> and the items of a rail:
 * shown on hover after delay(), on keyboard focus at once, and by touch on
 * a long press (500 ms) while the finger rests, a moment longer after it
 * lifts — a tap never shows it and is never held up. Hidden when the
 * pointer leaves the control and the tooltip (it may move onto the tooltip,
 * WCAG 1.4.13), on blur, on a press, and on Escape without moving the
 * focus. Returns { show(), hide(), destroy() }.
 */
function tooltipBehaviour(trigger, panel, { side = () => 'top', delay = () => 400, offset = () => 8, anchor = () => focusTarget(trigger), onChange } = {}) {
  // A popover from the start: closed, the browser keeps it out of the page.
  kindOf(panel, 'hint');
  let showTimer = 0, hideTimer = 0, pressTimer = 0, handle = null, press = null;
  const clear = () => { clearTimeout(showTimer); clearTimeout(hideTimer); clearTimeout(pressTimer); };
  const onKey = e => {
    if (e.key !== 'Escape' || !handle) return;
    e.preventDefault();
    e.stopPropagation();                  // a dialog around stays open
    hide();
  };
  const show = () => {
    clear();
    if (handle || !trigger.isConnected) return;
    handle = openPanel(panel, anchor() || trigger, { side: side(), align: 'center', offset: offset(), kind: 'hint' });
    document.addEventListener('keydown', onKey, true);
    onChange?.(true);
  };
  const hide = () => {
    clear();
    if (!handle) return;
    handle.close();
    handle = null;
    document.removeEventListener('keydown', onKey, true);
    onChange?.(false);
  };
  const enter = e => {
    if (e.pointerType === 'touch') return;
    clearTimeout(hideTimer);
    if (!handle) { clearTimeout(showTimer); showTimer = setTimeout(show, delay()); }
  };
  const leave = e => {
    if (e.pointerType === 'touch') return;
    clearTimeout(showTimer);
    clearTimeout(hideTimer);
    hideTimer = setTimeout(hide, 120);
  };
  const focusIn = e => { if (e.composedPath()[0]?.matches?.(':focus-visible')) show(); };
  const down = e => {
    if (e.pointerType !== 'touch') { hide(); return; }
    press = { x: e.clientX, y: e.clientY };
    clearTimeout(pressTimer);
    pressTimer = setTimeout(show, 500);
  };
  const move = e => {
    if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 10) { clearTimeout(pressTimer); press = null; }
  };
  const up = e => {
    if (e.pointerType !== 'touch') return;
    clearTimeout(pressTimer);
    press = null;
    if (handle) { clearTimeout(hideTimer); hideTimer = setTimeout(hide, 1500); }
  };
  trigger.addEventListener('pointerenter', enter);
  trigger.addEventListener('pointerleave', leave);
  panel.addEventListener('pointerenter', enter);
  panel.addEventListener('pointerleave', leave);
  trigger.addEventListener('focusin', focusIn);
  trigger.addEventListener('focusout', hide);
  trigger.addEventListener('pointerdown', down);
  trigger.addEventListener('pointermove', move);
  trigger.addEventListener('pointerup', up);
  trigger.addEventListener('pointercancel', up);
  return {
    show, hide,
    get open() { return Boolean(handle); },
    destroy() {
      hide();
      trigger.removeEventListener('pointerenter', enter);
      trigger.removeEventListener('pointerleave', leave);
      panel.removeEventListener('pointerenter', enter);
      panel.removeEventListener('pointerleave', leave);
      trigger.removeEventListener('focusin', focusIn);
      trigger.removeEventListener('focusout', hide);
      trigger.removeEventListener('pointerdown', down);
      trigger.removeEventListener('pointermove', move);
      trigger.removeEventListener('pointerup', up);
      trigger.removeEventListener('pointercancel', up);
    },
  };
}

export { onFrameFocus as a, panelOpenWithin as b, focusTarget as f, hasLeft as h, openPanel as o, pointOn as p, tooltipBehaviour as t };

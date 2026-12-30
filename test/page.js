// What the tests use inside swipe.html. A plain script: all of it is global.

const ICONS = {
  archive: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
};
const ACTIONS = `<glk-swipe-action slot="start" value="archive" label="Archive" tone="success">${ICONS.archive}</glk-swipe-action>`
  + `<glk-swipe-action slot="end" value="delete" label="Delete" tone="error">${ICONS.trash}</glk-swipe-action>`;

const $ = id => document.getElementById(id);
const sleep = ms => new Promise(done => setTimeout(done, ms));

/** Waits until something is so, 3s at most; the check that follows says what was wrong. */
async function until(so, ms = 3000) {
  const end = performance.now() + ms;
  while (!so() && performance.now() < end) await sleep(15);
}

// ── What the page heard ──
const heard = [];
/** The events and clicks since somebody last asked: ["glk-swipe list-1 start archive"]. */
const said = () => heard.splice(0);
/** Waits until the page has heard something that begins like this. */
const hears = start => until(() => heard.some(line => line.startsWith(start)));

for (const type of ['glk-swipe', 'glk-swiped', 'glk-click', 'glk-select', 'glk-sort-start', 'glk-sort']) {
  document.addEventListener(type, ({ target, detail }) => {
    heard.push([type, (detail?.item ?? target).id, detail?.side, detail?.value].filter(Boolean).join(' '));
  });
}
document.addEventListener('click', e => {
  heard.push(`click ${e.target.id || e.target.localName}`);
  if (e.target.closest('a')) e.preventDefault();
});

// ── What a row looks like ──
const part = (id, name) => $(id).shadowRoot.querySelector(`.glass-swipe${name}`);
/** Where the row stands and what has come to light beside it. */
function look(id) {
  const box = part(id, '__action');
  const has = name => box.classList.contains(name);
  return {
    x: parseFloat(part(id, '__row')?.style.translate) || 0,
    height: $(id).offsetHeight,
    active: Boolean(part(id, '.is-active')),
    field: box && {
      side: has('glass-swipe__action--start') ? 'start' : 'end',
      tone: ['primary', 'success', 'warning', 'error', 'info'].find(tone => has(`glass-swipe__action--${tone}`)),
      ready: has('is-ready'),
      wide: has('is-wide'),
      label: box.textContent,
      word: Number(getComputedStyle(box.querySelector('.glass-swipe__label')).opacity),
    },
  };
}
/** Waits until the row lies in its place again, at its full height. */
const rests = id => until(() => !look(id).active && !$(id).getAnimations().length && $(id).offsetHeight > 40);
const menuOf = id => $(id).shadowRoot.querySelector('glk-menu');

// ── The finger ──
/** The innermost element at a point, through shadow roots. */
function deepest(x, y) {
  let el = document.elementFromPoint(x, y);
  for (let inner; (inner = el?.shadowRoot?.elementFromPoint(x, y)) && inner !== el;) el = inner;
  return el;
}

/** A finger as pointer events, the same in every browser. swipe-touch.spec.js has a real one. */
class Finger {
  constructor(el, x, y, init) {
    Object.assign(this, { el, x, y, init });
    this.send('pointerdown');
  }

  send(type) {
    this.el.dispatchEvent(new PointerEvent(type, {
      bubbles: true, composed: true, cancelable: true, clientX: this.x, clientY: this.y,
      pointerId: 7, pointerType: 'touch', isPrimary: true, button: type === 'pointermove' ? -1 : 0, buttons: 1, ...this.init,
    }));
  }

  move(dx, dy = 0, steps = 10) {
    for (let i = 0; i < steps; i += 1) {
      this.x += dx / steps;
      this.y += dy / steps;
      this.send('pointermove');
    }
    return this;
  }

  lift(type = 'pointerup') { this.send(type); }
}

/**
 * A finger lands on a row: in its middle, at another part of its width (at),
 * at a place in the window (x) or on something in it (on).
 */
function touch(id, { at = 0.5, x, on, ...init } = {}) {
  const row = (on ?? $(id));
  const seen = row.getBoundingClientRect();
  if (seen.top < 0 || seen.bottom > innerHeight) row.scrollIntoView({ block: 'center' });
  const box = row.getBoundingClientRect();
  const [left, top] = [x ?? box.left + box.width * at, box.top + box.height / 2];
  return new Finger(on ?? deepest(left, top), left, top, init);
}

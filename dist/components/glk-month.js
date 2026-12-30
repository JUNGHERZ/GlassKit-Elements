import { GlkElement } from './base.js';
import { o as openPanel, a as onFrameFocus } from './shared/overlay-Dck7iRK4.js';
import { p as parseIso, i as isoDate, a as parseJsonObject, d as dateFormat, f as formatters, r as resolveWeekStart, b as addDays, w as weekdayIndex, g as gridStart, c as weekdayShort, e as isoMonth, h as addMonths, j as isMonth } from './shared/dates-BpVj78Wi.js';
import { s as setText, p as patch, k as keyed } from './shared/patch-DwCYIpay.js';
import { resolveLocale } from './words.js';
import './glk-segmented.js';
import '@jungherz-de/glasskit/glasskit-styles.js';
import './shared/reveal-CjjzoxTa.js';
import './shared/glasskit-droplet-Dt4YZHNN.js';
import './glk-menu.js';
import './glk-menu-item.js';

// A month of records (since 1.44.0): tickets by their due date, orders by
// the day they ship, laid out by day — a view, not a picker. GlassKit's
// .glass-month: a head with the month switch, "Today" and a view switch,
// then six weeks of days, each with a few items and "+2" when more lie on
// it; today marked, the days of the months around it dimmed. The same
// month, locale, week-start and today as <glk-calendar>, and the same date
// code (src/dates.js).
//
// The records come as items, keyed by day — {"2026-11-05": [{id, label,
// tone?, href?}]} — or as an array of records with a date each. An item
// with href is a link, else a button; tone is primary, success, warning,
// error, info or any CSS colour, the dot and the tint of its pill
// (GlassKit's --gl-month-item-tone). A day shows max-items of them (2),
// then a button "+2", named "2 more on 5 November", that opens all of them
// in a popover — GlassKit's .glass-popover, placed as <glk-popover> places
// itself — unless a listener of glk-more cancels it. Children with
// slot="2026-11-05" are the page's own markup for that day, after its
// items, each counted as an item.
//
// The grid is a role="grid": the weekday row of columnheaders, then one
// row per week of gridcells named "Thursday, 5 November, 4 items" — "…,
// next month" on a day of the month after —, today with
// aria-current="date". One tab stop: the arrows move by a day or a week,
// Home and End to the week's ends, PageUp and PageDown by a month; past the
// month's edge the next one shows and glk-month says so. Enter (or F2)
// moves into the day's items, Tab goes through them, Escape (or F2) goes
// back to the day. Enter on a day without items, Space on any day, and a
// click on its free space emit glk-day. A link in a day's slot with
// tabindex="-1" joins its items.
//
// view="week" shows the week of the focused day, the weekday beside each
// number and all items. Narrower than list-below (640, in px; 0 turns it
// off) — the element's own width, measured — the days stand one below the
// other: the days of the month with items, and today; in the week view all
// seven. "+2" is not needed there.
//
// Attributes: month (YYYY-MM; default the month of today), view (month |
//             week), today (YYYY-MM-DD; default the real day), items (JSON,
//             as above), max-items (2), locale (default the page's
//             language, else the browser's), week-start (0 = Sunday … 6 =
//             Saturday; default from the locale), label (the grid's name;
//             default the month's), labels (JSON: the element's words, by
//             key — prev, next, prevWeek, nextWeek, today, view, month,
//             week, more ("{count} more on {date}"), items ("{count}
//             items"), item ("1 item"), none ("no items"), before
//             ("previous month"), after ("next month") — English by
//             default), list-below, switch-hidden (no Month | Week switch),
//             bare (no glass of its own, inside a card)
// Properties: month, view, today, items (an object or an array), maxItems,
//             locale, label, labels, listBelow, switchHidden, bare;
//             listed (read-only: laid out as a list now)
// Methods:    focus() — the day that is the tab stop
// Slots:      meta (a muted line in the head: "by due date"), head-actions
//             (controls before the view switch), foot (a line under the
//             grid), empty (shown instead of the grid while it holds
//             something: a <glk-empty>), YYYY-MM-DD (a day's own markup)
// Events:     glk-day { date } — a click on a day's free space, Enter or
//             Space; glk-item { date, id, item } — an item chosen, cancelable
//             (a link then does not navigate); glk-more { date } — "+n",
//             cancelable (no popover then); glk-month { month, from, to } —
//             the user moved to another month, from and to the first and
//             last day of its six weeks; glk-view { view } — the user
//             switched the view. Changes made by the page emit nothing.
// Parts:      month, head, prev, next, title, today, meta, head-actions,
//             switch, grid, foot, empty, popover

const CHEVRON_LEFT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
const CHEVRON_RIGHT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const TONES = ['primary', 'success', 'warning', 'error', 'info'];
// What the element moves in and out of the tab order inside a day: its
// items and "+n"; of the page's markup what it gave tabindex="-1".
const OWN = '.glass-month__item, .glass-month__more';

const colors = new Map();
/** A CSS colour for a tone that is no GlassKit tone, checked once. */
function isColor(value) {
  if (typeof value !== 'string' || !value) return false;
  if (!colors.has(value)) colors.set(value, typeof CSS !== 'undefined' && CSS.supports('color', value));
  return colors.get(value);
}

function parseJson(text) {
  try { return JSON.parse(text); } catch { return null; }
}

/** The records by day: an object keyed by "YYYY-MM-DD", or an array of records with a date each. */
function byDay(data) {
  const map = new Map();
  const add = (date, rec) => {
    if (!DAY.test(date) || !rec || typeof rec !== 'object') return;
    let list = map.get(date);
    if (!list) map.set(date, list = []);
    list.push(rec);
  };
  if (Array.isArray(data)) {
    for (const rec of data) add(String(rec?.date ?? ''), rec);
  } else if (data && typeof data === 'object') {
    for (const [date, list] of Object.entries(data)) for (const rec of [].concat(list ?? [])) add(date, rec);
  }
  return map;
}

const labelOf = rec => String(rec.label ?? rec.id ?? '');

/** The node's parent in the flat tree: its slot, its parent, or the shadow root's host. */
const flatParent = n => n.assignedSlot || n.parentNode || n.host || null;

class GlkMonth extends GlkElement {
  static get observedAttributes() {
    return ['month', 'view', 'today', 'items', 'max-items', 'locale', 'week-start', 'label', 'labels', 'list-below', 'switch-hidden', 'bare'];
  }

  render() {
    this._root = this.createElement('div', ['glass-month'], { part: 'month' });
    const head = this.createElement('div', ['glass-month__head'], { part: 'head' });
    this._prev = this.createElement('button', ['glass-month__nav'], { type: 'button', part: 'prev' });
    this._prev.innerHTML = CHEVRON_LEFT;
    this._next = this.createElement('button', ['glass-month__nav'], { type: 'button', part: 'next' });
    this._next.innerHTML = CHEVRON_RIGHT;
    this._title = this.createElement('div', ['glass-month__title'], { part: 'title', 'aria-live': 'polite' });
    this._todayBtn = this.createElement('button', ['glass-month__today'], { type: 'button', part: 'today' });
    this._places = {};
    const end = this.createElement('div', ['glass-month__end']);
    this._switch = this.createElement('glk-segmented', [], { part: 'switch', size: 'sm' });
    end.append(this._place('head-actions', 'glass-month__head-actions'), this._switch);
    head.append(this._prev, this._next, this._title, this._todayBtn, this._place('meta', 'glass-month__meta'), end);
    this._grid = this.createElement('div', ['glass-month__grid'], { role: 'grid', part: 'grid' });
    this._root.append(head, this._grid, this._place('empty', 'glass-month__empty'), this._place('foot', 'glass-month__foot'));
    // The element's width, measured on a box of no height: the list changes
    // the height, and an observer of the element itself would see its own
    // change (as <glk-list stack-below>).
    this._probe = this.createElement('div', [], { 'aria-hidden': 'true', style: 'height:0;overflow:hidden' });
    this._wrapper.append(this._probe, this._root);
    this._data ??= parseJson(this.getAttribute('items'));
    this._byDay = byDay(this._data);
    this._listed = this._measure(false);
    this._applyFlags();
    this._build();
    this._applyPlaces();
  }

  /** A place in the head or under the grid, hidden while its slot holds nothing. */
  _place(name, cls) {
    const el = this.createElement('div', [cls], { part: name, hidden: '' });
    el.appendChild(this.createElement('slot', [], { name }));
    this._places[name] = el;
    return el;
  }

  _applyPlaces() {
    for (const [name, el] of Object.entries(this._places)) {
      const on = el.firstChild.assignedElements().some(n => !n.hidden);
      if (el.hidden === on) el.hidden = !on;
    }
    // The empty state stands in for the grid.
    this._grid.hidden = !this._places.empty.hidden;
  }

  _applyFlags() {
    this._root.classList.toggle('glass-month--bare', this.bare);
    this._switch.hidden = this.switchHidden;
  }

  get _todayIso() {
    const t = this.getAttribute('today');
    return t && DAY.test(t) && parseIso(t) ? t : isoDate(new Date());
  }

  get _labels() {
    const own = parseJsonObject(this.getAttribute('labels'));
    return Object.fromEntries(Object.entries({ ...this._wordGroup('month'), ...own }).map(([key, text]) => [key, String(text)]));
  }

  /** The children with slot="YYYY-MM-DD", by day. */
  _slotted() {
    const map = new Map();
    for (const child of this.children) {
      const name = child.getAttribute('slot');
      if (!name || !DAY.test(name) || child.hidden) continue;
      map.set(name, (map.get(name) ?? 0) + 1);
    }
    return map;
  }

  /** Lays out the head and the days of the month or the week; again after every change. */
  _build() {
    if (!this._grid) return;
    this._closeMore(false);
    const refocus = Boolean(this._focused());
    this._leave();
    const locale = resolveLocale(this.getAttribute('locale'), this);
    const L = this._labels;
    const f = {
      short: formatters(locale),
      name: dateFormat(locale, { weekday: 'long', day: 'numeric', month: 'long' }),
      dayMonth: dateFormat(locale, { day: 'numeric', month: 'short' }),
      dayMonthLong: dateFormat(locale, { day: 'numeric', month: 'long' }),
      listDay: dateFormat(locale, { weekday: 'short', day: 'numeric', month: 'short' }),
      weekday: dateFormat(locale, { weekday: 'long' }),
      title: dateFormat(locale, { month: 'long', year: 'numeric' }),
    };
    this._f = f;
    this._weekStart = resolveWeekStart(this.getAttribute('week-start'), locale);
    const month = this.month, first = parseIso(month), today = this._todayIso;
    if (!this._focus || !this._focus.startsWith(month)) this._focus = today.startsWith(month) ? today : `${month}-01`;
    const week = this.view === 'week', listed = this._listed;
    const focus = parseIso(this._focus);
    const start = week ? addDays(focus, -weekdayIndex(focus, this._weekStart)) : gridStart(month, this._weekStart);
    const count = week ? 7 : 42;
    this._root.classList.toggle('glass-month--week', week);
    this._root.classList.toggle('glass-month--list', listed);

    // The head.
    const title = week ? f.title.formatRange(start, addDays(start, 6)) : f.title.format(first);
    if (this._title.textContent !== title) this._title.textContent = title;
    this._prev.setAttribute('aria-label', week ? L.prevWeek : L.prev);
    this._next.setAttribute('aria-label', week ? L.nextWeek : L.next);
    setText(this._todayBtn, L.today);
    const options = JSON.stringify([{ value: 'month', label: L.month }, { value: 'week', label: L.week }]);
    if (this._switch.getAttribute('options') !== options) this._switch.setAttribute('options', options);
    this._switch.setAttribute('value', this.view);
    this._switch.setAttribute('label', L.view);
    this._grid.setAttribute('aria-label', this.getAttribute('label') || title);

    // The weekday row, then the weeks.
    const headRow = this.createElement('div', ['glass-month__week', 'glass-month__week--head'], { role: 'row' });
    for (let i = 0; i < 7; i += 1) {
      const d = addDays(start, i);
      const wd = this.createElement('div', ['glass-month__weekday'], { role: 'columnheader', 'aria-label': f.weekday.format(d) });
      wd.textContent = weekdayShort(f.short, d);
      headRow.appendChild(wd);
    }
    const ctx = { month, first, today, week, listed, L, f, max: this.maxItems, slotted: this._slotted() };
    const rows = [headRow];
    for (let w = 0; w < count / 7; w += 1) {
      const row = this.createElement('div', ['glass-month__week'], { role: 'row' });
      for (let d = 0; d < 7; d += 1) row.appendChild(this._cell(addDays(start, w * 7 + d), ctx));
      rows.push(row);
    }
    // A day and an item that stay keep their node, and with it a press that
    // began on them (#123).
    patch(this._grid, rows);
    if (listed && !week) this._hideUnlisted(month, today);
    this._setTabStop(this._stopNear(this._focus, this._dir ?? 1));
    this._dir = null;
    this._drawn = this._signature();
    if (!refocus) return;
    // Inside its day the focus stays, on an item or on the page's own that stayed.
    const at = this._focused();
    if (at && at !== this._stop && this._cellOf(at) === this._stop) this._enter(this._stop, false);
    else this._stop?.focus();
  }

  /** What the days are drawn from, as text; the records' other fields are the page's. */
  _signature() {
    const days = [...this._byDay].map(([day, recs]) => [day, ...recs.map(r => [r.id, labelOf(r), r.href, r.tone].map(String))]);
    return JSON.stringify([this._todayIso, this.locale, days]);
  }

  /** One day: its number, its items up to max-items, the page's markup, "+n". */
  _cell(date, { month, first, today, week, listed, L, f, max, slotted }) {
    const iso = isoDate(date);
    const cell = keyed(document.createElement('div'), iso);
    const other = !week && !iso.startsWith(month);
    cell.className = `glass-month__day${other ? ' glass-month__day--other' : ''}${iso === today ? ' glass-month__day--today' : ''}`;
    cell.setAttribute('role', 'gridcell');
    cell.tabIndex = -1;
    cell.dataset.date = iso;
    if (iso === today) cell.setAttribute('aria-current', 'date');
    const num = document.createElement('span');
    num.className = 'glass-month__num';
    num.setAttribute('aria-hidden', 'true');
    const day = date.getDate();
    num.textContent = listed ? f.listDay.format(date)
      : week ? `${weekdayShort(f.short, date)} ${day === 1 ? f.dayMonth.format(date) : day}`
        : day === 1 ? f.dayMonth.format(date) : String(day);
    cell.appendChild(num);
    const recs = this._byDay.get(iso) ?? [];
    const shown = week || listed ? recs.length : Math.min(recs.length, max);
    for (let i = 0; i < shown; i += 1) cell.appendChild(this._item(recs[i], iso, i, -1));
    const own = slotted.get(iso) ?? 0;
    if (own) cell.appendChild(this.createElement('slot', [], { name: iso }));
    if (shown < recs.length) {
      const n = recs.length - shown;
      const more = this.createElement('button', ['glass-month__more'], {
        type: 'button', tabindex: '-1', 'aria-expanded': 'false',
        'aria-label': L.more.replace('{count}', n).replace('{date}', f.dayMonthLong.format(date)),
      });
      more.textContent = `+${n}`;
      cell.appendChild(more);
    }
    const total = recs.length + own;
    cell.dataset.count = total;
    const said = total === 0 ? L.none : total === 1 ? L.item : L.items.replace('{count}', total);
    cell.setAttribute('aria-label', `${f.name.format(date)}${other ? `, ${date < first ? L.before : L.after}` : ''}, ${said}`);
    return cell;
  }

  /** An item: a link with href, else a button, in its tone. */
  _item(rec, iso, index, tabIndex) {
    const href = typeof rec.href === 'string' && rec.href ? rec.href : null;
    const item = keyed(document.createElement(href ? 'a' : 'button'), `item ${rec.id ?? labelOf(rec)}`);
    item.className = 'glass-month__item';
    if (href) item.href = href;
    else item.type = 'button';
    // Explicit either way: Safari's Tab passes over links and buttons without one.
    item.tabIndex = tabIndex;
    item.dataset.date = iso;
    item.dataset.index = index;
    item.textContent = labelOf(rec);
    if (TONES.includes(rec.tone)) item.classList.add(`glass-month__item--${rec.tone}`);
    else if (isColor(rec.tone)) item.style.setProperty('--gl-month-item-tone', rec.tone);
    return item;
  }

  /** As a list, the month shows its days with items, and today; one day at least. */
  _hideUnlisted(month, today) {
    const cells = this._cells();
    const listed = c => c.dataset.date.startsWith(month) && (c.dataset.count !== '0' || c.dataset.date === today);
    let any = false;
    for (const cell of cells) { cell.hidden = !listed(cell); any ||= !cell.hidden; }
    if (!any) this._cellFor(`${month}-01`).hidden = false;
    for (const row of this._grid.children) {
      if (!row.classList.contains('glass-month__week--head')) row.hidden = [...row.children].every(c => c.hidden);
    }
  }

  _cells() { return [...this._grid.querySelectorAll('.glass-month__day')]; }
  _shownCells() { return this._cells().filter(c => !c.hidden); }
  _cellFor(iso) { return this._grid.querySelector(`.glass-month__day[data-date="${iso}"]`); }

  /** The shown day at iso, else the nearest one in direction dir, else in the other. */
  _stopNear(iso, dir) {
    const cell = this._cellFor(iso);
    if (cell && !cell.hidden) return cell;
    const shown = this._shownCells();
    const after = shown.find(c => c.dataset.date > iso), before = shown.findLast(c => c.dataset.date < iso);
    return (dir < 0 ? before ?? after : after ?? before) ?? shown[0] ?? null;
  }

  _setTabStop(cell) {
    if (!cell) return;
    if (this._stop && this._stop !== cell) this._stop.tabIndex = -1;
    cell.tabIndex = 0;
    this._stop = cell;
    this._focus = cell.dataset.date;
  }

  // ── Moving ──

  /** The user goes to another month: the attribute rebuilds, glk-month says so. */
  _show(month) {
    this.month = month;
    const from = gridStart(month, this._weekStart);
    this.emit('glk-month', { month, from: isoDate(from), to: isoDate(addDays(from, 41)) });
  }

  /** The focus goes to a day; another month or week shows first where it lies outside. */
  _moveTo(date, focus = true) {
    const iso = isoDate(date);
    const dir = iso < (this._focus ?? iso) ? -1 : 1;
    this._focus = iso;
    this._dir = dir;
    const month = isoMonth(date);
    if (month !== this.month) this._show(month);
    else if (this.view === 'week' && !this._cellFor(iso)) this._build();
    this._dir = null;
    this._setTabStop(this._stopNear(iso, dir));
    if (focus) this._stop?.focus();
  }

  /** The arrows of the head: a month, or in the week view a week. */
  _step(delta) {
    if (this.view === 'week') {
      this._moveTo(addDays(parseIso(this._focus), delta * 7), false);
      return;
    }
    this._focus = null;
    this._show(isoMonth(addMonths(parseIso(`${this.month}-01`), delta)));
  }

  _goToday() {
    const today = this._todayIso;
    this._focus = today;
    if (isoMonth(parseIso(today)) !== this.month) this._show(isoMonth(parseIso(today)));
    else this._build();
  }

  /** The day before or after a shown cell, as the list shows them; past its ends the next month's. */
  _listStep(cell, step) {
    const shown = this._shownCells();
    const at = shown.indexOf(cell) + step;
    if (at >= 0 && at < shown.length) return parseIso(shown[at].dataset.date);
    const d = parseIso(cell.dataset.date);
    if (this.view === 'week') return addDays(d, step);
    return step < 0 ? new Date(d.getFullYear(), d.getMonth(), 0) : new Date(d.getFullYear(), d.getMonth() + 1, 1);
  }

  // ── Inside a day ──

  /** What the keyboard reaches in a day once Enter moved into it, in order. */
  _focusables(cell) {
    const list = [];
    for (const node of cell.children) {
      if (node.matches(OWN)) list.push(node);
      else if (node.localName === 'slot') {
        for (const el of node.assignedElements()) {
          for (const n of [el, ...el.querySelectorAll('[tabindex="-1"]')]) {
            if (n.getAttribute('tabindex') === '-1' && !n.hidden) list.push(n);
          }
        }
      }
    }
    return list;
  }

  _enter(cell, focusFirst = true) {
    if (this._inside?.cell === cell) return true;
    const els = this._focusables(cell);
    if (!els.length) return false;
    this._leave();
    for (const el of els) el.tabIndex = 0;
    this._inside = { cell, els };
    if (focusFirst) els[0].focus();
    return true;
  }

  _leave() {
    if (!this._inside) return;
    for (const el of this._inside.els) if (el.isConnected) el.tabIndex = -1;
    this._inside = null;
  }

  /** The day a node lies in, through slots; null outside the grid. */
  _cellOf(node) {
    for (let n = node; n && n !== this; n = flatParent(n)) {
      if (n.classList?.contains('glass-month__day') && n.parentNode?.parentNode === this._grid) return n;
    }
    return null;
  }

  /** What has the focus in the grid: a day, an item, or the page's own in a day; else null. */
  _focused() {
    const inside = this._shadow.activeElement;
    if (inside && this._grid.contains(inside)) return inside;
    const active = document.activeElement;
    return active && active !== this && this.contains(active) && this._cellOf(active) ? active : null;
  }

  // ── "+n": the day's full list ──

  _toggleMore(more, cell) {
    if (this._more?.button === more) { this._closeMore(true); return; }
    const date = cell.dataset.date;
    if (!this.emit('glk-more', { date }, { cancelable: true })) return;
    this._closeMore(false);
    if (!this._panel) {
      this._panel = this.createElement('div', ['glass-popover', 'glass-month__popover'], { popover: 'manual', role: 'group', part: 'popover' });
      this._panelTitle = this.createElement('div', ['glass-month__list-title'], { id: 'more-title' });
      this._panelList = this.createElement('div', ['glass-month__list']);
      this._panel.setAttribute('aria-labelledby', 'more-title');
    }
    const recs = this._byDay.get(date) ?? [];
    this._panelTitle.textContent = this._f.name.format(parseIso(date));
    this._panelList.replaceChildren(this._panelTitle, ...recs.map((rec, i) => this._item(rec, date, i, 0)));
    this._panel.replaceChildren(this._panelList);
    // After its button, so Tab goes on from it into the list and out after.
    more.after(this._panel);
    more.setAttribute('aria-expanded', 'true');
    more.setAttribute('aria-controls', 'more-popover');
    this._panel.id = 'more-popover';
    const handle = openPanel(this._panel, more, { side: 'bottom', align: 'start' });
    this._panel.classList.add('is-open');
    this._more = { button: more, cell, handle, offFrame: onFrameFocus(this, () => this._closeMore(false)) };
    this._onDocClick = (e) => {
      const path = e.composedPath();
      if (!path.includes(this._panel) && !path.includes(more)) this._closeMore(false);
    };
    this._onDocKey = (e) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      e.preventDefault();
      this._closeMore(e.composedPath().includes(this._panel));
    };
    document.addEventListener('click', this._onDocClick, true);
    document.addEventListener('keydown', this._onDocKey);
    if (this._inside?.cell === cell) this._inside.els.push(...this._panelList.querySelectorAll('.glass-month__item'));
    this._panelList.querySelector('.glass-month__item')?.focus();
  }

  _closeMore(refocus) {
    const open = this._more;
    if (!open) return;
    this._more = null;
    open.offFrame();
    open.handle.close();
    this._panel.classList.remove('is-open');
    open.button.setAttribute('aria-expanded', 'false');
    open.button.removeAttribute('aria-controls');
    document.removeEventListener('click', this._onDocClick, true);
    document.removeEventListener('keydown', this._onDocKey);
    if (this._inside) this._inside.els = this._inside.els.filter(el => !this._panel.contains(el));
    if (refocus && open.button.isConnected) open.button.focus();
  }

  // ── Width ──

  /**
   * Narrower than list-below: a list. Back to the grid only 24px above it:
   * a page's scrollbar that comes with the grid and goes with the list
   * (17px on Windows) would flip it back and forth.
   */
  _measure(current) {
    const raw = this.getAttribute('list-below');
    const limit = raw === null ? 640 : parseFloat(raw);
    const width = this._probe.getBoundingClientRect().width;
    if (!(limit > 0) || !(width > 0)) return false;
    return width < limit || (current && width < limit + 24);
  }

  _applyLayout() {
    if (!this._probe) return;
    const listed = this._measure(this._listed);
    if (listed === this._listed) return;
    this._listed = listed;
    this._build();
  }

  // ── Events ──

  setupEvents() {
    this._onPrev = () => this._step(-1);
    this._onNext = () => this._step(1);
    this._onToday = () => this._goToday();
    this._onView = (e) => {
      // The switch's own change stays inside: the page hears glk-view.
      e.stopPropagation();
      const view = e.detail?.value === 'week' ? 'week' : 'month';
      if (view === this.view) return;
      this.view = view;
      this.emit('glk-view', { view });
    };
    this._onClick = (e) => this._click(e);
    this._onKey = (e) => this._key(e);
    this._onFocusIn = (e) => {
      const target = e.composedPath()[0];
      const cell = this._cellOf(target);
      if (!cell) return;
      this._setTabStop(cell);
      if (target === cell) { this._leave(); return; }
      if (this._inside?.cell !== cell) this._enter(cell, false);
    };
    this._onFocusOut = (e) => {
      if (!this._inside) return;
      const to = e.relatedTarget;
      if (!to || this._cellOf(to) !== this._inside.cell) this._leave();
    };
    this._onSlot = () => this._applyPlaces();
    this._prev.addEventListener('click', this._onPrev);
    this._next.addEventListener('click', this._onNext);
    this._todayBtn.addEventListener('click', this._onToday);
    this._switch.addEventListener('glk-change', this._onView);
    this._grid.addEventListener('click', this._onClick);
    this._grid.addEventListener('keydown', this._onKey);
    this._grid.addEventListener('focusin', this._onFocusIn);
    this._grid.addEventListener('focusout', this._onFocusOut);
    for (const el of Object.values(this._places)) el.firstChild.addEventListener('slotchange', this._onSlot);
    // Children for a day or a place come and go, or are hidden.
    this._light = new MutationObserver(() => {
      this._applyPlaces();
      const sig = [...this._slotted()].join();
      if (sig !== this._slotSig) { this._slotSig = sig; this._build(); }
    });
    this._slotSig = [...this._slotted()].join();
    this._light.observe(this, { childList: true, subtree: true, attributes: true, attributeFilter: ['slot', 'hidden'] });
    this._resize = new ResizeObserver(() => {
      cancelAnimationFrame(this._frame);
      this._frame = requestAnimationFrame(() => this._applyLayout());
    });
    this._resize.observe(this._probe);
    this._applyLayout();
  }

  teardownEvents() {
    this._prev?.removeEventListener('click', this._onPrev);
    this._next?.removeEventListener('click', this._onNext);
    this._todayBtn?.removeEventListener('click', this._onToday);
    this._switch?.removeEventListener('glk-change', this._onView);
    this._grid?.removeEventListener('click', this._onClick);
    this._grid?.removeEventListener('keydown', this._onKey);
    this._grid?.removeEventListener('focusin', this._onFocusIn);
    this._grid?.removeEventListener('focusout', this._onFocusOut);
    for (const el of Object.values(this._places ?? {})) el.firstChild.removeEventListener('slotchange', this._onSlot);
    this._light?.disconnect();
    this._resize?.disconnect();
    cancelAnimationFrame(this._frame);
    this._closeMore(false);
  }

  _click(e) {
    const path = e.composedPath();
    const mine = n => n?.getRootNode?.() === this._shadow;
    const item = path.find(n => n.classList?.contains('glass-month__item') && mine(n));
    if (item) {
      // A link opened in another tab or window is the browser's.
      if (item.localName === 'a' && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button)) return;
      const date = item.dataset.date;
      const rec = this._byDay.get(date)?.[Number(item.dataset.index)];
      if (!rec) return;
      const inPanel = this._panel?.contains(item);
      if (!this.emit('glk-item', { date, id: rec.id ?? null, item: rec }, { cancelable: true })) e.preventDefault();
      // The popover closes; "+n" takes the focus back unless the page moved
      // it — to a sheet it opened for the item, say.
      if (inPanel) this._closeMore(this._panel.contains(this._shadow.activeElement));
      return;
    }
    const more = path.find(n => n.classList?.contains('glass-month__more'));
    const cell = path.find(n => n.classList?.contains('glass-month__day'));
    if (more && cell) { this._toggleMore(more, cell); return; }
    if (!cell || this._panel?.contains(path[0])) return;
    // The page's own markup in a day is the page's.
    if (path.some(n => n.assignedSlot && this._cellOf(n) === cell)) return;
    this._setTabStop(cell);
    this.emit('glk-day', { date: cell.dataset.date });
  }

  _key(e) {
    if (e.defaultPrevented) return;
    const path = e.composedPath();
    const cell = path.find(n => n.classList?.contains('glass-month__day'));
    if (!cell || cell.parentNode?.parentNode !== this._grid) return;
    if (path[0] !== cell) {
      // An open popover closes first: the focus back on "+n" where it was in it.
      if (this._more && e.key === 'Escape') { e.preventDefault(); this._closeMore(path.includes(this._panel)); return; }
      if (e.key === 'Escape' || e.key === 'F2') {
        e.preventDefault();
        this._closeMore(false);
        this._leave();
        cell.focus();
      }
      return;
    }
    const date = parseIso(cell.dataset.date);
    const listed = this._listed;
    const rtl = this.matches(':dir(rtl)');
    const wd = weekdayIndex(date, this._weekStart);
    let target = null;
    switch (e.key) {
      case 'ArrowLeft':
      case 'ArrowRight': {
        const step = (e.key === 'ArrowRight') !== rtl ? 1 : -1;
        target = listed ? this._listStep(cell, step) : addDays(date, step);
        break;
      }
      case 'ArrowUp':
      case 'ArrowDown': {
        const step = e.key === 'ArrowDown' ? 1 : -1;
        target = listed ? this._listStep(cell, step) : addDays(date, step * 7);
        break;
      }
      case 'Home':
      case 'End': {
        const shown = this._shownCells();
        if (listed) target = parseIso((e.key === 'Home' ? shown[0] : shown[shown.length - 1]).dataset.date);
        else target = addDays(date, e.key === 'Home' ? -wd : 6 - wd);
        break;
      }
      case 'PageUp':
      case 'PageDown':
        target = addMonths(date, e.key === 'PageUp' ? -1 : 1);
        break;
      case 'Enter':
      case 'F2':
        e.preventDefault();
        if (!this._enter(cell)) this.emit('glk-day', { date: cell.dataset.date });
        return;
      case ' ':
        e.preventDefault();
        this.emit('glk-day', { date: cell.dataset.date });
        return;
      default:
        return;
    }
    e.preventDefault();
    this._moveTo(target, true);
  }

  onAttributeChanged(name) {
    if (!this._grid) return;
    switch (name) {
      case 'items':
        this._data = parseJson(this.getAttribute('items'));
        this._byDay = byDay(this._data);
        this._build();
        break;
      case 'list-below':
        this._applyLayout();
        break;
      case 'switch-hidden':
      case 'bare':
        this._applyFlags();
        break;
      case 'label':
        this._grid.setAttribute('aria-label', this.getAttribute('label') || this._title.textContent);
        break;
      default:
        this._build();
    }
  }

  _wordsChanged() { this._build(); }

  /** The day that is the tab stop takes the focus. */
  focus(options) {
    if (this._stop && !this._grid.hidden) this._stop.focus(options);
    else super.focus(options);
  }

  get month() {
    const attr = this.getAttribute('month');
    return isMonth(attr) ? attr : this._todayIso.slice(0, 7);
  }
  set month(v) {
    if (isMonth(v)) this.setAttribute('month', String(v));
    else this.removeAttribute('month');
  }

  get view() { return this.getAttribute('view') === 'week' ? 'week' : 'month'; }
  set view(v) { this.setAttribute('view', v === 'week' ? 'week' : 'month'); }

  get today() { return this._todayIso; }
  set today(v) {
    if (v) this.setAttribute('today', String(v));
    else this.removeAttribute('today');
  }

  /** The records as set: an object by day, or an array with a date each. */
  get items() { return this._data ?? {}; }
  set items(v) {
    this._data = typeof v === 'string' ? parseJson(v) : v ?? null;
    this._byDay = byDay(this._data);
    // The same records again, as a page that draws from state sets them on
    // every render: nothing to draw, and an open "+n" stays open.
    if (this._grid && this._signature() !== this._drawn) this._build();
  }

  get maxItems() {
    const n = Number.parseInt(this.getAttribute('max-items'), 10);
    return Number.isInteger(n) && n >= 0 ? n : 2;
  }
  set maxItems(v) {
    if (v === null || v === undefined || v === '') this.removeAttribute('max-items');
    else this.setAttribute('max-items', String(v));
  }

  get locale() { return resolveLocale(this.getAttribute('locale'), this); }
  set locale(v) {
    if (v) this.setAttribute('locale', v);
    else this.removeAttribute('locale');
  }

  get label() { return this.getAttribute('label') || ''; }
  set label(v) {
    if (v) this.setAttribute('label', v);
    else this.removeAttribute('label');
  }

  get labels() { return parseJsonObject(this.getAttribute('labels')); }
  set labels(v) {
    if (v) this.setAttribute('labels', typeof v === 'string' ? v : JSON.stringify(v));
    else this.removeAttribute('labels');
  }

  get listBelow() { return this.getAttribute('list-below') ?? ''; }
  set listBelow(v) {
    if (v === null || v === undefined || v === '') this.removeAttribute('list-below');
    else this.setAttribute('list-below', String(v));
  }

  /** Whether the days stand one below the other now. */
  get listed() { return Boolean(this._listed); }

  get switchHidden() { return this.getBoolAttr('switch-hidden'); }
  set switchHidden(v) { this.setBoolAttr('switch-hidden', v); }

  get bare() { return this.getBoolAttr('bare'); }
  set bare(v) { this.setBoolAttr('bare', v); }
}

customElements.define('glk-month', GlkMonth);

export { GlkMonth };

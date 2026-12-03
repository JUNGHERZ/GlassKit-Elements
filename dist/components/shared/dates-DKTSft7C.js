// Date helpers shared by <glk-date-strip> and <glk-calendar>. Everything
// works on local calendar days — a date is "YYYY-MM-DD" in the element API
// and a local Date inside — so a day never shifts across midnight the way a
// UTC timestamp would. Names come from Intl, in the language resolveLocale()
// finds for the element.

const pad = n => String(n).padStart(2, '0');

/** Local Date → "YYYY-MM-DD". */
const isoDate = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** "YYYY-MM-DD" or "YYYY-MM" → local Date, or null when unreadable. */
function parseIso(text) {
  const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String(text ?? '').trim());
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3] ?? 1));
  return Number.isNaN(d.getTime()) ? null : d;
}

/** Days after a date; the Date constructor rolls over month and year ends. */
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

/** A JSON object attribute → object; anything else → {}. */
function parseJsonObject(text) {
  try {
    const v = JSON.parse(text || '{}');
    return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  } catch {
    return {};
  }
}

/**
 * The language to name days and months in: the element's locale attribute;
 * else the language of the page around it — the lang of the nearest
 * ancestor, looked up across shadow roots through their hosts, so
 * <html lang="de"> reaches an element inside another component's shadow
 * tree and a <section lang="en"> in a German page stays English; else the
 * browser's; else English. An empty lang means "unknown" in HTML and falls
 * through to the browser's language. (Since 1.19.2 — before, the browser's
 * language came right after the attribute.)
 */
function resolveLocale(attr, el) {
  if (attr) return attr;
  for (let node = el; node; ) {
    const tagged = node.closest?.('[lang]');
    if (tagged) {
      const lang = tagged.getAttribute('lang').trim();
      if (lang) return lang;
      break;
    }
    const root = node.getRootNode?.();
    node = typeof ShadowRoot !== 'undefined' && root instanceof ShadowRoot ? root.host : null;
  }
  return (typeof navigator !== 'undefined' && navigator.language) || 'en';
}

// Intl formatters are cheap to keep and not to make; one set per locale.
const cache = new Map();
function formatters(locale) {
  let f = cache.get(locale);
  if (!f) {
    try {
      f = {
        weekday: new Intl.DateTimeFormat(locale, { weekday: 'short' }),
        day: new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
        month: new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' })
      };
    } catch {
      return formatters('en');   // an unknown locale tag throws a RangeError
    }
    cache.set(locale, f);
  }
  return f;
}

/** Short weekday without the trailing dot some locales add ("Mo." → "Mo"). */
const weekdayShort = (f, d) => f.weekday.format(d).replace(/\.$/, '');

/**
 * First day of the week for a locale, 0 = Sunday … 6 = Saturday. Read from
 * Intl.Locale where the browser has it (getWeekInfo(), or the older weekInfo
 * accessor); Monday where it cannot say.
 */
function firstWeekday(locale) {
  try {
    const loc = new Intl.Locale(locale);
    const info = typeof loc.getWeekInfo === 'function' ? loc.getWeekInfo() : loc.weekInfo;
    if (info && info.firstDay >= 1 && info.firstDay <= 7) return info.firstDay % 7;
  } catch { /* no Intl.Locale, or an unknown tag */ }
  return 1;
}

/** A tone is a short lowercase token that becomes a __mark--<tone> modifier. */
const isTone = v => typeof v === 'string' && /^[a-z][a-z0-9-]*$/.test(v);

// ── Since 1.44.0: the month logic of <glk-month>, shared ──
// The rules <glk-calendar> follows inline, as helpers: what a month
// attribute accepts, the first day of the week, where a six-week grid
// starts, PageUp and PageDown.

/** Local Date → "YYYY-MM". */
const isoMonth = d => isoDate(d).slice(0, 7);

/** Whether text is a month of the element API, "YYYY-MM", 01 to 12. */
const isMonth = text => /^\d{4}-(0[1-9]|1[0-2])$/.test(String(text ?? ''));

/**
 * The first day of the week, 0 = Sunday … 6 = Saturday: a week-start
 * attribute where it holds one, else the locale's (firstWeekday). attr is
 * the attribute's value, null where it is absent.
 */
function resolveWeekStart(attr, locale) {
  const n = attr === null || attr === undefined ? NaN : Number(attr);
  return Number.isInteger(n) && n >= 0 && n <= 6 ? n : firstWeekday(locale);
}

/** The place of a day in its week, 0 … 6, for a week that starts on weekStart. */
const weekdayIndex = (d, weekStart) => (d.getDay() - weekStart + 7) % 7;

/** The first day a month's six-week grid shows: the start of the week of its 1st. */
const gridStart = (month, weekStart) => {
  const first = parseIso(month);
  return addDays(first, -weekdayIndex(first, weekStart));
};

/** The same day n months on, the last of that month where it is shorter. */
function addMonths(d, n) {
  const last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last));
}

// One Intl.DateTimeFormat per locale and set of options, as formatters().
const formats = new Map();

/** A kept Intl.DateTimeFormat for the locale and options; English where the tag is unknown. */
function dateFormat(locale, options) {
  const key = `${locale}|${JSON.stringify(options)}`;
  let f = formats.get(key);
  if (!f) {
    try {
      f = new Intl.DateTimeFormat(locale, options);
    } catch {
      return dateFormat('en', options);   // an unknown locale tag throws a RangeError
    }
    formats.set(key, f);
  }
  return f;
}

export { parseJsonObject as a, resolveWeekStart as b, addDays as c, dateFormat as d, weekdayShort as e, formatters as f, gridStart as g, isoMonth as h, isoDate as i, addMonths as j, isMonth as k, firstWeekday as l, isTone as m, parseIso as p, resolveLocale as r, weekdayIndex as w };

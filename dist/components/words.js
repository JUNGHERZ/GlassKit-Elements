// The elements' own words, once per language (since 1.45.0). Dates and
// figures follow the page's language by themselves; words such as "Close",
// "{from}–{to} of {total}" or "Previous month" were English until an
// attribute replaced each of them, on every element.
//
//   import { setWords } from '@jungherz-de/glasskit-elements';
//   setWords('de', { close: 'Schließen', pager: { next: 'Nächste Seite' } });
//
// Which language counts is found as for dates and figures (resolveLocale):
// the element's locale attribute, the lang around it, the browser. Words
// for "de" serve de-AT as well, those for "de-AT" come before them. The
// attribute on an element still wins, and a word nobody set is English.
// Elements that are on the page already follow. This module defines no
// element: imported from "@jungherz-de/glasskit-elements/words.js" before
// them, it lets the first rendering have the words.

/**
 * Every word with its English text, and the elements that use it. A word
 * that several elements share, or that needs no context, stands by itself;
 * the others stand in a group: one named after its element, presets
 * (<glk-calendar presets>, the keys of preset-labels), month (the keys of
 * labels) and sort (the keys of messages on a sortable list or tree).
 */
const ENGLISH = {
  actions: 'Actions',                                      // list-item, swipe (the menu of their actions)
  close: 'Close',                                          // modal, sheet, split, toast
  copy: 'Copy',                                            // code, input
  copied: 'Copied',                                        // code, input
  reveal: 'Show password',                                 // input
  current: 'current',                                      // columns
  done: 'done',                                            // steps
  other: 'Other',                                          // distribution
  denied: 'denied',                                        // checkbox
  inherited: 'inherited',                                  // checkbox, segmented
  more: '{count} more',                                    // chip-field, segmented
  breadcrumbs: { label: 'Breadcrumb', more: '{count} more levels', moreOne: '{count} more level' },
  calendar: { prev: 'Previous month', next: 'Next month' },
  presets: {
    today: 'Today', yesterday: 'Yesterday', 'last-7': 'Last 7 days', 'last-30': 'Last 30 days', 'last-90': 'Last 90 days',
    'this-week': 'This week', 'last-week': 'Last week', 'this-month': 'This month', 'last-month': 'Last month',
    'this-year': 'This year', 'last-year': 'Last year',
  },
  chipField: {
    added: '{label} added', removed: '{label} removed', remove: 'Remove {label}', count: '{count} chosen',
    required: 'Choose at least one', empty: 'No match', create: 'Create “{text}”',
  },
  filePicker: {
    label: 'Drop a file here', choose: 'Choose a file', retry: 'Choose another file',
    wrong: 'This file is of a kind that cannot be taken here.',
    labelMany: 'Drop files here', chooseMany: 'Choose files', retryMany: 'Choose other files',
    wrongMany: 'These files are of a kind that cannot be taken here.',
    files: '{count} files', skipped: 'Not taken: {names}',
  },
  imagePicker: { choose: 'Choose', change: 'Change', remove: 'Remove', wrong: 'The file is not of a kind this picker takes.' },
  month: {
    prev: 'Previous month', next: 'Next month', prevWeek: 'Previous week', nextWeek: 'Next week',
    today: 'Today', view: 'View', month: 'Month', week: 'Week',
    more: '{count} more on {date}', items: '{count} items', item: '1 item', none: 'no items',
    before: 'previous month', after: 'next month',
  },
  pager: {
    label: 'Pages', range: '{from}\u2013{to} of {total}', approx: 'more than {total}', jump: 'Go to page',
    size: '{n} per page', prev: 'Previous page', next: 'Next page', page: 'Page {page}',
  },
  split: { rail: 'Navigation', aside: 'Details' },
  table: {
    select: 'Select {row}', selectAll: 'Select all rows',
    rank: 'sort key {rank}, ascending|sort key {rank}, descending',
  },
  themeToggle: { label: 'Theme', light: 'Light', dark: 'Dark', auto: 'Auto' },
  tree: { loadError: 'Could not load.' },
  sort: {
    roleDescription: 'sortable',
    instructions: 'Press Space to pick up. Arrow keys move it, Space drops it, Escape cancels.',
    pickedUp: '{label}, picked up. Position {position} of {size} in {container}.',
    moved: 'Position {position} of {size}.',
    into: 'Into {container}, position {position} of {size}.',
    onto: 'Onto {container}.',
    dropped: '{label} dropped.',
    cancelled: 'Move cancelled, {label} is back at position {position} of {size}.',
    list: 'list', tree: 'tree',                            // a list or tree without a name
  },
};

/**
 * The language of an element's words, dates and figures: its locale
 * attribute; else the language of the page around it — the lang of the
 * nearest ancestor, looked up across shadow roots through their hosts, so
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

// The words set, by language tag in lower case, and who wants to know of a
// change. Shared by every copy of the library on the page, so setWords()
// from a module reaches the elements a <script> brought.
const STORE = '__glkWords';
const store = globalThis[STORE] ??= { languages: new Map(), listeners: new Set() };

const isGroup = value => Boolean(value) && typeof value === 'object';

/** Copies the known words of `from` into `into`; null takes one back. */
function merge(into, from, known, path) {
  for (const [key, value] of Object.entries(from)) {
    const at = `${path}${key}`;
    if (!Object.hasOwn(known, key) || (value != null && isGroup(value) !== isGroup(known[key]))) {
      // A slip here leaves an English word that is often heard and not seen.
      console.warn(`GlassKit Elements: setWords() knows no word "${at}".`);
    } else if (value == null) {
      delete into[key];
    } else if (isGroup(value)) {
      merge(into[key] ??= {}, value, known[key], `${at}.`);
    } else {
      into[key] = typeof value === 'function' ? value : String(value);
    }
  }
}

/**
 * Sets the elements' words for a language, on top of those set before; null
 * takes a word back. The keys are those of ENGLISH, the places in braces
 * too. A word that is unknown is named in the console and left out.
 */
function setWords(lang, words) {
  const tag = String(lang ?? '').trim().replaceAll('_', '-').toLowerCase();
  if (!tag || !isGroup(words)) throw new TypeError('setWords(lang, words) takes a language tag such as "de" and an object of words.');
  if (!store.languages.has(tag)) store.languages.set(tag, {});
  merge(store.languages.get(tag), words, ENGLISH, '');
  for (const listener of store.listeners) listener();
}

/** Calls listener after every setWords(). */
function onWords(listener) { store.listeners.add(listener); }

/** What was set for a language tag, the closest first: de-at, then de. */
function* setFor(locale) {
  for (let tag = String(locale).toLowerCase(); tag; tag = tag.slice(0, Math.max(0, tag.lastIndexOf('-')))) {
    const words = store.languages.get(tag);
    if (words) yield words;
  }
}

/** The page's word for a key such as "close" or "pager.next" in a language, or null. */
function ownWord(key, locale) {
  const [group, name] = key.split('.');
  for (const words of setFor(locale)) {
    const word = name ? words[group]?.[name] : words[group];
    if (word) return word;
  }
  return null;
}

/** The word for a key, the page's or the English one. */
function wordFor(key, locale) {
  const [group, name] = key.split('.');
  return ownWord(key, locale) ?? (name ? ENGLISH[group][name] : ENGLISH[group]);
}

/** A whole group of words, the page's over the English ones. */
function groupFor(group, locale) {
  return Object.fromEntries(Object.keys(ENGLISH[group]).map(name => [name, wordFor(`${group}.${name}`, locale)]));
}

/** Whether a language tag is English, the language a word falls back to. */
const isEnglish = locale => /^en(-|$)/i.test(String(locale));

/** Fills the places of a text: "{count} more" with { count: 3 }. An unknown place stays. */
const fill = (text, values) => String(text).replace(/\{(\w+)\}/g, (place, key) => (Object.hasOwn(values, key) ? String(values[key]) : place));

export { ENGLISH, fill, groupFor, isEnglish, onWords, ownWord, resolveLocale, setWords, wordFor };

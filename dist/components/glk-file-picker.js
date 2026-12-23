import { GlkElement } from './base.js';
import { a as acceptsFile, b as attachFileDrop } from './shared/file-drop-BY48R07P.js';
import { s as setText } from './shared/patch-DwCYIpay.js';
import { ownWord, fill, resolveLocale } from './words.js';
import '@jungherz-de/glasskit/glasskit-styles.js';

// A place to drop a file or to choose one (since 1.43.0) — the first step of
// an import, GlassKit's .glass-dropzone: an icon, a line (label), one of
// help (hint) and a button that opens the file dialog, behind a dashed edge.
// The sibling of <glk-image-picker> for files that are no pictures: nothing
// is decoded or resized, the page gets the File.
//
// A file dragged over the zone lights it up (.is-drop-target); dropped or
// chosen, it is checked against accept — file name endings, MIME types,
// whole kinds such as image/*, as the dialog reads them, which the user can
// switch off there. A file that passes is taken: glk-change { file, name,
// size, type }, and the zone shows its name and size (state "ready"). One
// that does not: glk-reject { file, name, size, type, reason: "type" }, and
// the zone turns to the error tone with its message (state "wrong") and a
// button to choose another — a listener words the message for the file it
// got ("This is an Excel file. Save it as CSV first.").
//
// state is the page's as well: "busy" while it reads the file shows the
// file's name and a progress bar (progress, 0 to 1; without it the bar
// runs), "ready" and "wrong" as above, none the zone as it starts. reset()
// returns to it.
//
// multiple (since 1.47.0): the dialog lets the user choose several files, and
// all that are dropped are taken, each checked against accept. One glk-change
// tells of them, files, beside file, name, size and type of the first; the
// zone shows how many there are and their size together, "3 files", 5.3 MB —
// a list of them is the page's. Another choice replaces them, as in a file
// input. Its words turn plural ("Drop files here").
//
// A file that is not taken never goes without a word (since 1.47.0): each has
// its glk-reject, reason "type" or, where one file is asked for and more are
// dropped, "count"; the first that passes accept is the one taken. These come
// before the glk-change, which names them too, rejected; the zone says "Not
// taken: notes.xls" below the file. Until 1.46.1 the first file dropped was
// looked at and the others were dropped silently.
//
// The size of the file is written in the language of the element (since
// 1.44.2): locale, else the lang around it, else the browser's — "5,3 KB" on
// a German page, where it was always "5.3 KB".
//
// Attributes: label, hint, accept, state (ready | wrong | busy), message
//             (the sentence of the state; default "This file is of a kind
//             that cannot be taken here."), progress, choose-label (default
//             "Choose a file"), retry-label (default "Choose another
//             file"), disabled, locale (default the page's language); since
//             1.47.0 multiple, files-label ("{count} files"), skipped-label
//             ("Not taken: {names}")
// Properties: file (the last file taken, or null), files (all taken, since
//             1.47.0), multiple, state, progress, disabled · Methods: reset()
// Slots:      icon (replaces the upload icon), message (the state's
//             sentence, with markup)
// Events:     glk-change, glk-reject
// Parts:      zone, icon, title, hint, file, skipped, progress, actions,
//             button

const STATES = ['ready', 'wrong', 'busy'];
const ICONS = {
  idle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4"/><polyline points="7 9 12 4 17 9"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>',
  ready: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><polyline points="14 3 14 8 19 8"/><polyline points="9 14 11 16 15 12"/></svg>',
  wrong: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><polyline points="14 3 14 8 19 8"/><line x1="9.5" y1="12.5" x2="14.5" y2="17.5"/><line x1="14.5" y1="12.5" x2="9.5" y2="17.5"/></svg>',
  busy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><polyline points="14 3 14 8 19 8"/></svg>'
};

const sizeFormats = new Map();

/** A file's size in its unit, the figure in the locale's way: one decimal
 *  below 10 ("5.3 KB", "5,3 KB"), none above; an unknown locale is English. */
function formatSize(bytes, locale) {
  if (!(bytes >= 0)) return '';
  const units = ['B', 'KB', 'MB', 'GB'];
  let n = bytes, u = 0;
  while (n >= 1024 && u < units.length - 1) { n /= 1024; u += 1; }
  const digits = u && n < 10 ? 1 : 0;
  const key = `${locale}|${digits}`;
  let f = sizeFormats.get(key);
  if (!f) {
    const options = { minimumFractionDigits: digits, maximumFractionDigits: digits };
    try { f = new Intl.NumberFormat(locale, options); } catch { f = new Intl.NumberFormat('en', options); }
    sizeFormats.set(key, f);
  }
  return `${f.format(n)} ${units[u]}`;
}

class GlkFilePicker extends GlkElement {
  static get observedAttributes() {
    return ['label', 'hint', 'accept', 'state', 'message', 'progress', 'choose-label', 'retry-label', 'disabled', 'locale', 'multiple', 'files-label', 'skipped-label'];
  }

  render() {
    this._file = null;
    this._files = [];
    this._refused = [];
    this._zone = this.createElement('div', ['glass-dropzone'], { part: 'zone', role: 'group' });
    this._icon = this.createElement('span', ['glass-dropzone__icon'], { part: 'icon', 'aria-hidden': 'true' });
    this._iconSlot = this.createElement('slot', [], { name: 'icon' });
    this._icon.appendChild(this._iconSlot);
    this._title = this.createElement('div', ['glass-dropzone__title'], { part: 'title', id: 'title' });
    this._titleText = document.createTextNode('');
    this._messageSlot = this.createElement('slot', [], { name: 'message' });
    this._title.append(this._titleText, this._messageSlot);
    this._hint = this.createElement('div', ['glass-dropzone__hint'], { part: 'hint', id: 'hint' });
    this._fileRow = this.createElement('div', ['glass-dropzone__file'], { part: 'file', id: 'file' });
    this._name = this.createElement('span', ['glass-dropzone__name']);
    this._size = this.createElement('span', ['glass-dropzone__size']);
    this._fileRow.append(this._name, this._size);
    this._skipped = this.createElement('div', ['glass-dropzone__hint'], { part: 'skipped', id: 'skipped' });
    this._progressWrap = this.createElement('div', ['glass-dropzone__progress'], { part: 'progress' });
    this._progress = this.createElement('div', ['glass-progress', 'glass-progress--sm'], { role: 'progressbar', 'aria-labelledby': 'file' });
    const track = this.createElement('div', ['glass-progress__track']);
    this._fill = this.createElement('div', ['glass-progress__fill']);
    track.appendChild(this._fill);
    this._progress.appendChild(track);
    this._progressWrap.appendChild(this._progress);
    const actions = this.createElement('div', ['glass-dropzone__actions'], { part: 'actions' });
    this._button = this.createElement('button', ['glass-btn', 'glass-btn--secondary', 'glass-btn--sm', 'glass-btn--auto'], { type: 'button', part: 'button' });
    this._input = this.createElement('input', [], { type: 'file', tabindex: '-1', hidden: '' });
    actions.append(this._button, this._input);
    this._zone.append(this._icon, this._title, this._fileRow, this._skipped, this._hint, this._progressWrap, actions);
    this._wrapper.appendChild(this._zone);
    this._apply();
  }

  /**
   * A word of the zone, in the plural where it asks for several files. A
   * language the page has only given the singular for keeps to that.
   */
  _wordOf(name, attr) {
    if (!this.multiple) return this._word(`filePicker.${name}`, attr);
    const lang = this._language();
    return (attr && this.getAttribute(attr)) || ownWord(`filePicker.${name}Many`, lang) || ownWord(`filePicker.${name}`, lang)
      || this._word(`filePicker.${name}Many`);
  }

  /** The zone for its state: icon, lines, file, bar, button. */
  _apply() {
    if (!this._zone) return;
    const state = this.state, file = this._file, files = this._files, disabled = this.disabled;
    this._zone.className = ['glass-dropzone', ...(state ? [`glass-dropzone--${state}`] : []), ...(disabled ? ['glass-dropzone--disabled'] : [])].join(' ');
    this._iconSlot.innerHTML = ICONS[state || 'idle'];
    const message = this.getAttribute('message');
    const slotted = this._messageSlot.assignedNodes().some(n => n.nodeType === Node.ELEMENT_NODE || n.textContent.trim());
    const own = state && (message || slotted);
    const text = state === 'wrong' && !own ? (this._refused.length > 1 ? this._wordOf('wrong') : this._word('filePicker.wrong'))
      : own ? (slotted ? '' : message)
        : this._wordOf('label', 'label');
    this._titleText.data = text;
    this._messageSlot.hidden = !(state && slotted);
    const hint = this.getAttribute('hint') || '';
    this._hint.textContent = hint;
    this._hint.hidden = !hint || state === 'busy';
    this._fileRow.hidden = !(file && (state === 'ready' || state === 'busy'));
    this._name.textContent = files.length > 1 ? fill(this._word('filePicker.files', 'files-label'), { count: files.length }) : file?.name || '';
    const bytes = files.length > 1 ? files.reduce((sum, f) => sum + f.size, 0) : file?.size;
    this._size.textContent = file ? formatSize(bytes, resolveLocale(this.getAttribute('locale'), this)) : '';
    // What was left out while something was taken: three names, and how many more.
    const left = files.length ? this._refused : [];
    const names = left.slice(0, 3).map(f => f.name);
    if (left.length > 3) names.push(fill(this._word('more'), { count: left.length - 3 }));
    this._skipped.textContent = names.length ? fill(this._word('filePicker.skipped', 'skipped-label'), { names: names.join(', '), count: left.length }) : '';
    this._skipped.hidden = !names.length || this._fileRow.hidden;
    this._progressWrap.hidden = state !== 'busy';
    const p = this.progress;
    // Without a figure the bar runs: GlassKit's .glass-progress--indeterminate.
    this._progress.classList.toggle('glass-progress--indeterminate', p === null);
    if (p === null) {
      this._fill.style.width = '';
      for (const a of ['aria-valuemin', 'aria-valuemax', 'aria-valuenow']) this._progress.removeAttribute(a);
    } else {
      this._fill.style.width = `${Math.round(p * 100)}%`;
      this._progress.setAttribute('aria-valuemin', '0');
      this._progress.setAttribute('aria-valuemax', '100');
      this._progress.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    }
    setText(this._button, state ? this._wordOf('retry', 'retry-label') : this._wordOf('choose', 'choose-label'));
    this._button.hidden = state === 'busy';
    this._button.disabled = disabled;
    this._input.accept = this.getAttribute('accept') || '';
    this._input.multiple = this.multiple;
    this._zone.setAttribute('aria-labelledby', 'title');
    const described = ['file', 'skipped', 'hint'].filter(id => !this._zone.querySelector(`#${id}`).hidden);
    if (described.length) this._zone.setAttribute('aria-describedby', described.join(' '));
    else this._zone.removeAttribute('aria-describedby');
    this._zone.setAttribute('aria-busy', String(state === 'busy'));
  }

  /**
   * Dropped or chosen files: each taken, or refused by accept; without
   * multiple the first that passes is the one. The refusals are told first:
   * a listener that words the message for a refused file writes it before
   * the files taken turn the zone to "ready" and clear it.
   */
  _take(list) {
    if (!list.length || this.disabled) return;
    const accept = this.getAttribute('accept');
    const taken = [], rejected = [];
    const tell = file => ({ file, name: file.name, size: file.size, type: file.type });
    for (const file of list) {
      if (!acceptsFile(file, accept)) rejected.push({ ...tell(file), reason: 'type' });
      else if (taken.length && !this.multiple) rejected.push({ ...tell(file), reason: 'count' });
      else taken.push(file);
    }
    const show = state => {
      this._files = taken;
      this._refused = rejected;
      this._file = taken[0] ?? rejected[0].file;
      this.removeAttribute('message');
      this.setAttribute('state', state);
      this._apply();
    };
    if (!taken.length) show('wrong');
    for (const detail of rejected) this.emit('glk-reject', { ...detail });
    if (!taken.length) return;
    show('ready');
    this.emit('glk-change', { ...tell(taken[0]), files: [...taken], rejected });
  }

  setupEvents() {
    this._onButton = () => this._input.click();
    this._onInput = (e) => {
      const files = [...(e.target.files ?? [])];             // before the value goes, and the list with it
      e.target.value = '';
      this._take(files);
    };
    this._onSlot = () => this._apply();
    this._button.addEventListener('click', this._onButton);
    this._input.addEventListener('change', this._onInput);
    this._messageSlot.addEventListener('slotchange', this._onSlot);
    this._undrop = attachFileDrop(this._zone, {
      onOver: on => this._zone.classList.toggle('is-drop-target', on && !this.disabled),
      onFiles: files => this._take(files),
      enabled: () => !this.disabled && this.state !== 'busy',
    });
  }

  teardownEvents() {
    this._button?.removeEventListener('click', this._onButton);
    this._input?.removeEventListener('change', this._onInput);
    this._messageSlot?.removeEventListener('slotchange', this._onSlot);
    this._undrop?.();
    this._undrop = null;
  }

  onAttributeChanged() { this._apply(); }

  _wordsChanged() { this._apply(); }

  /** Back to the start: no file, no state. */
  reset() {
    this._file = null;
    this._files = [];
    this._refused = [];
    this.removeAttribute('state');
    this.removeAttribute('message');
    this.removeAttribute('progress');
    this._apply();
  }

  /** The button takes the focus. */
  focus(options) {
    if (this._button && !this._button.hidden) this._button.focus(options);
    else super.focus(options);
  }

  get file() { return this._file ?? null; }

  /** All files taken (since 1.47.0); one at most without multiple. */
  get files() { return [...(this._files ?? [])]; }

  /** Whether several files can be chosen and dropped (since 1.47.0). */
  get multiple() { return this.getBoolAttr('multiple'); }
  set multiple(v) { this.setBoolAttr('multiple', v); }

  get state() {
    const v = this.getAttribute('state');
    return STATES.includes(v) ? v : null;
  }
  set state(v) {
    if (STATES.includes(v)) this.setAttribute('state', v);
    else this.removeAttribute('state');
  }

  /** 0 to 1, or null while the bar runs. */
  get progress() {
    const raw = this.getAttribute('progress');
    if (raw === null || raw === '') return null;
    const n = Number(raw);
    return Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : null;
  }
  set progress(v) {
    if (v === null || v === undefined) this.removeAttribute('progress');
    else this.setAttribute('progress', String(v));
  }

  get disabled() { return this.getBoolAttr('disabled'); }
  set disabled(v) { this.setBoolAttr('disabled', v); }

  get label() { return this.getAttribute('label') || ''; }
  set label(v) { if (v) this.setAttribute('label', v); else this.removeAttribute('label'); }

  get accept() { return this.getAttribute('accept') || ''; }
  set accept(v) { if (v) this.setAttribute('accept', v); else this.removeAttribute('accept'); }
}

customElements.define('glk-file-picker', GlkFilePicker);

export { GlkFilePicker };

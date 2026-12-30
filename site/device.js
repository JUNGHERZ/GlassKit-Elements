// A device with one of the example apps running in it, at its real width and
// scaled to the room there is: a tablet, a phone, or the app without a frame,
// as wide as the window.
import { SITE, isGerman, L } from './site.js';

const SIZES = {
  tablet: () => [1180, 820],
  phone: () => [390, 844],
  // As wide as the window, but never narrower than a desk; upright, as on a tablet held that way, a little less.
  wide: () => { const width = Math.max(innerHeight > innerWidth ? 1060 : 1340, innerWidth); return [width, Math.round(width * innerHeight / innerWidth)]; },
};
const FRAMES = { tablet: 26, phone: 20, wide: 0 };                 // px its frame takes on both sides together
// What lies behind the glass while the app builds itself anew: its photo.
const GROUNDS = {
  mail: ['oak-day', 'oak-night'], shelter: ['forest-day', 'forest-night'], runs: ['light-day', 'light-night'], home: ['room-day', 'room-night'],
  music: ['cover-half-past-five', 'cover-night-train'], till: ['cafe-day', 'cafe-night'], data: ['paper-day', 'paper-night'],
};

/** The example apps: id, name, icon, the sidebar that suits it. */
export const APPS = [
  ['till', L('Till', 'Kasse'), 'cup', 'rail'], ['data', L('Data', 'Daten'), 'database', 'groups'], ['home', L('Home', 'Zuhause'), 'home', 'rail'],
  ['runs', L('Workflows', 'Abläufe'), 'pulse', 'rail'], ['music', L('Music', 'Musik'), 'music', 'groups'], ['shelter', L('Shelter', 'Tierheim'), 'paw', 'side'], ['mail', L('Mail', 'Postfach'), 'mail', 'rail'],
];
export const DEVICES = [['tablet', 'Tablet'], ['phone', L('Phone', 'Telefon')]];
export const SIDEBARS = [['rail', L('Narrow', 'Schmal')], ['side', L('Medium', 'Mittel')], ['groups', L('Wide', 'Breit')]];

export class Device {
  /** room(kind) says how wide and how high it may be at most. */
  constructor(place, { kind = 'tablet', scene = 'till', nav = '', theme, room }) {
    Object.assign(this, { kind, scene, room });
    this.el = document.createElement('div');
    this.el.className = 'device';
    this.el.dataset.kind = kind;
    const shown = theme ?? document.documentElement.dataset.theme;
    this.el.innerHTML = `<div><iframe title="${L('An example app made of GlassKit Elements', 'Eine Beispiel-App aus GlassKit Elements')}" src="${SITE}demo/index.html?scene=${scene}&nav=${nav}&theme=${shown}&lang=${isGerman ? 'de' : 'en'}"></iframe></div>`;
    this.frame = this.el.querySelector('iframe');
    place.append(this.el);
    this.rest(shown);
    this.fit();
    addEventListener('resize', () => this.fit());
    new ResizeObserver(() => this.fit()).observe(place);
    // Without a theme of its own the app goes with the page.
    if (!theme) addEventListener('site-theme', ({ detail }) => { this.rest(detail); this.tell({ theme: detail }); });
  }

  /** How far the app is scaled down in a device of that kind. */
  scale(kind = this.kind) {
    const [width, height] = SIZES[kind](), [most, tall] = this.room(kind), frame = FRAMES[kind];
    return Math.max(.2, Math.min((most - frame) / width, (tall - frame) / height, 1));
  }

  fit() {
    const [width, height] = SIZES[this.kind](), frame = FRAMES[this.kind], scale = this.scale();
    for (const [name, value] of [['--w', width], ['--h', height], ['--s', scale]]) this.el.style.setProperty(name, value);
    this.el.parentElement.style.setProperty('--device', `${Math.round(width * scale + frame)}px`);
  }

  tell(data) { this.frame.contentWindow?.postMessage(data, '*'); }

  rest(theme) {
    if (theme) this.theme = theme;
    this.el.style.setProperty('--rest', `url(${SITE}photos/${GROUNDS[this.scene][this.theme === 'dark' ? 1 : 0]}.webp)`);
  }

  /** A tablet becomes a phone: the frame shrinks, and the app in it finds another layout. */
  become(kind) {
    if (kind === this.kind) return;
    this.el.classList.add('is-changing');
    setTimeout(() => { this.kind = this.el.dataset.kind = kind; this.fit(); }, 150);
    setTimeout(() => this.el.classList.remove('is-changing'), 620);
  }

  show(scene) {
    this.scene = scene;
    this.rest();
    this.el.classList.add('is-changing');
    setTimeout(() => this.tell({ scene }), 150);
    setTimeout(() => this.el.classList.remove('is-changing'), 330);
  }

  hear(listener) {
    addEventListener('message', ({ source, data }) => { if (source === this.frame.contentWindow && data?.device) listener(data); });
    return this;
  }
}

/** A <glk-segmented>, its options given as [value, label]. */
export const segmented = (label, value, options, attributes = '') => `<glk-segmented droplet label="${label}" value="${value}" options='${JSON.stringify(options.map(([id, name]) => ({ value: id, label: name })))}' ${attributes}></glk-segmented>`;
